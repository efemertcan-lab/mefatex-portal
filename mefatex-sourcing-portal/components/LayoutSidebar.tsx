"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { name: "Koleksiyon", href: "/collection" },
    { name: "Hizmetler", href: "/services" },
    { name: "İletişim", href: "/contact" },
];

export default function LayoutSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-full md:w-64 flex-shrink-0 md:h-[calc(100vh-80px)] md:sticky md:top-20 p-4 md:p-6 border-b md:border-b-0 md:border-r border-slate-200 bg-white md:bg-transparent z-10">
            <nav>
                <ul className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <li key={item.name} className="flex-shrink-0">
                                <Link
                                    href={item.href}
                                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                            ? "bg-white text-[#1D3557] shadow-sm border border-slate-100"
                                            : "text-slate-500 hover:text-[#1D3557] hover:bg-white/50"
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
}
