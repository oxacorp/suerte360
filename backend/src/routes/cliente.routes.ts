import { Router } from 'express';
import {
  crearCliente,
  obtenerClientes,
  obtenerClientePorCedula,
  actualizarCliente,
  eliminarCliente
} from '../controllers/cliente.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router: Router = Router();

// Rutas públicas
router.post('/', crearCliente);
router.get('/cedula/:cedula', obtenerClientePorCedula);

// Rutas protegidas (admin)
router.get('/', authenticateToken, requireAdmin, obtenerClientes);
router.put('/:id', authenticateToken, requireAdmin, actualizarCliente);
router.delete('/:id', authenticateToken, requireAdmin, eliminarCliente);

export default router;