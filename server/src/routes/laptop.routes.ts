import express from 'express';
import { protect } from '../middlewares/auth.middlewares.js';
import { createLaptopReview, getSingleLaptopReviews, getAllLaptops, getLaptopBySlug } from '../controllers/laptop.controller.js';

const router = express.Router();

router.get('/laptops', protect, getAllLaptops);
router.post('/laptops/create-review', protect, createLaptopReview);
router.get('/laptops/reviews/:laptopId', protect, getSingleLaptopReviews);
router.get('/laptops/:slug', protect, getLaptopBySlug);

export default router;