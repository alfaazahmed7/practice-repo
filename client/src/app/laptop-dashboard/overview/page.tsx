import BacktohomeBtn from '@/components/ui/backtohome-btn';

export default function LaptopDashboardPage() {
    return (
        <div className="space-y-6">
            <header>
                <h1 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                    Laptop Dashboard
                </h1>
                <p className="mt-2 text-sm text-purple-100/70">
                    Welcome to your laptop management dashboard.
                </p>
            </header>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: 'Total Laptops', value: '128' },
                    { label: 'In Stock', value: '96' },
                    { label: 'Low Stock', value: '12' },
                    { label: 'Orders', value: '34' },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md"
                    >
                        <p className="text-xs font-semibold uppercase tracking-wide text-purple-200/60">
                            {stat.label}
                        </p>
                        <p className="mt-2 text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                ))}
            </section>
        </div>
    );
}
