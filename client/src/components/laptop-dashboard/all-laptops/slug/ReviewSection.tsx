'use client';

import React, { useState } from 'react';

type SubmitResult = { success: boolean; message: string };

type ReviewSectionProps = {
    laptopId: string;
    userEmail: string | null;
    submitReview: (formData: FormData) => Promise<SubmitResult>;
};

export default function ReviewSection({ userEmail, submitReview }: ReviewSectionProps) {
    const [review, setReview] = useState('');
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = review.trim();
        if (!trimmed) {
            setFeedback({ type: 'error', text: 'Review cannot be empty.' });
            return;
        }
        if (!userEmail) {
            setFeedback({ type: 'error', text: 'You must be logged in to submit a review.' });
            return;
        }

        setLoading(true);
        setFeedback(null);
        const formData = new FormData();
        formData.set('review', trimmed);

        const result = await submitReview(formData);
        setLoading(false);

        if (result.success) {
            setFeedback({ type: 'success', text: result.message });
            setReview('');
        } else {
            setFeedback({ type: 'error', text: result.message });
        }
    };

    return (
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <h2 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-purple-100/70">
                Share your experience with this laptop.
            </p>

            <div className="mt-6 space-y-4">
                {userEmail ? (
                    <p className="text-xs text-purple-200/60">
                        Posting as <span className="font-medium text-white">{userEmail}</span>
                    </p>
                ) : (
                    <p className="text-sm text-rose-200">
                        You are not logged in.{' '}
                        <a href="/auth/sign-in" className="font-semibold text-fuchsia-300 underline hover:text-white">
                            Sign in
                        </a>{' '}
                        to write a review.
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-3">
                    <textarea
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        disabled={loading || !userEmail}
                        placeholder="Write your review here..."
                        rows={4}
                        className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-purple-100/40 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/50 disabled:opacity-50"
                    />

                    {feedback && (
                        <div
                            className={`rounded-xl border px-4 py-3 text-sm ${
                                feedback.type === 'success'
                                    ? 'border-green-500/30 bg-green-500/10 text-green-200'
                                    : 'border-red-500/30 bg-red-500/10 text-red-200'
                            }`}
                        >
                            {feedback.text}
                        </div>
                    )}

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading || !userEmail || !review.trim()}
                            className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-fuchsia-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-fuchsia-600 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? 'Publishing...' : 'Publish Review'}
                        </button>
                    </div>
                </form>

                {/* Future reviews list placeholder */}
                <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="text-sm text-purple-100/50">No reviews yet. Be the first to share your experience.</p>
                </div>
            </div>
        </section>
    );
}
