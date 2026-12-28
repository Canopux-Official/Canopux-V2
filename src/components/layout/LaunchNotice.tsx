"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const KEY = "vidyorbit-notice-closed";

export function LaunchNotice() {
    const pathname = usePathname();
    const [show, setShow] = useState(false);

    useEffect(() => {
        try {
            if (sessionStorage.getItem(KEY)) return;
        } catch { }
        const timer = window.setTimeout(() => setShow(true), 1200);
        return () => window.clearTimeout(timer);
    }, []);

    const close = () => {
        setShow(false);
        try {
            sessionStorage.setItem(KEY, "1");
        } catch { }
    };

    if (!show || pathname === "/products/vidyorbit") return null;

    return (
        <aside
            aria-label="Product launch"
            className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex animate-fade-rise items-stretch border border-white/20 bg-black/90 backdrop-blur-md sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[24rem]"
        >
            <Link href="/products/vidyorbit" onClick={close} className="flex-1 px-4 py-3 hover:bg-white/5">
                <span className="eyebrow block">New launch</span>
                <span className="mt-1 block font-display text-base font-semibold">
                    Introducing Vidyorbit →
                </span>
            </Link>
            <button
                type="button"
                onClick={close}
                aria-label="Close launch notice"
                className="w-12 border-l border-white/20 text-xl text-canopux-silver hover:text-white"
            >
                ×
            </button>
        </aside>
    );
}