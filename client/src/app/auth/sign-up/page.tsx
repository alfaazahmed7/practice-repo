'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { registerUser } from '@/services/auth.services';
import { useRouter } from 'next/navigation';
import BacktohomeBtn from '@/components/ui/backtohome-btn';

const SignUpPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const user = await registerUser(formData);
            router.push('/auth/sign-in');
            setSuccess('Account created successfully!');
            setFormData({ name: '', email: '', password: '' });
        } catch (err: any) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950 px-6 py-12 sm:px-10 lg:px-16">
            <div className="mx-auto max-w-md">
                <div className="text-center mb-8">
                    <h1 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                        Create Account
                    </h1>
                    <p className="mt-2 text-sm text-purple-100/70">
                        Join us today and get started
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 backdrop-blur-md shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label htmlFor="name" className="block text-sm font-medium text-white">
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                autoComplete="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-text-purple-100/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/50 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="block text-sm font-medium text-white">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-text-purple-100/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/50 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="password" className="block text-sm font-medium text-white">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-text-purple-100/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/50 transition-all"
                            />
                        </div>

                        {error && (
                            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-200">
                                {success}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-xl border border-white/10 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-semibold hover:from-fuchsia-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>
                </div>

                <p className="mt-6 text-center text-sm text-purple-100/70">
                    Already have an account?{' '}
                    <Link href="/auth/sign-in" className="text-white hover:text-fuchsia-300 font-medium transition-colors">
                        Sign in
                    </Link>
                </p>
            </div>

            <div className='mt-10'>
                <BacktohomeBtn />
            </div>
        </main>
    );
};

export default SignUpPage;