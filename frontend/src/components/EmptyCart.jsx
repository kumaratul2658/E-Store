import {
    ArrowRightIcon,
    PackageIcon,
    ShoppingCartIcon,
} from "lucide-react";
import { Link } from "react-router";

export default function EmptyCart() {
    return (
        <section className="flex min-h-[70vh] items-center justify-center">

            {/* Glass container (matches Layout card style) */}
            <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-2xl backdrop-blur-xl md:p-12">

                {/* Ambient glow (aligned with layout palette) */}
                <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

                <div className="relative">

                    {/* Icon orb */}
                    <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-slate-700 bg-slate-950/40 shadow-inner">
                        <ShoppingCartIcon className="h-12 w-12 text-indigo-400" />
                    </div>

                    {/* Heading */}
                    <div className="mt-8 text-center">
                        <h1 className="text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
                            Your cart is empty
                        </h1>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
                            Your cart is drifting in silence. Fill it with tools,
                            gear, and essentials that actually earn their place.
                        </p>
                    </div>

                    {/* Stats strip (glass cards) */}
                    <div className="mt-10 grid gap-4 sm:grid-cols-3">

                        <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-5 text-center backdrop-blur">
                            <div className="text-2xl font-bold text-indigo-400">
                                100+
                            </div>
                            <div className="mt-1 text-xs text-slate-400">
                                Premium Products
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-5 text-center backdrop-blur">
                            <div className="text-2xl font-bold text-orange-400">
                                24/7
                            </div>
                            <div className="mt-1 text-xs text-slate-400">
                                Support Orbit
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-5 text-center backdrop-blur">
                            <div className="text-2xl font-bold text-emerald-400">
                                Fast
                            </div>
                            <div className="mt-1 text-xs text-slate-400">
                                Secure Checkout
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">

                        <Link
                            to="/#catalog"
                            className="btn btn-primary btn-lg gap-2 rounded-xl shadow-lg"
                        >
                            Explore Catalog
                            <ArrowRightIcon className="size-5" />
                        </Link>

                        <Link
                            to="/orders"
                            className="btn btn-outline btn-lg gap-2 rounded-xl border-slate-700 text-slate-200 hover:bg-slate-800"
                        >
                            <PackageIcon className="size-5" />
                            View Orders
                        </Link>
                    </div>

                    {/* Footer micro-message */}
                    <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-950/40 p-4 text-center backdrop-blur">
                        <p className="text-xs text-slate-400">
                            Fast delivery • Encrypted checkout • 24/7 support
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}