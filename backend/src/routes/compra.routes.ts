import { Router } from 'express';
import {
  crearCompra,
  obtenerCompras,
  verificarCompra,
  obtenerComprasPorCliente
} from '../controllers/compra.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router: Router = Router();

// Rutas públicas
router.post('/', crearCompra);
router.get('/cliente/:cedula', obtenerComprasPorCliente);

// Rutas protegidas (admin)
router.get('/', authenticateToken, requireAdmin, obtenerCompras);
router.put('/verificar/:codigo', authenticateToken, requireAdmin, verificarCompra);

export default router;