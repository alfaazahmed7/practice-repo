import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface CustomJwtPayload {
    id: string;
    email?: string;
}

export const protect = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({
                message: "Token not found",
            });
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT secret is not configured!");
        }

        const decoded = jwt.verify(token, secret) as CustomJwtPayload;
        if (!decoded.id) {
            return res.status(401).json({
                message: "Invalid session",
            });
        }

        req.user = decoded;
        next();
    }
    catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                message: "Invalid or expired token",
            });
        }

        console.error("Authentication error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}