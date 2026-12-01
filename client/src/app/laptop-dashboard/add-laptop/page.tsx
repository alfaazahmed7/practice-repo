import AddLaptopForm from '@/components/laptop-dashboard/add-laptop/AddLaptopForm';

export default function AddLaptopPage() {
    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <header>
                <h1 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                    Add Laptop
                </h1>
                <p className="mt-2 text-sm text-purple-100/70">
                    Add a new laptop to your inventory. Fields marked with an asterisk (*) are required.
                </p>
            </header>
            <AddLaptopForm />
        </div>
    );
}
