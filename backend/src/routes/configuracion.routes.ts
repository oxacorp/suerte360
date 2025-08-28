import { Router } from 'express';
import { z } from 'zod';
import prisma from '../utils/prisma';
import { authenticateToken, requireAdmin } from '../middleware/auth';
import { ApiResponse } from '../types';

const router: Router = Router();

const configuracionSchema = z.object({
  tituloSorteo: z.string().min(1, 'El título es requerido'),
  nombreSorteo: z.string().min(1, 'El nombre del sorteo es requerido'),
  nombreMarca: z.string().min(1, 'El nombre de la marca es requerido'),
  logoUrl: z.string().optional(),
  fechaInicioSorteo: z.string().datetime(),
  fechaFinSorteo: z.string().datetime(),
  fechaValidezSorteo: z.string().datetime(),
  premioNavidenoTitulo: z.string().min(1, 'El título del premio es requerido'),
  premioNavidenoDesc: z.string().min(1, 'La descripción del premio es requerida'),
  premiosIncluidos: z.string().min(1, 'Los premios incluidos son requeridos'),
  fechaEntregaPremio: z.string().datetime(),
  sorteoActivo: z.boolean(),
  montoMinimoCompra: z.number().min(0)
});

// Ruta pública para obtener configuración
router.get('/publica', async (req, res) => {
  try {
    const configuracion = await prisma.configuracionSorteo.findFirst();
    
    if (!configuracion) {
      // Crear configuración por defecto si no existe
      const nuevaConfiguracion = await prisma.configuracionSorteo.create({
        data: {
          fechaFinSorteo: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 año desde hoy
          fechaValidezSorteo: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          fechaEntregaPremio: new Date(Date.now() + 380 * 24 * 60 * 60 * 1000)
        }
      });
      
      return res.json({
        success: true,
        data: nuevaConfiguracion
      } as ApiResponse);
    }
    
    return res.json({
      success: true,
      data: configuracion
    } as ApiResponse);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error al obtener configuración pública'
    } as ApiResponse);
  }
});

// Rutas protegidas (admin)
router.use(authenticateToken, requireAdmin);

router.get('/', async (req, res) => {
  try {
    const configuracion = await prisma.configuracionSorteo.findFirst();
    
    if (!configuracion) {
      return res.status(404).json({
        success: false,
        error: 'Configuración no encontrada'
      } as ApiResponse);
    }
    
    return res.json({
      success: true,
      data: configuracion
    } as ApiResponse);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error al obtener configuración'
    } as ApiResponse);
  }
});

router.put('/', async (req, res) => {
  try {
    const validatedData = configuracionSchema.parse(req.body);
    
    // Convertir strings de fecha a objetos Date
    const dataWithDates = {
      ...validatedData,
      fechaInicioSorteo: new Date(validatedData.fechaInicioSorteo),
      fechaFinSorteo: new Date(validatedData.fechaFinSorteo),
      fechaValidezSorteo: new Date(validatedData.fechaValidezSorteo),
      fechaEntregaPremio: new Date(validatedData.fechaEntregaPremio)
    };
    
    // Buscar configuración existente
    const configuracionExistente = await prisma.configuracionSorteo.findFirst();
    
    let configuracion;
    if (configuracionExistente) {
      configuracion = await prisma.configuracionSorteo.update({
        where: { id: configuracionExistente.id },
        data: dataWithDates
      });
    } else {
      configuracion = await prisma.configuracionSorteo.create({
        data: dataWithDates
      });
    }
    
    return res.json({
      success: true,
      data: configuracion,
      message: 'Configuración actualizada exitosamente'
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
      error: 'Error al actualizar configuración'
    } as ApiResponse);
  }
});

export default router;