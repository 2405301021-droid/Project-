import { Router } from 'express';
import {
  getMenuItemById,
  getMenuItems,
} from '../controllers/menuController.js';

const router = Router();

router.get('/', getMenuItems);
router.get('/:id', getMenuItemById);

export default router;
