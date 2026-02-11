import { validationResult } from 'express-validator';
import { all, get, run } from '../config/db.js';

export const getTasks = async (req, res, next) => {
  try {
    const { q = '', status = '', priority = '' } = req.query;
    const filters = ['user_id = ?'];
    const params = [req.user.id];

    if (q) {
      filters.push('(title LIKE ? OR description LIKE ?)');
      params.push(`%${q}%`, `%${q}%`);
    }
    if (status) {
      filters.push('status = ?');
      params.push(status);
    }
    if (priority) {
      filters.push('priority = ?');
      params.push(priority);
    }

    const tasks = await all(
      `SELECT * FROM tasks WHERE ${filters.join(' AND ')} ORDER BY datetime(created_at) DESC`,
      params,
    );

    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, description = '', status = 'todo', priority = 'medium', dueDate = null } = req.body;
    const result = await run(
      `INSERT INTO tasks (user_id, title, description, status, priority, due_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, title, description, status, priority, dueDate],
    );

    const task = await get('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [result.id, req.user.id]);
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { id } = req.params;
    const existing = await get('SELECT id FROM tasks WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (!existing) return res.status(404).json({ message: 'Task not found' });

    const { title, description = '', status, priority, dueDate = null } = req.body;
    await run(
      `UPDATE tasks
       SET title = ?, description = ?, status = ?, priority = ?, due_date = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND user_id = ?`,
      [title, description, status, priority, dueDate, id, req.user.id],
    );

    const task = await get('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [id, req.user.id]);
    return res.json(task);
  } catch (error) {
    return next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await run('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (!result.changes) return res.status(404).json({ message: 'Task not found' });

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
