export interface Laptop {
    id: string,
    name: string,
    slug: string,
    brand: string,
    model: string,
    price: number,
    processor: string,
    ram: number,
    storage: string,
    gpu: string,
    display: string,
    refresh_rate: number,
    battery: string,
    weight: number,
    operating_system: string,
    description: string,
    stock: number | null,
    rating: number | null,
    category: string,
    is_featured: boolean,
    created_at: string,
    updated_at: string
}

export interface LaptopsResponse {
    message: string,
    laptops: Laptop[],
    filters: LaptopFilters,
    pagination: {
        currentPage: number;
        pageSize: number;
        totalLaptops: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}

export interface LaptopFilters {
    brands: string[],
    categories: string[],
    rams: number[]
}

export interface LaptopResponse {
    message: string,
    laptop: Laptop
}

export interface LaptopReviewData {
    email: string,
    laptopId: string,
    review: string
}

export interface Review {
    id: string,
    email: string,
    laptop_id: string,
    review: string,
    created_at: string
}

export interface LaptopReviewResponse {
    message: string,
    review: Review
}

export interface SingleLaptopReviewsResponse {
    message: string,
    reviews: Review[]
}

export interface CreateLaptopReponse {
    message: string,
    laptop: Laptop
}

export interface UserLaptopsResponse {
    message: string,
    laptops: Laptop[]
}

export interface UserReviewsResponse {
    message: string,
    reviews: Review[]
}