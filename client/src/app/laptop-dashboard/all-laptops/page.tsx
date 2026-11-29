import { getAllLaptops } from '@/services/laptop.services';
import Toolbar from '@/components/laptop-dashboard/all-laptops/Toolbar';
import LaptopCard from '@/components/laptop-dashboard/all-laptops/LaptopCard';
import Pagination from '@/components/laptop-dashboard/all-laptops/Pagination';

interface PageProps {
    searchParams: Promise<{
        search?: string,
        sort?: string,
        brand?: string,
        category?: string,
        price?: string,
        ram?: string,
        page?: string,
        limit?: string
    }>
}

const MyLaptopsPage = async ({ searchParams }: PageProps) => {
    const params = await searchParams;
    const queryString = new URLSearchParams(params as Record<string, string>).toString();

    const laptops = (await getAllLaptops(queryString)).laptops;
    const filters = (await getAllLaptops(queryString)).filters;
    const pagination = (await getAllLaptops(queryString)).pagination;
    console.log(pagination);

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <header>
                <h1 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                    My Laptops
                </h1>
                <p className="mt-2 text-sm text-purple-100/70">
                    This page displays your laptop collection.
                </p>
            </header>

            <div className="flex flex-col gap-6 lg:flex-row">
                <aside className="w-full shrink-0 lg:w-72">
                    <Toolbar filters={filters} />
                </aside>

                <section className="flex-1">
                    {laptops.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-md">
                            <h2 className="text-xl font-bold text-white">No laptops found</h2>
                            <p className="mt-2 max-w-md text-sm text-purple-100/70">
                                Your laptop collection is empty right now.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {laptops.map((laptop) => (
                                <LaptopCard key={laptop.id} laptop={laptop} />
                            ))}
                        </div>
                    )}
                </section>
            </div>

            <Pagination
                pagination={pagination}
            />
        </div>
    );
};

export default MyLaptopsPage;