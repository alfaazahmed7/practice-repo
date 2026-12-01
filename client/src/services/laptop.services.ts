import { getToken } from "@/lib/getToken";
import { CreateLaptopReponse, Laptop, LaptopResponse, LaptopReviewData, LaptopReviewResponse, LaptopsResponse, SingleLaptopReviewsResponse, UserLaptopsResponse, UserReviewsResponse } from "@/types/laptop";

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

export const createLaptopReview = async (reviewData: LaptopReviewData): Promise<LaptopReviewResponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops/create-review`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            authorization: `Bearer ${token}`
        },
        credentials: 'include',
        body: JSON.stringify(reviewData)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(`Creating laptop reivew failed with: ${res.status}`);
    }

    return data;
}

export const getSingleLaptopReviews = async (laptopId: string): Promise<SingleLaptopReviewsResponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops/reviews/${laptopId}`, {
        headers: {
            authorization: `Bearer ${token}`
        },
        credentials: 'include'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(`Laptops reviews fetch failed with: ${res.status}`)
    }

    return data;
}

export const createLaptop = async (laptopData: Laptop): Promise<CreateLaptopReponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops/create-laptop`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            authorization: `Bearer ${token}`
        },
        credentials: 'include',
        body: JSON.stringify(laptopData)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data?.message || `Laptop creation failed with: ${res.status}`);
    }

    return data;
}

export const getUserLaptops = async (): Promise<UserLaptopsResponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops/user-laptops`, {
        headers: {
            authorization: `Bearer ${token}`
        },
        credentials: 'include'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(`Fetching user laptops failed with: ${res.status}`);
    }

    return data;
}

export const getUserReviews = async (userEmail: string): Promise<UserReviewsResponse> => {
    const token = await getToken();

    const res = await fetch(`${baseUrl}/api/laptops/user-reviews/${encodeURIComponent(userEmail)}`, {
        headers: {
            authorization: `Bearer ${token}`
        },
        credentials: 'include'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(`User reviews fatch failed with: ${res.status}`);
    }

    return data;
}