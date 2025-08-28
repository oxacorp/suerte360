import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma';
import { ApiResponse } from '../types';

const router: Router = Router();

router.post('/login', async (req, res) => {
  try {
    const { usuario, password } = req.body;
    
    if (!usuario || !password) {
      return res.status(400).json({
        success: false,
        error: 'Usuario y contraseña son requeridos'
      } as ApiResponse);
    }
    
    // Obtener configuración de admin
    const adminConfig = await prisma.configuracionAdmin.findFirst();
    
    if (!adminConfig) {
      return res.status(500).json({
        success: false,
        error: 'Configuración de administrador no encontrada'
      } as ApiResponse);
    }
    
    // Verificar credenciales
    const isValidUser = usuario === 'admin';
    const isValidPassword = await bcrypt.compare(password, adminConfig.password);
    
    if (!isValidUser || !isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      } as ApiResponse);
    }
    
    // Generar token JWT
    const token = jwt.sign(
      { id: adminConfig.id, usuario: 'admin', role: 'admin' },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '24h' }
    );
    
    return res.json({
      success: true,
      data: {
        token,
        usuario: 'admin',
        role: 'admin'
      },
      message: 'Login exitoso'
    } as ApiResponse);
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as ApiResponse);
  }
});

router.post('/change-password', async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        error: 'Contraseña actual y nueva contraseña son requeridas'
      } as ApiResponse);
    }
    
    const adminConfig = await prisma.configuracionAdmin.findFirst();
    
    if (!adminConfig) {
      return res.status(500).json({
        success: false,
        error: 'Configuración de administrador no encontrada'
      } as ApiResponse);
    }
    
    // Verificar contraseña actual
    const isValidPassword = await bcrypt.compare(currentPassword, adminConfig.password);
    
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Contraseña actual incorrecta'
      } as ApiResponse);
    }
    
    // Encriptar nueva contraseña
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    // Actualizar contraseña
    await prisma.configuracionAdmin.update({
      where: { id: adminConfig.id },
      data: { password: hashedPassword }
    });
    
    return res.json({
      success: true,
      message: 'Contraseña actualizada exitosamente'
    } as ApiResponse);
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as ApiResponse);
  }
});

export default router;