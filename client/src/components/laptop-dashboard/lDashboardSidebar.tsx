'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { ComponentType } from 'react';
import { CgProfile } from 'react-icons/cg';
import { CiSaveDown2 } from 'react-icons/ci';
import {
    FiHome,
    FiMenu,
    FiMonitor,
    FiX,
} from 'react-icons/fi';
import { IoMdAdd } from 'react-icons/io';
import { IoLaptop } from 'react-icons/io5';
import { MdRateReview } from 'react-icons/md';
import { PiLaptopBold } from 'react-icons/pi';

type NavItem = {
    label: string;
    href: string;
    icon: ComponentType<{ className?: string }>;
};

const navItems: NavItem[] = [
    { label: 'Overview', href: '/laptop-dashboard/overview', icon: FiHome },
    { label: 'Add Laptop', href: '/laptop-dashboard/add-laptop', icon: IoMdAdd },
    { label: 'All Laptops', href: '/laptop-dashboard/all-laptops', icon: PiLaptopBold },
    { label: 'My Laptops', href: '/laptop-dashboard/my-laptops', icon: IoLaptop },
    { label: 'My Reviews', href: '/laptop-dashboard/my-reviews', icon: MdRateReview  },
    { label: 'Saved Laptops', href: '/laptop-dashboard/saved-laptops', icon: CiSaveDown2 },
    { label: 'Profile', href: '/laptop-dashboard/profile', icon: CgProfile },
];

const isActive = (pathname: string, href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

export default function LDashboardSidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const renderNav = (onNavigate?: () => void) => (
        <nav className="flex-1 space-y-1 px-4">
            {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                return (
                    <Link
                        key={item.label}
                        href={item.href}
                        onClick={onNavigate}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${active
                                ? 'border border-fuchsia-300/40 bg-fuchsia-400/15 text-fuchsia-200 shadow-lg shadow-fuchsia-500/10'
                                : 'text-purple-100/70 hover:bg-white/5 hover:text-white'
                            }`}
                    >
                        <Icon className="h-5 w-5 shrink-0" />
                        <span>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );

    const branding = (
        <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-fuchsia-400 via-purple-500 to-indigo-500 text-white shadow-lg shadow-fuchsia-500/30">
                <FiMonitor className="h-5 w-5" />
            </div>
            <div>
                <h2 className="text-base font-bold text-white">Laptop Dashboard</h2>
                <p className="text-xs text-purple-200/60">Admin panel</p>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile top bar */}
            <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-white/10 bg-indigo-950/80 px-4 backdrop-blur-md md:hidden">
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Open navigation"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                >
                    <FiMenu className="h-5 w-5" />
                </button>
                <span className="text-sm font-semibold text-white">Laptop Dashboard</span>
                <span className="w-9" />
            </div>

            {/* Desktop sidebar */}
            <aside className="hidden md:flex md:w-64 lg:w-72 md:shrink-0 md:self-start md:sticky md:top-0 md:h-screen md:flex-col md:overflow-y-auto md:border-r md:border-white/10 md:bg-white/5 md:backdrop-blur-md">
                <div className="p-6">{branding}</div>
                {renderNav()}
                <div className="border-t border-white/10 p-4">
                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-purple-100/70 transition hover:bg-white/5 hover:text-white"
                    >
                        <FiHome className="h-5 w-5 shrink-0" />
                        <span>Back to Home</span>
                    </Link>
                </div>
            </aside>

            {/* Mobile drawer */}
            {open && (
                <>
                    <div
                        className="fixed inset-0 z-40 bg-black/60 md:hidden"
                        onClick={() => setOpen(false)}
                    />
                    <div className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[80vw] flex-col border-r border-white/10 bg-indigo-950/95 backdrop-blur-md md:hidden">
                        <div className="flex items-center justify-between border-b border-white/10 p-4">
                            {branding}
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label="Close navigation"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                            >
                                <FiX className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto py-4">
                            {renderNav(() => setOpen(false))}
                        </div>
                        <div className="border-t border-white/10 p-4">
                            <Link
                                href="/"
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-purple-100/70 transition hover:bg-white/5 hover:text-white"
                            >
                                <FiHome className="h-5 w-5 shrink-0" />
                                <span>Back to Home</span>
                            </Link>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
