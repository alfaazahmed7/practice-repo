'use client';

import { logoutUser } from '@/services/auth.services';
import { useRouter } from 'next/navigation';

export const LogoutButton = () => {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logoutUser();
            router.push('/auth/sign-in');
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    return (
        <button
            onClick={handleLogout}
            className="w-full py-3.5 rounded-xl border border-white/10 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-semibold hover:from-fuchsia-600 hover:to-purple-700 transition-all"
        >
            Logout
        </button>
    );
};