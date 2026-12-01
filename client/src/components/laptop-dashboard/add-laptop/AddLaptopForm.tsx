'use client';

import { useState } from 'react';

import { addLaptopAction } from '@/app/laptop-dashboard/add-laptop/addForm.action';

type FormData = {
    name: string;
    slug: string;
    brand: string;
    model: string;
    price: string;
    processor: string;
    ram: string;
    storage: string;
    gpu: string;
    display: string;
    refresh_rate: string;
    battery: string;
    weight: string;
    operating_system: string;
    description: string;
    category: string;
    stock: string;
    rating: string;
    is_featured: boolean;
};

export default function AddLaptopForm() {
    const [form, setForm] = useState<FormData>({
        name: '',
        slug: '',
        brand: '',
        model: '',
        price: '',
        processor: '',
        ram: '',
        storage: '',
        gpu: '',
        display: '',
        refresh_rate: '',
        battery: '',
        weight: '',
        operating_system: '',
        description: '',
        category: '',
        stock: '',
        rating: '',
        is_featured: false,
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

    const setField = (key: string, value: string | boolean) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    const validate = () => {
        if (!form.name.trim()) return 'Name is required.';
        if (!form.slug.trim()) return 'Slug is required.';
        if (!form.brand.trim()) return 'Brand is required.';
        if (!form.model.trim()) return 'Model is required.';
        if (!form.price.trim()) return 'Price is required.';
        if (parseFloat(form.price) < 0) return 'Price must not be negative.';
        if (!form.processor.trim()) return 'Processor is required.';
        if (!form.ram.trim()) return 'RAM is required.';
        if (!form.storage.trim()) return 'Storage is required.';
        if (!form.gpu.trim()) return 'GPU is required.';
        if (!form.display.trim()) return 'Display is required.';
        if (!form.refresh_rate.trim()) return 'Refresh Rate is required.';
        if (!form.battery.trim()) return 'Battery is required.';
        if (!form.weight.trim()) return 'Weight is required.';
        if (!form.operating_system.trim()) return 'Operating System is required.';
        if (!form.description.trim()) return 'Description is required.';
        if (!form.category.trim()) return 'Category is required.';

        if (form.stock.trim() !== '') {
            if (!Number.isInteger(parseInt(form.stock, 10)) || parseInt(form.stock, 10) < 0) {
                return 'Stock must be a valid non-negative integer.';
            }
        }

        if (form.rating.trim() !== '') {
            const rating = parseFloat(form.rating);
            if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
                return 'Rating must be between 0 and 5.';
            }
        }

        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);

        const error = validate();
        if (error) {
            setMessage({ kind: 'error', text: error });
            return;
        }

        setLoading(true);
        try {
            const stock = form.stock.trim() ? parseInt(form.stock, 10) : null;
            const rating = form.rating.trim() ? parseFloat(form.rating) : null;

            const payload = {
                name: form.name.trim(),
                slug: form.slug.trim(),
                brand: form.brand.trim(),
                model: form.model.trim(),
                price: parseFloat(form.price),
                processor: form.processor.trim(),
                ram: parseInt(form.ram, 10),
                storage: form.storage.trim(),
                gpu: form.gpu.trim(),
                display: form.display.trim(),
                refresh_rate: parseInt(form.refresh_rate, 10),
                battery: form.battery.trim(),
                weight: parseFloat(form.weight),
                operating_system: form.operating_system.trim(),
                description: form.description.trim(),
                category: form.category.trim(),
                stock,
                rating,
                is_featured: form.is_featured,
            };

            const result = await addLaptopAction(payload);

            if (result.success) {
                setMessage({ kind: 'success', text: result.message });
                setForm({
                    name: '',
                    slug: '',
                    brand: '',
                    model: '',
                    price: '',
                    processor: '',
                    ram: '',
                    storage: '',
                    gpu: '',
                    display: '',
                    refresh_rate: '',
                    battery: '',
                    weight: '',
                    operating_system: '',
                    description: '',
                    category: '',
                    stock: '',
                    rating: '',
                    is_featured: false,
                });
            } else {
                setMessage({ kind: 'error', text: result.message });
            }
        } catch {
            setMessage({ kind: 'error', text: 'Failed to create laptop. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const dismiss = () => setMessage(null);

    const inputClass =
        'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-purple-100/50 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-fuchsia-500';

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {message && (
                <div
                    className={
                        message.kind === 'success'
                            ? 'rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-200'
                            : 'rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200'
                    }
                >
                    {message.text}
                    <button
                        type="button"
                        onClick={dismiss}
                        disabled={loading}
                        className="mt-2 text-xs underline text-purple-100/70 hover:text-white"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Basic Information */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-md">
                <h2 className="text-base font-semibold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-cyan-400"></span>
                    Basic Information
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Name <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => {
                                setField('name', e.target.value);
                                if (!form.slug.trim()) {
                                    setField('slug', generateSlug(e.target.value));
                                }
                            }}
                            placeholder="e.g. MacBook Pro"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Slug <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.slug}
                            onChange={(e) => setField('slug', e.target.value)}
                            placeholder="e.g. macbook-pro"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Brand <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.brand}
                            onChange={(e) => setField('brand', e.target.value)}
                            placeholder="e.g. Apple"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Model <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.model}
                            onChange={(e) => setField('model', e.target.value)}
                            placeholder="e.g. M3 Pro"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-sm font-medium text-purple-100/70">
                            Category <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.category}
                            onChange={(e) => setField('category', e.target.value)}
                            placeholder="e.g. Gaming"
                            className={inputClass}
                        />
                    </div>
                </div>
            </section>

            {/* Pricing & Inventory */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-md">
                <h2 className="text-base font-semibold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-fuchsia-400"></span>
                    Pricing & Inventory
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Price <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="number"
                            value={form.price}
                            onChange={(e) => setField('price', e.target.value)}
                            placeholder="e.g. 1999.00"
                            step="any"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Stock <span className="ml-1 text-xs text-purple-100/50">(optional)</span>
                        </label>
                        <input
                            type="number"
                            value={form.stock}
                            onChange={(e) => setField('stock', e.target.value)}
                            placeholder="e.g. 10"
                            step="1"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Rating <span className="ml-1 text-xs text-purple-100/50">(optional)</span>
                        </label>
                        <input
                            type="number"
                            value={form.rating}
                            onChange={(e) => setField('rating', e.target.value)}
                            placeholder="e.g. 4.5"
                            step="any"
                            className={inputClass}
                        />
                    </div>

                    <div className="md:col-span-2 flex items-center gap-3">
                        <input
                            id="is_featured"
                            type="checkbox"
                            checked={form.is_featured}
                            onChange={(e) => setField('is_featured', e.target.checked)}
                            className="w-5 h-5 rounded border-white/10 bg-white/5 text-fuchsia-500 focus:ring-fuchsia-500"
                        />
                        <label
                            htmlFor="is_featured"
                            className="text-sm font-medium text-purple-100/70"
                        >
                            Is featured{' '}
                            <span className="ml-1 text-xs text-purple-100/50">(optional)</span>
                        </label>
                    </div>
                </div>
            </section>

            {/* Hardware Specifications */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-md">
                <h2 className="text-base font-semibold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-indigo-400"></span>
                    Hardware Specifications
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Processor <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.processor}
                            onChange={(e) => setField('processor', e.target.value)}
                            placeholder="e.g. Apple M3 Pro"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            RAM (GB) <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="number"
                            value={form.ram}
                            onChange={(e) => setField('ram', e.target.value)}
                            placeholder="e.g. 16"
                            step="1"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Storage <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.storage}
                            onChange={(e) => setField('storage', e.target.value)}
                            placeholder="e.g. 512 GB SSD"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            GPU <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.gpu}
                            onChange={(e) => setField('gpu', e.target.value)}
                            placeholder="e.g. 18-core GPU"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-sm font-medium text-purple-100/70">
                            Display <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.display}
                            onChange={(e) => setField('display', e.target.value)}
                            placeholder="e.g. 14.2 inch Liquid Retina"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Refresh Rate (Hz) <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="number"
                            value={form.refresh_rate}
                            onChange={(e) => setField('refresh_rate', e.target.value)}
                            placeholder="e.g. 120"
                            step="1"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Battery <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.battery}
                            onChange={(e) => setField('battery', e.target.value)}
                            placeholder="e.g. Up to 18 hours"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-purple-100/70">
                            Weight (kg) <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="number"
                            value={form.weight}
                            onChange={(e) => setField('weight', e.target.value)}
                            placeholder="e.g. 1.6"
                            step="any"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-sm font-medium text-purple-100/70">
                            Operating System <span className="ml-1 text-xs text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={form.operating_system}
                            onChange={(e) => setField('operating_system', e.target.value)}
                            placeholder="e.g. macOS"
                            className={inputClass}
                        />
                    </div>
                </div>
            </section>

            {/* Additional Information */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-md">
                <h2 className="text-base font-semibold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-amber-400"></span>
                    Additional Information
                </h2>
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-purple-100/70">
                        Description <span className="ml-1 text-xs text-red-400">*</span>
                    </label>
                    <textarea
                        value={form.description}
                        onChange={(e) => setField('description', e.target.value)}
                        rows={5}
                        placeholder="Describe this laptop..."
                        className={`${inputClass} resize-none`}
                    />
                </div>
            </section>

            <div className="pt-4 flex flex-col sm:flex-row sm:justify-end gap-3">
                <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-2.5 rounded-xl text-sm font-semibold text-white transition shadow-lg shadow-fuchsia-500/20 disabled:opacity-70 disabled:cursor-not-allowed bg-gradient-to-r from-fuchsia-500 via-purple-600 to-indigo-600 hover:from-fuchsia-600 hover:via-purple-700 hover:to-indigo-700"
                >
                    {loading ? 'Creating laptop...' : 'Create Laptop'}
                </button>
            </div>
        </form>
    );
}
