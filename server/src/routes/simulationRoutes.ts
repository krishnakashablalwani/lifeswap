import { Router } from 'express';
import { getScenario, submitChoice, syncPersona } from '../controllers/simulationController';

const router = Router();

router.get('/scenario/:id', getScenario);
router.post('/choice', submitChoice);
router.post('/sync', syncPersona);

export default router;
