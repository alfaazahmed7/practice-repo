import express from 'express';
import { protect } from '../middlewares/auth.middlewares.js';
import { getAllLaptops, getLaptopBySlug } from '../controllers/laptop.controller.js';

const router = express.Router();

router.get('/laptops', protect, getAllLaptops);
router.get('/laptops/:slug', protect, getLaptopBySlug);

export default router;