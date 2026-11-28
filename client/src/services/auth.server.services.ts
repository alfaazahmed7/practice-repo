import { getToken } from "@/lib/getToken";
import { getMeResponse } from "@/types/auth";

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;

export const getMe = async (): Promise<getMeResponse> => {
    const token = await getToken();

    if (!baseUrl) {
        throw new Error('NEXT_PUBLIC_SERVER_URL is not configured!');
    }

    const res = await fetch(`${baseUrl}/api/n/auth/get-me`, {
        headers: {
            authorization: `Bearer ${token}`
        },
        credentials: 'include'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error('You are not authorized!');
    }

    return data;
}