import { Router } from 'express';
import { body } from 'express-validator';
import { getProfile, updateProfile } from '../controllers/profileController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/', getProfile);
router.put('/', [body('name').trim().notEmpty().isLength({ min: 2 })], updateProfile);

export default router;
