'use server';

import { createLaptop } from '@/services/laptop.services';
import type { Laptop } from '@/types/laptop';

export type AddLaptopPayload = Omit<Laptop, 'id' | 'user_id' | 'created_at' | 'updated_at'>;

export async function addLaptopAction(
    laptopData: AddLaptopPayload
): Promise<{ success: boolean; message: string }> {
    try {
        await createLaptop(laptopData as Laptop);
        return { success: true, message: 'Laptop created successfully.' };
    } catch (err) {
        return {
            success: false,
            message: (err as Error)?.message || 'Failed to create laptop. Please try again.',
        };
    }
}
