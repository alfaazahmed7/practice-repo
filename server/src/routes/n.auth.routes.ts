import express from 'express';
import { getMe, loginUser, logoutUser, registerUser } from '../controllers/n.auth.controller.js';

const router = express.Router();

router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);
router.get('/auth/get-me', getMe)
router.get('/auth/logout', logoutUser);

export default router;