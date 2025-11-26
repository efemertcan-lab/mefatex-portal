export default function ServicesPage() {
    const services = [
        {
            title: "End-to-End Sourcing",
            description: "Comprehensive sourcing solutions from yarn to finished garment. We leverage our extensive network of Turkey-based partners to find the perfect match for your quality and price requirements.",
            icon: "🏭",
        },
        {
            title: "Design & Development",
            description: "Full support during the development phase, including fabric sourcing, fit development, pattern making, lab dips, and prototype sampling to ensure your vision is realized.",
            icon: "✂️",
        },
        {
            title: "Sustainability & Compliance",
            description: "We prioritize ethical production. Our partners hold certifications such as GOTS, GRS, BCI, and OEKO-TEX. We conduct regular social compliance audits to ensure fair labor practices.",
            icon: "🌿",
        },
        {
            title: "On-Time Delivery",
            description: "Rigorous critical path tracking, capacity analysis, and risk reporting. We monitor every stage of production to ensure your orders are delivered on time, every time.",
            icon: "⏱️",
        },
    ];

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <div className="mb-12 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-[#1D3557] mb-4 font-serif">
                    Our Services
                </h1>
                <p className="text-slate-500 max-w-2xl mx-auto">
                    Mefatex offers a full suite of textile sourcing services designed to streamline your supply chain and deliver premium quality products.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                    >
                        <div className="text-4xl mb-6">{service.icon}</div>
                        <h3 className="text-xl font-bold text-[#1D3557] mb-3 font-serif">
                            {service.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-16 bg-[#1D3557] rounded-2xl p-10 text-center text-white">
                <h2 className="text-2xl font-bold font-serif mb-4">Ready to start your next collection?</h2>
                <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                    Contact us today to discuss how we can support your brand&apos;s growth with our premium sourcing solutions.
                </p>
                <a
                    href="/contact"
                    className="inline-block bg-white text-[#1D3557] font-bold py-3 px-8 rounded-full hover:bg-slate-100 transition-colors"
                >
                    Get in Touch
                </a>
            </div>
        </div>
    );
}
