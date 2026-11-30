import express from 'express';
import { protect } from '../middlewares/auth.middlewares.js';
import { createLaptopReview, getAllLaptops, getLaptopBySlug } from '../controllers/laptop.controller.js';

const router = express.Router();

router.get('/laptops', protect, getAllLaptops);
router.get('/laptops/:slug', protect, getLaptopBySlug);
router.post('/laptops/create-review', protect, createLaptopReview);

export default router;