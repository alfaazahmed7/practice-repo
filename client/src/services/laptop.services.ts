import { getToken } from "@/lib/getToken";
import { LaptopsResponse } from "@/types/laptop";

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;

export const getAllLaptops = async (queryString: string): Promise<LaptopsResponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops?${queryString}`, {
        credentials: 'include',
        headers: {
            authorization: `Bearer ${token}`
        }
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(`Laptop fetched failed with status:${res.status}`);
    }

    return data;
}