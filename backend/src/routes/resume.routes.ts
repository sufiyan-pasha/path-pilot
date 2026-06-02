import { Router } from 'express';
import { ResumeController } from '../controllers/resume.controller';
import { authenticate } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = Router();

router.post('/upload', authenticate as any, upload.single('resume'), ResumeController.uploadAndAnalyze as any);
router.get('/latest', authenticate as any, ResumeController.getLatestAnalysis as any);

export default router;
