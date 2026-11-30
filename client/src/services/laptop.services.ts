import { getToken } from "@/lib/getToken";
import { LaptopResponse, LaptopsResponse } from "@/types/laptop";

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;

export const getAllLaptops = async (queryString: string): Promise<LaptopsResponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops?${queryString}`, {
        headers: {
            authorization: `Bearer ${token}`
        },
        credentials: 'include'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(`Laptops fetched failed with status:${res.status}`);
    }

    return data;
}

export const getLaptopBySlug = async (slug: string): Promise<LaptopResponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops/${slug}`, {
        headers: {
            authorization: `Bearer ${token}`
        },
        credentials: 'include'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(`Laptop fetched failed with:${res.status}`);
    }

    return data;
}
