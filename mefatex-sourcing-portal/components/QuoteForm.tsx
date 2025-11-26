"use client";

import { useState, FormEvent } from "react";

interface QuoteFormProps {
    prefilledStyleNo?: string;
}

export default function QuoteForm({ prefilledStyleNo = "" }: QuoteFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        console.log("Form Data Submitted:", data);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center animate-fade-in">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-2">Request Sent Successfully</h3>
                <p className="text-green-700">Thank you – our team will contact you within 24 hours.</p>
                <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-6 text-sm font-semibold text-green-700 hover:text-green-800 underline"
                >
                    Send another request
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
            <h3 className="text-xl font-bold text-[#1D3557] mb-6">Request Quote</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Style No
                    </label>
                    <input
                        type="text"
                        name="styleNo"
                        defaultValue={prefilledStyleNo}
                        readOnly={!!prefilledStyleNo}
                        className={`w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-[#1D3557] focus:border-[#1D3557] ${prefilledStyleNo ? 'text-slate-500 cursor-not-allowed' : 'text-slate-900'}`}
                        placeholder="e.g. MF-2024-001"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="fullName"
                        required
                        className="w-full rounded-lg border-slate-200 focus:ring-[#1D3557] focus:border-[#1D3557]"
                        placeholder="John Doe"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Brand / Company <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="company"
                        required
                        className="w-full rounded-lg border-slate-200 focus:ring-[#1D3557] focus:border-[#1D3557]"
                        placeholder="Your Brand"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        name="email"
                        required
                        className="w-full rounded-lg border-slate-200 focus:ring-[#1D3557] focus:border-[#1D3557]"
                        placeholder="john@example.com"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Country
                    </label>
                    <input
                        type="text"
                        name="country"
                        className="w-full rounded-lg border-slate-200 focus:ring-[#1D3557] focus:border-[#1D3557]"
                        placeholder="United Kingdom"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Target Quantity <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="number"
                        name="quantity"
                        required
                        min="1"
                        className="w-full rounded-lg border-slate-200 focus:ring-[#1D3557] focus:border-[#1D3557]"
                        placeholder="300"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Target Ex-Factory
                    </label>
                    <input
                        type="date"
                        name="targetDate"
                        className="w-full rounded-lg border-slate-200 focus:ring-[#1D3557] focus:border-[#1D3557]"
                    />
                </div>

                <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Additional Notes
                    </label>
                    <textarea
                        name="notes"
                        rows={4}
                        className="w-full rounded-lg border-slate-200 focus:ring-[#1D3557] focus:border-[#1D3557]"
                        placeholder="Any specific requirements about fabric, fit, or packaging..."
                    ></textarea>
                </div>

                <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Tech Pack / Reference (Optional)
                    </label>
                    <input
                        type="file"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-slate-100 file:text-[#1D3557] hover:file:bg-slate-200"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-lg font-bold text-white transition-all ${isSubmitting ? "bg-slate-400 cursor-wait" : "bg-[#1D3557] hover:bg-[#162a45] shadow-lg hover:shadow-xl"
                    }`}
            >
                {isSubmitting ? "Sending Request..." : "Send Request Quote"}
            </button>
        </form>
    );
}
