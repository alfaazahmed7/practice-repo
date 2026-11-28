import { Request, Response } from "express"
import pool from "../config/db.postgresql.js"

export const getAllLaptops = async (req: Request, res: Response) => {
    try {
        const { q } = req.query;

        let result;

        if (q) {
            result = await pool.query(
                `SELECT * FROM laptops
                WHERE name ILIKE $1
                    OR model ILIKE $1
                    OR processor ILIKE $1`,
                [`%${q}%`]
            );
        }
        else {
            result = await pool.query(
                `SELECT * FROM laptops`
            );
        }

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