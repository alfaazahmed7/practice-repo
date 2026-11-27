import express from 'express';
import { protect } from '../middlewares/auth.middlewares.js';
import { getAllLaptops } from '../controllers/laptop.controller.js';

const router = express.Router();

router.get('/laptops', protect, getAllLaptops);

export default router;