import QuoteForm from "@/components/QuoteForm";
import { products } from "@/lib/products";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const product = products.find((p) => p.id === params.id);

    if (!product) {
        notFound();
    }

    return (
        <div className="animate-fade-in max-w-5xl mx-auto">
            <Link
                href="/collection"
                className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-[#1D3557] mb-6 transition-colors"
            >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Collection
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                {/* Left: Image */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                    <div className="aspect-[3/4] bg-slate-100 rounded-xl overflow-hidden flex items-center justify-center relative">
                        {product.images.length > 0 ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="text-center p-8">
                                <span className="text-slate-300 text-sm font-medium uppercase tracking-wider border border-slate-300 border-dashed px-4 py-3 rounded">
                                    Product Image
                                </span>
                            </div>
                        )}
                        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#1D3557] shadow-sm">
                            {product.season}
                        </div>
                    </div>
                </div>

                {/* Right: Details */}
                <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">
                        {product.styleNo}
                    </span>
                    <h1 className="text-3xl md:text-4xl font-bold text-[#1D3557] mb-4 font-serif">
                        {product.name}
                    </h1>

                    <div className="flex items-center gap-4 mb-8">
                        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
                            <span
                                className="w-4 h-4 rounded-full border border-slate-200 shadow-sm"
                                style={{ backgroundColor: product.colorHex }}
                            />
                            <span className="text-sm font-medium text-slate-700">
                                {product.colorName}
                            </span>
                        </div>
                        <span className="text-slate-300">|</span>
                        <span className="text-sm font-medium text-slate-600">{product.category}</span>
                        <span className="text-slate-300">|</span>
                        <span className="text-sm font-medium text-slate-600">{product.garmentType}</span>
                    </div>

                    <div className="prose prose-slate mb-8">
                        <p className="text-slate-600 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm mb-8">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#1D3557] mb-4 border-b border-slate-100 pb-2">
                            Product Specifications
                        </h3>
                        <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                            <div>
                                <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Fabric</span>
                                <span className="text-sm font-medium text-slate-800">{product.fabric}</span>
                            </div>
                            <div>
                                <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Fit</span>
                                <span className="text-sm font-medium text-slate-800">{product.fit}</span>
                            </div>
                            <div>
                                <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">MOQ</span>
                                <span className="text-sm font-medium text-slate-800">{product.moq} pcs / color</span>
                            </div>
                            <div>
                                <span className="block text-xs text-slate-400 uppercase tracking-wider mb-1">Lead Time</span>
                                <span className="text-sm font-medium text-slate-800">{product.leadTime}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#1D3557] mb-3">
                            Technical Highlights
                        </h3>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-2 text-sm text-slate-600">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>Double-needle topstitching for durability</span>
                            </li>
                            <li className="flex items-start gap-2 text-sm text-slate-600">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>Pre-shrunk fabric to minimize shrinkage</span>
                            </li>
                            <li className="flex items-start gap-2 text-sm text-slate-600">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>Oeko-Tex Standard 100 certified dyes</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Quote Form Section */}
            <div id="quote-form" className="scroll-mt-24">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-[#1D3557] font-serif">Interested in this style?</h2>
                    <p className="text-slate-500">Fill out the form below to receive a detailed quotation.</p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <QuoteForm prefilledStyleNo={product.styleNo} />
                </div>
            </div>
        </div>
    );
}
