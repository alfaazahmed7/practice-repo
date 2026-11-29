'use client';

import { useEffect, useState } from 'react';
import { Laptop } from '@/types/laptop';
import { FiRefreshCw, FiSearch } from 'react-icons/fi';
import { useRouter, useSearchParams } from 'next/navigation';

type ToolbarProps = {
    laptops?: Laptop[];
};

export default function Toolbar({ laptops = [] }: ToolbarProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get('q') || '');

    const brands = Array.from(new Set(laptops.map((laptop) => laptop.brand))).sort();
    const categories = Array.from(new Set(laptops.map((laptop) => laptop.category))).sort();
    const rams = Array.from(new Set(laptops.map((laptop) => laptop.ram))).sort((a, b) => a - b);
    console.log(brands, 'brands');

    const activeSort = searchParams.get('sort') && searchParams.get('order')
        ? `${searchParams.get('sort')}-${searchParams.get('order')}`
        : '';

    const updateQeury = (key: string, value: string) => {
        const current = new URLSearchParams(searchParams.toString());

        if (!value || value === 'all') {
            current.delete(key);
        }
        else {
            current.set(key, value);
        }

        router.push(`/laptop-dashboard/all-laptops?${current.toString()}`);
    }

    const updateSort = (value: string) => {
        const current = new URLSearchParams(searchParams.toString());

        const [sort, order] = value.split('-');
        if (sort && order) {
            current.set('sort', sort);
            current.set('order', order);
        }
        else {
            current.delete('sort');
            current.delete('order');
        }

        router.push(`/laptop-dashboard/all-laptops?${current.toString()}`);
    }

    // clear all the filter
    const handleReset = () => {
        setSearch('');
        router.push('/laptop-dashboard/all-laptops');
    }

    // update query params 400ms after user stops typing
    useEffect(() => {
        const delayBounce = setTimeout(() => {
            updateQeury('q', search);
        }, 400);

        return () => clearTimeout(delayBounce);
    }, [search]);

    return (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <h3 className="mb-4 text-sm font-semibold text-white">Filters</h3>

            <div className="space-y-4">
                <div>
                    <label className="mb-1.5 block text-xs font-medium text-purple-200/70">Search</label>
                    <div className="relative">
                        <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200/50" />
                        <input
                            type="text"
                            placeholder="Search laptops..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-purple-200/50 focus:border-fuchsia-300/40"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-purple-200/70">Sort By</label>

                    <select
                        value={activeSort}
                        onChange={(e) => updateSort(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-purple-100 outline-none transition focus:border-fuchsia-300/40 [&_option]:bg-[#1e1635] [&_option]:text-purple-100"
                    >
                        <option value="">Default</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating-desc">Rating: High to Low</option>
                        <option value="name-asc">Name: A to Z</option>
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-purple-200/70">Brand</label>
                    <select
                        // value={brand}
                        // onChange={(e) => setBrand(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-purple-100 outline-none transition focus:border-fuchsia-300/40 [&_option]:bg-[#1e1635] [&_option]:text-purple-100"
                    >
                        <option value="all">All Brands</option>
                        {brands.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-purple-200/70">Category</label>
                    <select
                        // value={category}
                        // onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-purple-100 outline-none transition focus:border-fuchsia-300/40 [&_option]:bg-[#1e1635] [&_option]:text-purple-100"
                    >
                        <option value="all">All Categories</option>
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-purple-200/70">Price Range</label>
                    <select
                        // value={priceRange}
                        // onChange={(e) => setPriceRange(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-purple-100 outline-none transition focus:border-fuchsia-300/40 [&_option]:bg-[#1e1635] [&_option]:text-purple-100"
                    >
                        <option value="all">All Prices</option>
                        <option value="0-50000">Under ₹50,000</option>
                        <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                        <option value="100000-999999">Above ₹1,00,000</option>
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-purple-200/70">RAM</label>
                    <select
                        // value={ram}
                        // onChange={(e) => setRam(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-purple-100 outline-none transition focus:border-fuchsia-300/40 [&_option]:bg-[#1e1635] [&_option]:text-purple-100"
                    >
                        <option value="all">All RAM</option>
                        {rams.map((item) => (
                            <option key={item} value={item}>
                                {item} GB
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 px-4 py-2.5 text-sm font-medium text-fuchsia-200 transition hover:bg-fuchsia-400/20"
                >
                    <FiRefreshCw className="h-4 w-4" />
                    Reset
                </button>
            </div>
        </div>
    );
}