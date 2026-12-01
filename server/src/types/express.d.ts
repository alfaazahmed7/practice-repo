import { CustomJwtPayload } from "./auth.ts";

declare global {
    namespace Express {
        interface Request {
            user?: CustomJwtPayload;
        }
    }
}

export { };