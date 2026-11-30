import { Laptop } from '@/types/laptop';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';
import { FiArrowRight, FiCpu, FiHardDrive, FiMonitor, FiZap } from 'react-icons/fi';

type LaptopCardProps = {
    laptop: Laptop;
};

export default function LaptopCard({ laptop }: LaptopCardProps) {
    const specs = [
        { label: 'Processor', value: laptop.processor, icon: FiCpu },
        { label: 'RAM', value: `${laptop.ram} GB`, icon: FiZap },
        { label: 'Storage', value: laptop.storage, icon: FiHardDrive },
        { label: 'GPU', value: laptop.gpu, icon: FiMonitor },
        { label: 'Display', value: laptop.display, icon: FiMonitor },
        { label: 'Refresh Rate', value: `${laptop.refresh_rate} Hz`, icon: FiZap },
    ];

    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-300/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-fuchsia-500/20">
            <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-fuchsia-500/30 opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

            <div className="flex items-start justify-between gap-3">
                <span className="inline-block rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-200">
                    {laptop.brand}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2.5 py-1 text-xs font-semibold text-amber-300">
                    <FaStar className="h-3.5 w-3.5" />
                    {laptop.rating ?? 'N/A'}
                </span>
            </div>

            <h2 className="mt-4 text-lg font-bold leading-snug text-white transition-colors group-hover:text-fuchsia-200">
                {laptop.name}
            </h2>
            <p className="mt-1 text-xs text-purple-200/60">
                {laptop.model} · {laptop.category}
            </p>

            <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-2xl font-extrabold text-white">
                    ₹{Number(laptop.price).toLocaleString('en-IN')}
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

            <div className="my-4 h-px w-full bg-white/10" />

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 mb-3">
                {specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                        <div key={spec.label}>
                            <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-purple-200/60">
                                <Icon className="h-3.5 w-3.5" />
                                {spec.label}
                            </dt>
                            <dd className="mt-0.5 text-sm font-medium text-purple-50 line-clamp-2">
                                {spec.value}
                            </dd>
                        </div>
                    );
                })}
            </dl>

            <Link
                href={`/laptop-dashboard/all-laptops/${laptop.slug}`}
                className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl border border-fuchsia-300/40 bg-gradient-to-r from-fuchsia-500/20 to-purple-500/20 px-4 py-2.5 text-sm font-semibold text-fuchsia-200 transition-all hover:from-fuchsia-500/30 hover:to-purple-500/30 hover:text-white"
            >
                View Details
                <FiArrowRight className="h-4 w-4" />
            </Link>
        </article>
    );
}