import { Router } from 'express';
import { createOrderEnquiry } from '../controllers/orderController.js';

const router = Router();

router.post('/', createOrderEnquiry);

export default router;
