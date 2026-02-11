import { validationResult } from 'express-validator';
import { get, run } from '../config/db.js';

export const getProfile = async (req, res, next) => {
  try {
    const profile = await get('SELECT id, name, email, created_at FROM users WHERE id = ?', [req.user.id]);
    return res.json(profile);
  } catch (error) {
    return next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name } = req.body;
    await run('UPDATE users SET name = ? WHERE id = ?', [name, req.user.id]);
    const profile = await get('SELECT id, name, email, created_at FROM users WHERE id = ?', [req.user.id]);
    return res.json(profile);
  } catch (error) {
    return next(error);
  }
};
