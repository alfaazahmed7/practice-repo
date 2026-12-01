import express from 'express';
import { protect } from '../middlewares/auth.middlewares.js';
import { createLaptopReview, getSingleLaptopReviews, getAllLaptops, getLaptopBySlug, createLaptop, getUserLaptops, getUserReviews } from '../controllers/laptop.controller.js';

const router = express.Router();

router.get('/laptops', protect, getAllLaptops);
router.post('/laptops/create-review', protect, createLaptopReview);
router.get('/laptops/reviews/:laptopId', protect, getSingleLaptopReviews);
router.post('/laptops/create-laptop', protect, createLaptop);
router.get('/laptops/user-laptops', protect, getUserLaptops);
router.get('/laptops/user-reviews/:userEmail', protect, getUserReviews);
router.get('/laptops/:slug', protect, getLaptopBySlug);

export default router;