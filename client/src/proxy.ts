import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

function redirectToSignUp(request: NextRequest) {
    return NextResponse.redirect(
        new URL("/auth/sign-in", request.url)
    );
}

export function proxy(request: NextRequest) {
    const token = request.cookies.get("token")?.value;

    if (!token) {
        return redirectToSignUp(request);
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        console.error("JWT_SECRET is not configured");

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }

    try {
        const decoded = jwt.verify(token, secret);

        if (
            typeof decoded !== "object" ||
            !decoded ||
            typeof decoded.id !== "string" ||
            !decoded.id.trim()
        ) {
            return redirectToSignUp(request);
        }

        return NextResponse.next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return redirectToSignUp(request);
        }

        console.error("Authentication failed:", error);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

export const config = {
    matcher: ['/auth/authenticated']
}
