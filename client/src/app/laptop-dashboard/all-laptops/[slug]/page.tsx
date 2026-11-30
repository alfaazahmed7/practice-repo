import ReviewSection from '@/components/laptop-dashboard/all-laptops/slug/ReviewSection';
import { getMe } from '@/services/auth.server.services';
import { createLaptopReview, getLaptopBySlug, getSingleLaptopReviews } from '@/services/laptop.services';
import { Laptop, Review } from '@/types/laptop';
import Link from 'next/link';
import { CiSaveDown2 } from 'react-icons/ci';
import { FaRegStar, FaStar } from 'react-icons/fa';
import {
    FiArrowLeft,
    FiBattery,
    FiBox,
    FiCpu,
    FiHardDrive,
    FiLayers,
    FiMonitor,
    FiRefreshCw,
    FiZap,
} from 'react-icons/fi';

interface PageProps {
    params: Promise<{ slug: string }>;
}

const LaptopDetailsPage = async ({ params }: PageProps) => {
    const { slug } = await params;
    let laptop: Laptop | undefined;
    try {
        const response = await getLaptopBySlug(slug);
        laptop = response?.laptop;
    } catch {
        laptop = undefined;
    }

    if (!laptop) {
        return (
            <div className="mx-auto max-w-7xl space-y-6">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-md">
                    <h2 className="text-xl font-bold text-white">Laptop not found</h2>
                    <p className="mt-2 max-w-md text-sm text-purple-100/70">
                        The laptop you are looking for does not exist or could not be loaded.
                    </p>
                    <Link
                        href="/laptop-dashboard/all-laptops"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 px-4 py-2 text-sm font-semibold text-fuchsia-200 transition-all hover:bg-fuchsia-400/20 hover:text-white"
                    >
                        <FiArrowLeft className="h-4 w-4" />
                        Back to All Laptops
                    </Link>
                </div>
            </div>
        );
    }

    const rating = laptop.rating != null ? Number(laptop.rating) : 0;
    const filledStars = Math.round(rating);

    let userEmail: string | null = null;
    try {
        const user = await getMe();
        userEmail = user?.user?.email ?? null;
    } catch {
        userEmail = null;
    }

    let reviews: Review[] = [];
    let reviewsError: string | null = null;
    try {
        const reviewsResponse = await getSingleLaptopReviews(laptop.id);
        reviews = reviewsResponse?.reviews ?? [];
    } catch (err) {
        reviewsError = (err as Error)?.message || 'Failed to load reviews. Please try again.';
    }

    const specs = [
        { label: 'Processor', value: laptop.processor, icon: FiCpu },
        { label: 'RAM', value: `${laptop.ram} GB`, icon: FiZap },
        { label: 'Storage', value: laptop.storage, icon: FiHardDrive },
        { label: 'GPU', value: laptop.gpu, icon: FiMonitor },
        { label: 'Display', value: laptop.display, icon: FiMonitor },
        { label: 'Refresh Rate', value: `${laptop.refresh_rate} Hz`, icon: FiRefreshCw },
        { label: 'Battery', value: laptop.battery, icon: FiBattery },
        { label: 'Weight', value: `${laptop.weight} kg`, icon: FiBox },
        { label: 'Operating System', value: laptop.operating_system, icon: FiLayers },
    ];

    async function submitReview(formData: FormData): Promise<{ success: boolean; message: string }> {
        'use server';
        const review = String(formData.get('review') ?? '').trim();
        if (!review) {
            return { success: false, message: 'Review cannot be empty.' };
        }
        if (!userEmail) {
            return { success: false, message: 'You must be logged in to submit a review.' };
        }
        try {
            await createLaptopReview({ email: userEmail, laptopId: laptop!.id, review });
            return { success: true, message: 'Review published successfully.' };
        } catch (err) {
            return { success: false, message: (err as Error)?.message || 'Failed to publish review. Please try again.' };
        }
    }

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Link
                        href="/laptop-dashboard/all-laptops"
                        className="inline-flex items-center gap-2 text-sm font-medium text-purple-200/70 transition hover:text-white"
                    >
                        <FiArrowLeft className="h-4 w-4" />
                        Back to All Laptops
                    </Link>
                    <h1 className="mt-2 bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                        {laptop.name}
                    </h1>
                    <p className="mt-1 text-sm text-purple-100/70">
                        {laptop.brand} · {laptop.model}
                    </p>
                </div>
                {laptop.is_featured && (
                    <span className="inline-flex w-fit items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-300">
                        Featured
                    </span>
                )}
            </header>

            {/* Product summary card */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-block rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-200">
                            {laptop.brand}
                        </span>
                        <span className="inline-block rounded-full border border-purple-300/30 bg-purple-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-200">
                            {laptop.category}
                        </span>
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${laptop.stock && laptop.stock > 0
                                ? 'bg-emerald-400/10 text-emerald-300'
                                : 'bg-rose-400/10 text-rose-300'
                                }`}
                        >
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${laptop.stock && laptop.stock > 0 ? 'bg-emerald-400' : 'bg-rose-400'
                                    }`}
                            />
                            {laptop.stock && laptop.stock > 0 ? `${laptop.stock} In Stock` : 'Out of Stock'}
                        </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                        <div className="flex items-center gap-0.5 text-amber-300">
                            {Array.from({ length: 5 }).map((_, i) =>
                                i < filledStars ? (
                                    <FaStar key={i} className="h-4 w-4" />
                                ) : (
                                    <FaRegStar key={i} className="h-4 w-4" />
                                ),
                            )}
                        </div>
                        <span className="text-sm font-semibold text-white">
                            {rating > 0 ? rating.toFixed(1) : 'N/A'}
                        </span>
                        <span className="text-xs text-purple-200/60">rating</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-purple-100/80">
                        {laptop.description}
                    </p>

                    {/* Bookmark UI-only action */}
                    <div className="mt-6 flex flex-wrap gap-3">
                        <button
                            type="button"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-purple-100/80 transition-all hover:bg-white/10 hover:text-white"
                        >
                            <CiSaveDown2 className="h-4 w-4" />
                            Bookmark / Save Laptop
                        </button>
                    </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-wide text-purple-200/60">
                        Price
                    </p>
                    <p className="mt-2 text-4xl font-extrabold text-white">
                        ₹{Number(laptop.price).toLocaleString('en-IN')}
                    </p>
                    <p className="mt-1 text-xs text-purple-200/60">Inclusive of all taxes</p>

                    <div className="my-4 h-px w-full bg-white/10" />

                    <div className="space-y-2 text-sm text-purple-100/80">
                        <div className="flex items-center justify-between">
                            <span>Brand</span>
                            <span className="font-medium text-white">{laptop.brand}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Model</span>
                            <span className="font-medium text-white">{laptop.model}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Category</span>
                            <span className="font-medium text-white">{laptop.category}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Stock</span>
                            <span className="font-medium text-white">
                                {laptop.stock != null ? laptop.stock : 'N/A'}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specifications */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <h2 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                    Technical Specifications
                </h2>
                <p className="mt-1 text-sm text-purple-100/70">
                    Detailed hardware and software specifications for this laptop.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {specs.map((spec) => {
                        const Icon = spec.icon;
                        return (
                            <div
                                key={spec.label}
                                className="rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-fuchsia-300/40 hover:bg-white/10"
                            >
                                <div className="flex items-center gap-2 text-purple-200/60">
                                    <Icon className="h-4 w-4" />
                                    <span className="text-[11px] font-medium uppercase tracking-wide">
                                        {spec.label}
                                    </span>
                                </div>
                                <p className="mt-2 text-sm font-semibold text-white">
                                    {spec.value}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Customer Reviews */}
            <ReviewSection
                laptopId={laptop.id}
                userEmail={userEmail}
                submitReview={submitReview}
                reviews={reviews}
                reviewsError={reviewsError}
            />
        </div>
    );
};

export default LaptopDetailsPage;
