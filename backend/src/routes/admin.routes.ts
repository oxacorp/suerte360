import { Router } from 'express';
import { z } from 'zod';
import prisma from '../utils/prisma';
import { authenticateToken, requireAdmin } from '../middleware/auth';
import { ApiResponse } from '../types';

const router: Router = Router();

// Aplicar middleware de autenticación a todas las rutas
router.use(authenticateToken, requireAdmin);

const productoRuletaSchema = z.object({
  nombre: z.string().min(1, 'El nombre es requerido'),
  tipo: z.enum(['PRODUCTO', 'DESCUENTO', 'CUPON', 'PUNTOS']),
  descripcion: z.string().optional(),
  valor: z.number().min(0).optional(),
  probabilidad: z.number().min(0).max(100),
  color: z.string().min(1, 'El color es requerido')
});

const sucursalSchema = z.object({
  nombre: z.string().min(1, 'El nombre es requerido'),
  direccion: z.string().min(1, 'La dirección es requerida'),
  telefono: z.string().optional()
});

const codigoDiarioSchema = z.object({
  codigo: z.string().min(1, 'El código es requerido')
});

// Estadísticas generales
router.get('/estadisticas', async (req, res) => {
  try {
    const [
      totalClientes,
      totalCompras,
      totalParticipaciones,
      ventasDelMes,
      clientesActivos
    ] = await Promise.all([
      prisma.cliente.count({ where: { activo: true } }),
      prisma.compra.count(),
      prisma.participacionRuleta.count(),
      prisma.compra.aggregate({
        _sum: { valor: true },
        where: {
          fechaCreacion: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          }
        }
      }),
      prisma.cliente.count({
        where: {
          ultimaParticipacion: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Últimos 30 días
          }
        }
      })
    ]);

    const promedioComprasPorCliente = totalClientes > 0 
      ? await prisma.compra.count() / totalClientes 
      : 0;

    res.json({
      success: true,
      data: {
        totalClientes,
        totalCompras,
        totalParticipaciones,
        ventasDelMes: ventasDelMes._sum.valor || 0,
        clientesActivos,
        promedioComprasPorCliente: Math.round(promedioComprasPorCliente * 100) / 100
      }
    } as ApiResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener estadísticas'
    } as ApiResponse);
  }
});

// Gestión de productos de ruleta
router.get('/productos-ruleta', async (req, res) => {
  try {
    const productos = await prisma.productoRuleta.findMany({
      include: {
        _count: { select: { participaciones: true } }
      },
      orderBy: { fechaCreacion: 'desc' }
    });
    
    res.json({ success: true, data: productos } as ApiResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener productos de ruleta'
    } as ApiResponse);
  }
});

router.post('/productos-ruleta', async (req, res) => {
  try {
    const validatedData = productoRuletaSchema.parse(req.body);
    
    const producto = await prisma.productoRuleta.create({
      data: validatedData
    });
    
    return res.status(201).json({
      success: true,
      data: producto,
      message: 'Producto creado exitosamente'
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
      error: 'Error al crear producto'
    } as ApiResponse);
  }
});

router.put('/productos-ruleta/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const validatedData = productoRuletaSchema.partial().parse(req.body);
    
    const producto = await prisma.productoRuleta.update({
      where: { id },
      data: validatedData
    });
    
    return res.json({
      success: true,
      data: producto,
      message: 'Producto actualizado exitosamente'
    } as ApiResponse);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      } as ApiResponse);
    }
    return res.status(500).json({
      success: false,
      error: 'Error al actualizar producto'
    } as ApiResponse);
  }
});

router.delete('/productos-ruleta/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.productoRuleta.update({
      where: { id },
      data: { activo: false }
    });
    
    return res.json({
      success: true,
      message: 'Producto desactivado exitosamente'
    } as ApiResponse);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      } as ApiResponse);
    }
    return res.status(500).json({
      success: false,
      error: 'Error al desactivar producto'
    } as ApiResponse);
  }
});

// Gestión de sucursales
router.get('/sucursales', async (req, res) => {
  try {
    const sucursales = await prisma.sucursal.findMany({
      include: {
        _count: { select: { compras: true } }
      },
      orderBy: { nombre: 'asc' }
    });
    
    res.json({ success: true, data: sucursales } as ApiResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener sucursales'
    } as ApiResponse);
  }
});

router.post('/sucursales', async (req, res) => {
  try {
    const validatedData = sucursalSchema.parse(req.body);
    
    const sucursal = await prisma.sucursal.create({
      data: validatedData
    });
    
    return res.status(201).json({
      success: true,
      data: sucursal,
      message: 'Sucursal creada exitosamente'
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
      error: 'Error al crear sucursal'
    } as ApiResponse);
  }
});

// Gestión de códigos diarios
router.get('/codigos-diarios', async (req, res) => {
  try {
    const codigos = await prisma.codigoCompraDiario.findMany({
      orderBy: { fechaCreacion: 'desc' },
      take: 30 // Últimos 30 códigos
    });
    
    res.json({ success: true, data: codigos } as ApiResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener códigos diarios'
    } as ApiResponse);
  }
});

router.post('/codigos-diarios', async (req, res) => {
  try {
    const validatedData = codigoDiarioSchema.parse(req.body);
    
    // Verificar si ya existe un código para hoy
    const hoy = new Date();
    const inicioDelDia = new Date(hoy.setHours(0, 0, 0, 0));
    const finDelDia = new Date(hoy.setHours(23, 59, 59, 999));
    
    const codigoExistente = await prisma.codigoCompraDiario.findFirst({
      where: {
        fecha: {
          gte: inicioDelDia,
          lte: finDelDia
        },
        activo: true
      }
    });
    
    if (codigoExistente) {
      return res.status(400).json({
        success: false,
        error: 'Ya existe un código activo para hoy'
      } as ApiResponse);
    }
    
    const codigo = await prisma.codigoCompraDiario.create({
      data: {
        codigo: validatedData.codigo,
        fecha: new Date()
      }
    });
    
    return res.status(201).json({
      success: true,
      data: codigo,
      message: 'Código diario creado exitosamente'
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
      error: 'Error al crear código diario'
    } as ApiResponse);
  }
});

export default router;