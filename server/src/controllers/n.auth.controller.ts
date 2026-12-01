import { Request, Response } from 'express';
import pool from '../config/db.postgresql.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

interface CustomJwtPayload {
    id: string
}

export const registerUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            throw new Error('All fields are required');
        }

        const existingUser = await pool.query(
            `SELECT id FROM users
            WHERE email = $1`,
            [email]
        );
        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: 'User already exist'
            });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `INSERT INTO users (name, email, password)
            VALUES($1, $2, $3)
            RETURNING id, name, email`,
            [name, email, hashPassword]
        );

        const user = result.rows[0];

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET!,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(201).json({
            message: 'Registration successful',
            user: {
                name: user.name,
                email: user.email
            }
        });
    }
    catch (error) {
        console.error('Registration failed with:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
}

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new Error('All fields are required');
        }

        const result = await pool.query(
            `SELECT * FROM users
            WHERE email = $1`,
            [email]
        );
        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const user = result.rows[0];

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );
        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET!,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            message: 'Login successful',
            user: {
                name: user.name,
                email: user.email
            }
        });
    }
    catch (error) {
        console.error('Login failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}

export const getMe = async (req: Request, res: Response) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({
                message: 'Token not found'
            });
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT secret is not configured!');
        }

        const decoded = jwt.verify(token, secret) as CustomJwtPayload;
        if (!decoded.id) {
            return res.status(401).json({
                message: 'Invalid session'
            });
        }

        const result = await pool.query(
            `SELECT name, email FROM users
            WHERE id = $1`,
            [decoded.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const user = result.rows[0];

        res.status(200).json({
            success: true,
            message: 'User fetched successfully',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    }
    catch (error) {
        console.error('User fetch failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}

export const logoutUser = async (req: Request, res: Response) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
        });

        return res.status(200).json({
            message: 'Logout successfull'
        });
    }
    catch (error) {
        console.error('Logut failed with:', error);

        return res.status(500).json({
            message: 'Server error happened'
        });
    }
}