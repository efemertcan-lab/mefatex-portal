export default function ShowroomPreview() {
    return (
        <div className="w-full bg-[#1D3557] rounded-2xl p-8 mb-8 text-white relative overflow-hidden shadow-lg">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h2 className="text-2xl font-bold font-serif mb-2">
                        3D Mannequin / Fabric Preview
                    </h2>
                    <p className="text-slate-300 max-w-md">
                        This area will later host an interactive 3D garment viewer, allowing
                        you to inspect fabric drape and fit in real-time.
                    </p>
                </div>
                <div className="flex-shrink-0">
                    <span className="inline-block px-4 py-2 border border-white/30 rounded-full text-xs font-bold tracking-widest uppercase bg-white/10 backdrop-blur-sm">
                        Coming Soon
                    </span>
                </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/10 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>
        </div>
    );
}
