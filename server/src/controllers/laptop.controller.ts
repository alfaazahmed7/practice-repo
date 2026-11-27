import { Request, Response } from "express"
import pool from "../config/db.postgresql.js"

export const getAllLaptops = async (req: Request, res: Response) => {
    try {
        const result = await pool.query(
            `SELECT * FROM laptops`
        );

        res.status(200).json({
            message: 'Laptops fetched successfully',
            laptops: result.rows
        });
    }
    catch (error) {
        console.error('User fetching failed with:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
}