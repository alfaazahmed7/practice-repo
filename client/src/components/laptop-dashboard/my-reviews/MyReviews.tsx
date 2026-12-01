'use client';

import Link from 'next/link';
import { FiAlertCircle, FiExternalLink, FiMessageCircle } from 'react-icons/fi';
import { Review } from '@/types/laptop';

interface MyReviewsProps {
    reviews: Review[];
    error?: string | null;
}

export default function MyReviews({ reviews, error }: MyReviewsProps) {
    const reviewCount = reviews.length;

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/10 px-6 py-16 text-center backdrop-blur-md">
                <FiAlertCircle className="mx-auto h-12 w-12 text-rose-400" />
                <h2 className="mt-4 text-xl font-bold text-white">Failed to load reviews</h2>
                <p className="mt-2 max-w-md text-sm text-rose-200/80">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 px-4 py-2 text-sm font-semibold text-fuchsia-200 transition-all hover:bg-fuchsia-400/20 hover:text-white"
                >
                    <FiMessageCircle className="h-4 w-4" />
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <header>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                            My Reviews
                        </h1>
                        <p className="mt-2 text-sm text-purple-100/70">
                            All the reviews you have shared across laptops.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-200">
                        <FiMessageCircle className="h-4 w-4" />
                        <span>{reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}</span>
                    </span>
                </div>
            </header>

            {reviewCount === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-md">
                    <FiMessageCircle className="mx-auto h-12 w-12 text-purple-400/60" />
                    <h2 className="mt-4 text-xl font-bold text-white">No reviews yet</h2>
                    <p className="mt-2 max-w-md text-sm text-purple-100/70">
                        You haven&apos;t written any reviews yet. Start sharing your experience with laptops.
                    </p>
                    <Link
                        href="/laptop-dashboard/all-laptops"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 px-4 py-2 text-sm font-semibold text-fuchsia-200 transition-all hover:bg-fuchsia-400/20 hover:text-white"
                    >
                        <FiExternalLink className="h-4 w-4" />
                        Browse Laptops
                    </Link>
                </div>
            ) : (
                <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {reviews.map((item) => (
                            <div
                                key={item.id}
                                className="rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:border-fuchsia-300/40 hover:bg-white/10"
                            >
                                <div className="flex items-center justify-between gap-3 mb-3">
                                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-purple-200/60">
                                        Laptop {item.laptop_id.slice(-6)}
                                    </span>
                                    <span className="shrink-0 text-[11px] text-purple-200/50">
                                        {new Date(item.created_at).toLocaleDateString(undefined, {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric',
                                        })}
                                    </span>
                                </div>
                                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-purple-100/80">
                                    {item.review}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
