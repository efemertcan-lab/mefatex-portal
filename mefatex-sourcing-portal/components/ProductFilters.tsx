"use client";

import { useRouter, useSearchParams } from "next/navigation";


export default function ProductFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleFilterChange = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value && value !== "All") {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`/collection?${params.toString()}`);
    };

    return (
        <div className="flex flex-wrap gap-3 mb-8 p-4 bg-white rounded-xl shadow-sm border border-slate-100 items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">
                Filters:
            </span>

            <select
                className="text-sm border-slate-200 rounded-lg py-2 px-3 text-slate-600 focus:ring-[#1D3557] focus:border-[#1D3557] bg-slate-50"
                onChange={(e) => handleFilterChange("category", e.target.value)}
                defaultValue={searchParams.get("category") || ""}
            >
                <option value="All">All Categories</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
            </select>

            <select
                className="text-sm border-slate-200 rounded-lg py-2 px-3 text-slate-600 focus:ring-[#1D3557] focus:border-[#1D3557] bg-slate-50"
                onChange={(e) => handleFilterChange("garmentType", e.target.value)}
                defaultValue={searchParams.get("garmentType") || ""}
            >
                <option value="All">All Types</option>
                <option value="Tee">Tee</option>
                <option value="Sweatshirt">Sweatshirt</option>
                <option value="Hoodie">Hoodie</option>
                <option value="Knitwear">Knitwear</option>
                <option value="Jogger">Jogger</option>
            </select>

            <select
                className="text-sm border-slate-200 rounded-lg py-2 px-3 text-slate-600 focus:ring-[#1D3557] focus:border-[#1D3557] bg-slate-50"
                onChange={(e) => handleFilterChange("fit", e.target.value)}
                defaultValue={searchParams.get("fit") || ""}
            >
                <option value="All">All Fits</option>
                <option value="Regular">Regular</option>
                <option value="Relaxed">Relaxed</option>
                <option value="Oversize">Oversize</option>
                <option value="Slim">Slim</option>
            </select>

            <select
                className="text-sm border-slate-200 rounded-lg py-2 px-3 text-slate-600 focus:ring-[#1D3557] focus:border-[#1D3557] bg-slate-50"
                onChange={(e) => handleFilterChange("season", e.target.value)}
                defaultValue={searchParams.get("season") || ""}
            >
                <option value="All">All Seasons</option>
                <option value="AW24">AW24</option>
                <option value="SS25">SS25</option>
            </select>
        </div>
    );
}
