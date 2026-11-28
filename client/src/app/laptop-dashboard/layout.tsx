import LDashboardSidebar from '@/components/laptop-dashboard/lDashboardSidebar';

export default function LaptopDashboardLayout({
    children,
}: LayoutProps<'/laptop-dashboard'>) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950">
            <div className="flex min-h-screen">
                <LDashboardSidebar />
                <main className="flex-1 min-w-0 overflow-x-hidden px-4 py-6 pt-20 md:px-8 md:py-8 md:pt-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
