import { Router } from 'express';
import { getSimulations, getAnalysis, submitWhatIf, getCommunity, interactPersona, playTurn, getReel, getInsight } from '../controllers/apiController';

const router = Router();

router.get('/simulations', getSimulations);
router.get('/analysis', getAnalysis);
router.post('/what-if', submitWhatIf);
router.get('/community', getCommunity);
router.post('/persona', interactPersona);
router.post('/play', playTurn);
router.post('/reel', getReel);
router.get('/insight', getInsight);

export default router;
