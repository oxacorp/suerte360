import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/prisma';
import { ApiResponse } from '../types';

const participacionSchema = z.object({
  codigoCompra: z.string().optional(),
  codigoDiario: z.string().optional(),
  cedula: z.string().min(1, 'La cédula es requerida')
});

export const obtenerProductosRuleta = async (req: Request, res: Response) => {
  try {
    const productos = await prisma.productoRuleta.findMany({
      where: { activo: true },
      orderBy: { fechaCreacion: 'desc' }
    });
    
    res.json({
      success: true,
      data: productos
    } as ApiResponse);
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener los productos de la ruleta'
    } as ApiResponse);
  }
};

export const girarRuleta = async (req: Request, res: Response) => {
  try {
    const validatedData = participacionSchema.parse(req.body);
    
    // Verificar que el cliente existe
    const cliente = await prisma.cliente.findUnique({
      where: { cedula: validatedData.cedula }
    });
    
    if (!cliente) {
      return res.status(400).json({
        success: false,
        error: 'Cliente no encontrado'
      } as ApiResponse);
    }
    
    let codigoValido = false;
    let codigoUsado = '';
    
    // Verificar código de compra o código diario
    if (validatedData.codigoCompra) {
      const compra = await prisma.compra.findFirst({
        where: {
          codigo: validatedData.codigoCompra,
          clienteId: cliente.id,
          verificada: true
        }
      });
      
      if (compra) {
        codigoValido = true;
        codigoUsado = validatedData.codigoCompra;
      }
    }
    
    if (!codigoValido && validatedData.codigoDiario) {
      const codigoDiario = await prisma.codigoCompraDiario.findFirst({
        where: {
          codigo: validatedData.codigoDiario,
          activo: true,
          fecha: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
            lte: new Date(new Date().setHours(23, 59, 59, 999))
          }
        }
      });
      
      if (codigoDiario) {
        // Verificar si ya participó hoy con código diario
        const participacionHoy = await prisma.participacionRuleta.findFirst({
          where: {
            clienteId: cliente.id,
            codigoUsado: validatedData.codigoDiario,
            fechaParticipacion: {
              gte: new Date(new Date().setHours(0, 0, 0, 0))
            }
          }
        });
        
        if (!participacionHoy) {
          codigoValido = true;
          codigoUsado = validatedData.codigoDiario;
        } else {
          return res.status(400).json({
            success: false,
            error: 'Ya participaste hoy con el código diario'
          } as ApiResponse);
        }
      }
    }
    
    if (!codigoValido) {
      return res.status(400).json({
        success: false,
        error: 'Código inválido o no verificado'
      } as ApiResponse);
    }
    
    // Obtener productos activos de la ruleta
    const productos = await prisma.productoRuleta.findMany({
      where: { activo: true }
    });
    
    if (productos.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No hay productos disponibles en la ruleta'
      } as ApiResponse);
    }
    
    // Seleccionar producto ganador basado en probabilidades
    let totalProbabilidad = productos.reduce((sum: number, p: any) => sum + p.probabilidad, 0);
    let random = Math.random() * totalProbabilidad;
    let productoGanador = productos[0];
    
    for (const producto of productos) {
      random -= producto.probabilidad;
      if (random <= 0) {
        productoGanador = producto;
        break;
      }
    }
    
    // Registrar participación
    const participacion = await prisma.participacionRuleta.create({
      data: {
        clienteId: cliente.id,
        productoId: productoGanador.id,
        codigoUsado,
        ganado: true,
        fechaParticipacion: new Date()
      },
      include: {
        producto: true,
        cliente: true
      }
    });
    
    // Actualizar última participación del cliente
    await prisma.cliente.update({
      where: { id: cliente.id },
      data: { ultimaParticipacion: new Date() }
    });
    
    return res.json({
      success: true,
      data: {
        participacion,
        producto: productoGanador,
        mensaje: `¡Felicidades! Ganaste: ${productoGanador.nombre}`
      },
      message: 'Participación registrada exitosamente'
    } as ApiResponse);
    
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({
        success: false,
        error: 'Datos inválidos',
        details: error.errors
      } as ApiResponse);
    }
    
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as ApiResponse);
  }
};

export const obtenerParticipaciones = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, clienteId } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    
    const where = clienteId ? { clienteId: String(clienteId) } : {};
    
    const [participaciones, total] = await Promise.all([
      prisma.participacionRuleta.findMany({
        where,
        skip,
        take: Number(limit),
        include: {
          cliente: true,
          producto: true
        },
        orderBy: { fechaParticipacion: 'desc' }
      }),
      prisma.participacionRuleta.count({ where })
    ]);
    
    res.json({
      success: true,
      data: {
        participaciones,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          totalPages: Math.ceil(total / Number(limit))
        }
      }
    } as ApiResponse);
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener las participaciones'
    } as ApiResponse);
  }
};

export const reclamarPremio = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const participacion = await prisma.participacionRuleta.update({
      where: { id },
      data: {
        reclamado: true,
        fechaReclamo: new Date()
      },
      include: {
        cliente: true,
        producto: true
      }
    });
    
    return res.json({
      success: true,
      data: participacion,
      message: 'Premio reclamado exitosamente'
    } as ApiResponse);
    
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Participación no encontrada'
      } as ApiResponse);
    }
    
    return res.status(500).json({
      success: false,
      error: 'Error al reclamar el premio'
    } as ApiResponse);
  }
};