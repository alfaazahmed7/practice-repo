'use client';

import { Laptop } from '@/types/laptop';
import Link from 'next/link';
import { FiEdit, FiTrash2, FiEye, FiExternalLink, FiAlertCircle } from 'react-icons/fi';

interface MyLaptopsTableProps {
    laptops: Laptop[];
    error?: string;
}

export default function MyLaptopsTable({ laptops, error }: MyLaptopsTableProps) {
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/10 px-6 py-16 text-center backdrop-blur-md">
                <FiAlertCircle className="mx-auto h-12 w-12 text-rose-400" />
                <h2 className="mt-4 text-xl font-bold text-white">Failed to load laptops</h2>
                <p className="mt-2 max-w-md text-sm text-rose-200/80">
                    {error}
                </p>
            </div>
        );
    }

    if (laptops.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-md">
                <FiExternalLink className="mx-auto h-12 w-12 text-purple-400/60" />
                <h2 className="mt-4 text-xl font-bold text-white">No laptops found</h2>
                <p className="mt-2 max-w-md text-sm text-purple-100/70">
                    You haven&apos;t created any laptops yet. Get started by adding your first laptop.
                </p>
                <Link
                    href="/laptop-dashboard/add-laptop"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 px-4 py-2 text-sm font-semibold text-fuchsia-200 transition-all hover:bg-fuchsia-400/20 hover:text-white"
                >
                    <FiExternalLink className="h-4 w-4" />
                    Add Your First Laptop
                </Link>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[800px] text-left">
                    <thead>
                        <tr className="border-b border-white/10 bg-white/5">
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Laptop
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Brand & Model
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Price
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Category
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Specs
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Stock
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Rating
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Featured
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-purple-200/60">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {laptops.map((laptop) => (
                            <tr
                                key={laptop.id}
                                className="transition-colors hover:bg-white/5"
                            >
                                <td className="px-4 py-4">
                                    <div>
                                        <p className="font-medium text-white truncate max-w-xs">
                                            {laptop.name}
                                        </p>
                                        <p className="text-xs text-purple-200/60 truncate max-w-xs">
                                            {laptop.slug}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex flex-col gap-1">
                                        <span className="inline-block rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-cyan-200">
                                            {laptop.brand}
                                        </span>
                                        <span className="inline-block rounded-full border border-purple-300/30 bg-purple-400/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-purple-200">
                                            {laptop.model}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    <span className="text-lg font-bold text-white">
                                        ₹{Number(laptop.price).toLocaleString('en-IN')}
                                    </span>
                                </td>
                                <td className="px-4 py-4">
                                    <span className="inline-block rounded-full border border-fuchsia-300/30 bg-fuchsia-400/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-fuchsia-200">
                                        {laptop.category}
                                    </span>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex flex-wrap gap-1.5 text-xs text-purple-100/80">
                                        <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/5">
                                            <span className="text-purple-200/60">RAM:</span>
                                            <span className="font-medium">{laptop.ram} GB</span>
                                        </span>
                                        <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/5">
                                            <span className="text-purple-200/60">Storage:</span>
                                            <span className="font-medium">{laptop.storage}</span>
                                        </span>
                                        <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/5">
                                            <span className="text-purple-200/60">CPU:</span>
                                            <span className="font-medium truncate max-w-[120px]">{laptop.processor}</span>
                                        </span>
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    {laptop.stock != null && laptop.stock > 0 ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                            {laptop.stock} In Stock
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-400/10 px-2.5 py-1 text-xs font-semibold text-rose-300">
                                            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                                            Out of Stock
                                        </span>
                                    )}
                                </td>
                                <td className="px-4 py-4">
                                    {laptop.rating != null ? (
                                        <div className="flex items-center gap-1">
                                            <span className="text-amber-300">★</span>
                                            <span className="font-medium text-white">{Number(laptop.rating).toFixed(1)}</span>
                                        </div>
                                    ) : (
                                        <span className="text-purple-200/60">N/A</span>
                                    )}
                                </td>
                                <td className="px-4 py-4">
                                    {laptop.is_featured ? (
                                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-amber-300">
                                            Featured
                                        </span>
                                    ) : (
                                        <span className="text-purple-200/60">—</span>
                                    )}
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-2">
                                        <Link
                                            href={`/laptop-dashboard/all-laptops/${laptop.slug}`}
                                            className="inline-flex items-center gap-1 rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-all hover:bg-cyan-400/20 hover:text-white"
                                            title="View Details"
                                        >
                                            <FiEye className="h-3.5 w-3.5" />
                                            <span className="hidden sm:inline">View</span>
                                        </Link>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-1 rounded-lg border border-amber-300/30 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-200 transition-all hover:bg-amber-400/20 hover:text-white"
                                            disabled
                                            title="Edit functionality not yet available"
                                        >
                                            <FiEdit className="h-3.5 w-3.5" />
                                            <span className="hidden sm:inline">Edit</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-1 rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-1.5 text-xs font-medium text-rose-200 transition-all hover:bg-rose-400/20 hover:text-white"
                                            disabled
                                            title="Delete functionality not yet available"
                                        >
                                            <FiTrash2 className="h-3.5 w-3.5" />
                                            <span className="hidden sm:inline">Delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="border-t border-white/10 px-4 py-3 text-xs text-purple-200/60">
                <p>Edit and Delete functionality is not yet available in the backend.</p>
            </div>
        </div>
    );
}