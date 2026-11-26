import { login, loginUserData, logoutResponse, registerUserData, registration } from "@/types/auth";

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;

export const registerUser = async (registrationData: registerUserData): Promise<registration> => {
    if (!baseUrl) {
        throw new Error('NEXT_PUBLIC_SERVER_URL is not configured!');
    }

    const res = await fetch(`${baseUrl}/api/n/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(registrationData)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error('Registration failed');
    }

    return data;
}

export const loginUser = async (loginData: loginUserData): Promise<login> => {
    if (!baseUrl) {
        throw new Error('NEXT_PUBLIC_SERVER_URL is not configured!');
    }

    const res = await fetch(`${baseUrl}/api/n/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(loginData)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error('Login failed');
    }

    return data;
}

export const logoutUser = async (): Promise<logoutResponse> => {
    const res = await fetch(`${baseUrl}/api/n/auth/logout`, {
        credentials: 'include'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error('Logut failed');
    }

    return data;
}