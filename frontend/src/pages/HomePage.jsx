import { CatalogProductCard } from "../components/CatalogProductCard";
import { HomeHero } from "../components/HomeHero";
import { PageError } from "../components/PageError";
import { TrustStrip } from "../components/TrustStrip";
import { useHomeCatalog } from "../hooks/useHomeCatalog";

function HomePage() {
    const {
        products,
        categories,
        categoryChipsLoading,
        categoryFilter,
        error,
        loadingCategories,
        loadingList,
        setCategory,
    } = useHomeCatalog();

    return (
        <div className="space-y-16">
            <HomeHero
                categories={categories}
                loadingCategories={loadingCategories}
            />

            <TrustStrip />

            {/* Catalog */}
            <section id="catalog" className="scroll-mt-24">
                <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                    {/* Heading */}
                    <div>
                        <h2 className="text-3xl font-bold uppercase tracking-wide text-slate-100">
                            Catalog
                        </h2>
                        <p className="mt-2 text-sm text-slate-400">
                            Explore our premium collection
                        </p>
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() => setCategory("")}
                            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${!categoryFilter
                                    ? "bg-indigo-600 text-white shadow-lg"
                                    : "border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-indigo-500 hover:text-white"
                                }`}
                        >
                            All
                        </button>

                        {categoryChipsLoading
                            ? [1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="h-10 w-24 animate-pulse rounded-xl bg-slate-800"
                                />
                            ))
                            : categories.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setCategory(c)}
                                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${categoryFilter === c
                                            ? "bg-indigo-600 text-white shadow-lg"
                                            : "border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-indigo-500 hover:text-white"
                                        }`}
                                >
                                    {c}
                                </button>
                            ))}
                    </div>
                </div>

                {/* Loading */}
                {loadingList ? (
                    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <li key={i}>
                                <div className="h-96 animate-pulse rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl" />
                            </li>
                        ))}
                    </ul>
                ) : error ? (
                    <PageError message="We couldn't load products. Please try again in a moment." />
                ) : products.length === 0 ? (
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 py-16 text-center text-slate-400 backdrop-blur-xl">
                        No products in this category yet.
                    </div>
                ) : (
                    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {products.map((p) => (
                            <li key={p.id}>
                                <CatalogProductCard product={p} />
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}

export default HomePage;