import QuoteForm from "@/components/QuoteForm";

export default function ContactPage() {
    return (
        <div className="animate-fade-in max-w-5xl mx-auto">
            <div className="mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-[#1D3557] mb-4 font-serif">
                    Contact Us
                </h1>
                <p className="text-slate-500">
                    Get in touch with our team for general inquiries or to start a new project.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left: Contact Info */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                        <h3 className="text-lg font-bold text-[#1D3557] mb-6 font-serif">
                            Mefatex Sourcing Office
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                                    Address
                                </span>
                                <p className="text-slate-700">
                                    Merkez Mah. Abide-i Hürriyet Cad.<br />
                                    Şişli, Istanbul<br />
                                    Turkey
                                </p>
                            </div>

                            <div>
                                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                                    Email
                                </span>
                                <a href="mailto:info@mefatex.com" className="text-[#1D3557] font-medium hover:underline">
                                    info@mefatex.com
                                </a>
                            </div>

                            <div>
                                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                                    Phone
                                </span>
                                <p className="text-slate-700">
                                    +90 212 555 0123
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                        <h4 className="font-bold text-[#1D3557] mb-2">For International Buyers</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            We specialize in working with UK and DE apparel brands. Our team is fluent in English and German, ensuring smooth communication throughout the production process.
                        </p>
                    </div>
                </div>

                {/* Right: Form */}
                <div className="lg:col-span-2">
                    <QuoteForm />
                </div>
            </div>
        </div>
    );
}
