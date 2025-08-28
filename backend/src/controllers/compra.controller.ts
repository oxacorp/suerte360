import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/prisma';
import { ApiResponse } from '../types';

const compraSchema = z.object({
  codigo: z.string().min(1, 'El código es requerido'),
  valor: z.number().min(0.01, 'El valor debe ser mayor a 0'),
  canal: z.enum(['WHATSAPP', 'SUCURSAL', 'ONLINE']),
  clienteId: z.string().min(1, 'El cliente es requerido'),
  sucursalId: z.string().optional()
});

export const crearCompra = async (req: Request, res: Response) => {
  try {
    const validatedData = compraSchema.parse(req.body);
    
    // Verificar si el código ya existe
    const compraExistente = await prisma.compra.findUnique({
      where: { codigo: validatedData.codigo }
    });
    
    if (compraExistente) {
      return res.status(400).json({
        success: false,
        error: 'Ya existe una compra registrada con este código'
      } as ApiResponse);
    }
    
    // Verificar que el cliente existe
    const cliente = await prisma.cliente.findUnique({
      where: { id: validatedData.clienteId }
    });
    
    if (!cliente) {
      return res.status(400).json({
        success: false,
        error: 'Cliente no encontrado'
      } as ApiResponse);
    }
    
    const compra = await prisma.compra.create({
      data: validatedData,
      include: {
        cliente: true,
        sucursal: true
      }
    });
    
    return res.status(201).json({
      success: true,
      data: compra,
      message: 'Compra registrada exitosamente'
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

export const obtenerCompras = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, clienteId, verificada } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    
    const where: any = {};
    if (clienteId) where.clienteId = String(clienteId);
    if (verificada !== undefined) where.verificada = verificada === 'true';
    
    const [compras, total] = await Promise.all([
      prisma.compra.findMany({
        where,
        skip,
        take: Number(limit),
        include: {
          cliente: true,
          sucursal: true
        },
        orderBy: { fechaCreacion: 'desc' }
      }),
      prisma.compra.count({ where })
    ]);
    
    res.json({
      success: true,
      data: {
        compras,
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
      error: 'Error al obtener las compras'
    } as ApiResponse);
  }
};

export const verificarCompra = async (req: Request, res: Response) => {
  try {
    const { codigo } = req.params;
    
    const compra = await prisma.compra.findUnique({
      where: { codigo },
      include: {
        cliente: true,
        sucursal: true
      }
    });
    
    if (!compra) {
      return res.status(404).json({
        success: false,
        error: 'Compra no encontrada'
      } as ApiResponse);
    }
    
    const compraVerificada = await prisma.compra.update({
      where: { codigo },
      data: {
        verificada: true,
        fechaVerificacion: new Date()
      },
      include: {
        cliente: true,
        sucursal: true
      }
    });
    
    return res.json({
      success: true,
      data: compraVerificada,
      message: 'Compra verificada exitosamente'
    } as ApiResponse);
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error al verificar la compra'
    } as ApiResponse);
  }
};

export const obtenerComprasPorCliente = async (req: Request, res: Response) => {
  try {
    const { cedula } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    
    const cliente = await prisma.cliente.findUnique({
      where: { cedula }
    });
    
    if (!cliente) {
      return res.status(404).json({
        success: false,
        error: 'Cliente no encontrado'
      } as ApiResponse);
    }
    
    const [compras, total] = await Promise.all([
      prisma.compra.findMany({
        where: { clienteId: cliente.id },
        skip,
        take: Number(limit),
        include: {
          sucursal: true
        },
        orderBy: { fechaCreacion: 'desc' }
      }),
      prisma.compra.count({ where: { clienteId: cliente.id } })
    ]);
    
    // Calcular estadísticas
    const totalGastado = compras.reduce((sum: number, compra: any) => sum + compra.valor, 0);
    
    return res.json({
      success: true,
      data: {
        cliente,
        compras,
        estadisticas: {
          totalCompras: total,
          totalGastado,
          promedioCompra: total > 0 ? totalGastado / total : 0
        },
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          totalPages: Math.ceil(total / Number(limit))
        }
      }
    } as ApiResponse);
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error al obtener las compras del cliente'
    } as ApiResponse);
  }
};