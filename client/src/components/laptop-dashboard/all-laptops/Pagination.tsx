'use client';

import { useState } from 'react';

type PaginationProps = {
    totalItems?: number;
    pageSize?: number;
};

export default function Pagination({ totalItems = 0, pageSize = 9 }: PaginationProps) {
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const [currentPage, setCurrentPage] = useState(1);

    const goToPage = (page: number) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

    return (
        <nav className="flex flex-wrap items-center justify-center gap-2">
            <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-purple-100/70 transition hover:border-fuchsia-300/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                Prev
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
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
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-purple-100/70 transition hover:border-fuchsia-300/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                Next
            </button>
        </nav>
    );
}