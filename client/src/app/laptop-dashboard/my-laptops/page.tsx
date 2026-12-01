import { getUserLaptops } from '@/services/laptop.services';
import MyLaptopsTable from '@/components/laptop-dashboard/my-laptops/MyLaptopsTable';
import Link from 'next/link';
import { FiPlus, FiMonitor } from 'react-icons/fi';
import { Laptop } from '@/types/laptop';

const MyLaptopPage = async () => {
    let userLaptopsData: Laptop[] = [];
    let error: string | null = null;

    try {
        const response = await getUserLaptops();
        userLaptopsData = response?.laptops ?? [];
    } catch (err) {
        error = (err as Error)?.message || 'Failed to load your laptops. Please try again.';
        userLaptopsData = [];
    }

    const laptopCount = userLaptopsData.length;

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <header>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                            My Laptops
                        </h1>
                        <p className="mt-2 text-sm text-purple-100/70">
                            View and manage the laptops you have created.
                        </p>
                    </div>
                    <Link
                        href="/laptop-dashboard/add-laptop"
                        className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-fuchsia-500/20 to-purple-500/20 px-4 py-2.5 text-sm font-semibold text-fuchsia-200 transition-all hover:from-fuchsia-500/30 hover:to-purple-500/30 hover:text-white"
                    >
                        <FiPlus className="h-4 w-4" />
                        Add Laptop
                    </Link>
                </div>
                <div className="mt-4 flex items-center gap-3 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-200">
                        <FiMonitor className="h-4 w-4" />
                        <span>{laptopCount} {laptopCount === 1 ? 'laptop' : 'laptops'}</span>
                    </span>
                </div>
            </header>

            <MyLaptopsTable laptops={userLaptopsData} error={error ?? undefined} />
        </div>
    );
};

export default MyLaptopPage;