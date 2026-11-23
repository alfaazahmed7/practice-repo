import { login, loginUserData, registerUserData, registration } from "@/types/auth";

export const registerUser = async (registrationData: registerUserData): Promise<registration> => {
    const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error('Registration failed');
    }

    return data;
}

export const loginUser = async (loginData: loginUserData): Promise<login> => {
    const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(loginData)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error('Login failed');
    }

    return data;
}