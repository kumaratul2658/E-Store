import { Link } from "react-router";
import { PlusIcon } from "lucide-react";
import { formatPrice } from "../utils/format.js";
import { IK_PRESETS, imageKitOptimizedUrl } from "../lib/imagekitUrl.js";
import { useCart } from "../store/cart.js";

export function CatalogProductCard({ product }) {
    const addItem = useCart((s) => s.addItem);

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-2xl">

            {/* Product Image */}
            <Link
                to={`/product/${product.slug}`}
                className="relative overflow-hidden"
            >
                <div className="aspect-[4/3] bg-slate-800">
                    {product.imageUrl && (
                        <img
                            src={imageKitOptimizedUrl(
                                product.imageUrl,
                                IK_PRESETS.catalogCard
                            )}
                            alt={product.name}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                        />
                    )}
                </div>

                {/* Category Badge */}
                <span className="absolute left-4 top-4 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur">
                    {product.category ?? "General"}
                </span>
            </Link>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-5">
                <Link
                    to={`/product/${product.slug}`}
                    className="mb-3 text-lg font-semibold text-slate-100 transition hover:text-indigo-400"
                >
                    {product.name}
                </Link>

                <p className="mb-5 line-clamp-3 text-sm leading-6 text-slate-400">
                    {product.description}
                </p>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-4">
                    <span className="text-xl font-bold text-white">
                        {formatPrice(
                            product.priceCents,
                            product.currency
                        )}
                    </span>

                    <button
                        type="button"
                        onClick={() => addItem(product.id)}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
                    >
                        <PlusIcon className="h-4 w-4" />
                        Add
                    </button>
                </div>
            </div>
        </article>
    );
}