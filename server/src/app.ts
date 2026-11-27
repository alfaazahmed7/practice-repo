import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import cookieParser from 'cookie-parser';

const app = express();
app.use(cors({
    origin: process.env.NEXT_CLIENT_URL,
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('Practice Server Is Running Properly!');
});

// routes imports
import mobileRoutes from './routes/mobile.routes.js';
import authRoutes from './routes/auth.routes.js';
import nauthRoutes from './routes/n.auth.routes.js';
import laptopRoutes from './routes/laptop.routes.js';

// routes
app.use('/api', mobileRoutes);
app.use('/api', authRoutes);
app.use('/api/n', nauthRoutes);
app.use('/api', laptopRoutes)

export default app;