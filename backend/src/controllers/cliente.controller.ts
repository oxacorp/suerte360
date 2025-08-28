import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/prisma';
import { ApiResponse, ClienteData } from '../types';

const clienteSchema = z.object({
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  telefono: z.string().min(10, 'El teléfono debe tener al menos 10 dígitos'),
  cedula: z.string().min(8, 'La cédula debe tener al menos 8 caracteres'),
  email: z.string().email().optional().or(z.literal(''))
});

export const crearCliente = async (req: Request, res: Response) => {
  try {
    const validatedData = clienteSchema.parse(req.body);
    
    // Verificar si el cliente ya existe
    const clienteExistente = await prisma.cliente.findUnique({
      where: { cedula: validatedData.cedula }
    });
    
    if (clienteExistente) {
      return res.status(400).json({
        success: false,
        error: 'Ya existe un cliente registrado con esta cédula'
      } as ApiResponse);
    }
    
    const cliente = await prisma.cliente.create({
      data: {
        ...validatedData,
        email: validatedData.email || null
      }
    });
    
    return res.status(201).json({
      success: true,
      data: cliente,
      message: 'Cliente creado exitosamente'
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

export const obtenerClientes = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    
    const where = search ? {
      OR: [
        { nombre: { contains: String(search), mode: 'insensitive' as const } },
        { cedula: { contains: String(search) } },
        { telefono: { contains: String(search) } }
      ]
    } : {};
    
    const [clientes, total] = await Promise.all([
      prisma.cliente.findMany({
        where,
        skip,
        take: Number(limit),
        include: {
          _count: {
            select: {
              compras: true,
              participaciones: true
            }
          }
        },
        orderBy: { fechaCreacion: 'desc' }
      }),
      prisma.cliente.count({ where })
    ]);
    
    res.json({
      success: true,
      data: {
        clientes,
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
      error: 'Error al obtener los clientes'
    } as ApiResponse);
  }
};

export const obtenerClientePorCedula = async (req: Request, res: Response) => {
  try {
    const { cedula } = req.params;
    
    const cliente = await prisma.cliente.findUnique({
      where: { cedula },
      include: {
        compras: {
          orderBy: { fechaCreacion: 'desc' },
          take: 10
        },
        participaciones: {
          include: { producto: true },
          orderBy: { fechaParticipacion: 'desc' },
          take: 10
        },
        _count: {
          select: {
            compras: true,
            participaciones: true
          }
        }
      }
    });
    
    if (!cliente) {
      return res.status(404).json({
        success: false,
        error: 'Cliente no encontrado'
      } as ApiResponse);
    }
    
    return res.json({
      success: true,
      data: cliente
    } as ApiResponse);
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error al obtener el cliente'
    } as ApiResponse);
  }
};

export const actualizarCliente = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const validatedData = clienteSchema.partial().parse(req.body);
    
    const cliente = await prisma.cliente.update({
      where: { id },
      data: {
        ...validatedData,
        email: validatedData.email || null
      }
    });
    
    return res.json({
      success: true,
      data: cliente,
      message: 'Cliente actualizado exitosamente'
    } as ApiResponse);
    
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Cliente no encontrado'
      } as ApiResponse);
    }
    
    return res.status(500).json({
      success: false,
      error: 'Error al actualizar el cliente'
    } as ApiResponse);
  }
};

export const eliminarCliente = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    await prisma.cliente.update({
      where: { id },
      data: { activo: false }
    });
    
    return res.json({
      success: true,
      message: 'Cliente desactivado exitosamente'
    } as ApiResponse);
    
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Cliente no encontrado'
      } as ApiResponse);
    }
    
    return res.status(500).json({
      success: false,
      error: 'Error al desactivar el cliente'
    } as ApiResponse);
  }
};