import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import ShowroomPreview from "@/components/ShowroomPreview";
import { products } from "@/lib/products";

export default function CollectionPage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    // Filter Logic
    const filteredProducts = products.filter((product) => {
        const category = searchParams.category as string;
        const garmentType = searchParams.garmentType as string;
        const fit = searchParams.fit as string;
        const season = searchParams.season as string;

        if (category && category !== "All" && product.category !== category) return false;
        if (garmentType && garmentType !== "All" && product.garmentType !== garmentType) return false;
        if (fit && fit !== "All" && product.fit !== fit) return false;
        if (season && season !== "All" && product.season !== season) return false;

        return true;
    });

    return (
        <div className="animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-[#1D3557] mb-2 font-serif">
                    Collection
                </h1>
                <p className="text-slate-500 max-w-2xl">
                    Browse key styles available through Mefatex partners in Turkey.
                    Curated for premium quality and sustainable production.
                </p>
            </div>

            <ShowroomPreview />

            <ProductFilters />

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 border-dashed">
                    <p className="text-slate-400 text-lg">No products found matching your filters.</p>
                    <a href="/collection" className="text-[#1D3557] font-semibold mt-2 inline-block hover:underline">
                        Clear all filters
                    </a>
                </div>
            )}
        </div>
    );
}
