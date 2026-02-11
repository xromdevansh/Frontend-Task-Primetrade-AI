import { Router } from 'express';
import { body } from 'express-validator';
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from '../controllers/taskController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

const taskValidators = [
  body('title').trim().notEmpty().isLength({ min: 3 }),
  body('status').optional().isIn(['todo', 'in_progress', 'done']),
  body('priority').optional().isIn(['low', 'medium', 'high']),
];

router.use(authMiddleware);
router.get('/', getTasks);
router.post('/', taskValidators, createTask);
router.put('/:id', taskValidators, updateTask);
router.delete('/:id', deleteTask);

export default router;
