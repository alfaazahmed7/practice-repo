import { CustomJwtPayload } from "../middlewares/auth.middlewares.ts";

declare global {
    namespace Express {
        interface Request {
            user?: CustomJwtPayload;
        }
    }
}

export {};