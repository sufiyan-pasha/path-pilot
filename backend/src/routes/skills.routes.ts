import { Router } from 'express';
import { SkillsController } from '../controllers/skills.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/analyze', authenticate as any, SkillsController.analyzeGap as any);
router.get('/latest', authenticate as any, SkillsController.getLatestReport as any);

export default router;
