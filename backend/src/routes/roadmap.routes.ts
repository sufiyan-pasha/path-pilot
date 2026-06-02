import { Router } from 'express';
import { RoadmapController } from '../controllers/roadmap.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/generate', authenticate as any, RoadmapController.generateRoadmap as any);
router.post('/generate-fresher', authenticate as any, RoadmapController.generateFresherRoadmap as any);
router.get('/active', authenticate as any, RoadmapController.getActiveRoadmap as any);
router.put('/update-progress', authenticate as any, RoadmapController.updateProgress as any);

export default router;
