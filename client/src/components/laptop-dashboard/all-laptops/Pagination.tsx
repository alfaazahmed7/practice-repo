'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

type PaginationProps = {
    pagination: {
        currentPage: number;
        pageSize: number;
        totalLaptops: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
};

export default function Pagination({ pagination }: PaginationProps) {
    const { currentPage, totalPages } = pagination;

    const router = useRouter();
    const searchParams = useSearchParams();

    const createPageUrl = (page: number) => {
        const current = new URLSearchParams(searchParams.toString());

        current.set('page', page.toString());
        router.push(`all-laptops?${current.toString()}`);
    }

    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

    return (
        <nav className="flex flex-wrap items-center justify-center gap-2">
            <button
                type="button"
                onClick={() => createPageUrl(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-purple-100/70 transition hover:border-fuchsia-300/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                Prev
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    type="button"
                    onClick={() => createPageUrl(page)}
                    aria-current={page === currentPage ? 'page' : undefined}
                    className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${page === currentPage
                        ? 'border border-fuchsia-300/40 bg-fuchsia-400/10 text-fuchsia-200'
                        : 'border border-white/10 bg-white/5 text-purple-100/70 hover:border-fuchsia-300/40 hover:text-white'
                        }`}
                >
                    {page}
                </button>
            ))}

            <button
                type="button"
                onClick={() => createPageUrl(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-purple-100/70 transition hover:border-fuchsia-300/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                Next
            </button>
        </nav>
    );
}