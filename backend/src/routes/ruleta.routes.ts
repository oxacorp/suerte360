import { Router } from 'express';
import {
  obtenerProductosRuleta,
  girarRuleta,
  obtenerParticipaciones,
  reclamarPremio
} from '../controllers/ruleta.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router: Router = Router();

// Rutas públicas
router.get('/productos', obtenerProductosRuleta);
router.post('/girar', girarRuleta);

// Rutas protegidas (admin)
router.get('/participaciones', authenticateToken, requireAdmin, obtenerParticipaciones);
router.put('/reclamar/:id', authenticateToken, requireAdmin, reclamarPremio);

export default router;