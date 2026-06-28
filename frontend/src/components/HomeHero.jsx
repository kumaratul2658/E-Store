import { Link } from "react-router";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";

export function HomeHero({ categories, loadingCategories }) {
    return (
        <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 shadow-xl backdrop-blur-xl">
            {/* Background Glow */}
            <div
                className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl"
                aria-hidden
            />
            <div
                className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl"
                aria-hidden
            />

            <div className="relative grid gap-10 p-8 md:grid-cols-2 md:items-center md:p-12 lg:p-16">
                {/* Left Content */}
                <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm text-slate-300">
                        <SparklesIcon className="h-4 w-4 text-indigo-400" />
                        Premium Tech Collection
                    </div>

                    <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                        Hardware &
                        <span className="block text-indigo-400">
                            Workspace Essentials
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                        Discover premium audio devices, smart wearables,
                        productivity accessories, and travel gear curated for
                        professionals and creators.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="#catalog"
                            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-500"
                        >
                            Shop Now
                            <ArrowRightIcon className="h-5 w-5" />
                        </a>

                        <Link
                            to="/cart"
                            className="rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-3 font-medium text-slate-200 transition hover:bg-slate-700"
                        >
                            View Cart
                        </Link>
                    </div>
                </div>

                {/* Right Stats */}
                <div className="space-y-5">
                    <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6 backdrop-blur">
                        <p className="text-sm uppercase tracking-wider text-slate-400">
                            Categories
                        </p>

                        <div className="mt-2 text-4xl font-bold text-white">
                            {loadingCategories ? (
                                <div className="h-10 w-20 animate-pulse rounded bg-slate-700" />
                            ) : (
                                categories.length
                            )}
                        </div>

                        <p className="mt-2 text-sm text-slate-500">
                            Curated product collections
                        </p>
                    </div>

                    <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-5">
                        <div className="flex items-center gap-3 text-slate-200">
                            <SparklesIcon className="h-5 w-5 text-indigo-400" />
                            <span>
                                Secure checkout • Fast delivery • Priority support
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-5">
                            <h3 className="text-2xl font-bold text-white">
                                24/7
                            </h3>
                            <p className="text-sm text-slate-400">
                                Customer Support
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-5">
                            <h3 className="text-2xl font-bold text-white">
                                100%
                            </h3>
                            <p className="text-sm text-slate-400">
                                Secure Payment
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}