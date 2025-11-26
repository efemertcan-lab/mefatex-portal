import { Product } from "@/lib/products";
import Link from "next/link";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/collection/${product.id}`} className="group block h-full">
            <article className="h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 border border-slate-100 flex flex-col">
                {/* Header */}
                <div className="px-4 py-3 border-b border-slate-50 bg-slate-50/50 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block mb-1">
                        Style No
                    </span>
                    <h3 className="text-sm font-bold text-[#1D3557] tracking-wide">
                        {product.styleNo}
                    </h3>
                </div>

                {/* Image Placeholder */}
                <div className="relative aspect-[3/4] bg-slate-100 flex items-center justify-center overflow-hidden">
                    {product.images.length > 0 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="text-center p-4">
                            <span className="text-slate-300 text-xs font-medium uppercase tracking-wider border border-slate-300 border-dashed px-3 py-2 rounded">
                                Product Image
                            </span>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 flex flex-col items-center gap-2 mt-auto">
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                            Color
                        </span>
                        <div className="flex items-center gap-2">
                            <span
                                className="w-4 h-4 rounded-full border border-slate-200 shadow-sm"
                                style={{ backgroundColor: product.colorHex }}
                            />
                            <span className="text-xs font-medium text-slate-700">
                                {product.colorName}
                            </span>
                        </div>
                    </div>
                    <div className="w-full h-px bg-slate-100 my-1" />
                    <p className="text-[10px] text-slate-400 text-center leading-tight">
                        {product.fabric.split(",")[0]} · {product.fit} Fit
                    </p>
                </div>
            </article>
        </Link>
    );
}
