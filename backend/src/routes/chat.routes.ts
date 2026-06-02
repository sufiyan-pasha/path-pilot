import { Router } from 'express';
import { ChatController } from '../controllers/chat.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/messages', authenticate as any, ChatController.getChatHistory as any);
router.post('/send', authenticate as any, ChatController.sendMessage as any);

export default router;
