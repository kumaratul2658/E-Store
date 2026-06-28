import {
    HeadphonesIcon,
    LogInIcon,
    MinusIcon,
    PlusIcon,
    ShoppingCartIcon,
    Trash2Icon,
} from "lucide-react";
import useCartPage from "../hooks/useCartPage";
import EmptyCart from "../components/EmptyCart";
import { CartSkeleton } from "../components/LoadingSkeletons";
import { PageError } from "../components/PageError";
import { IK_PRESETS, imageKitOptimizedUrl } from "../lib/imagekitUrl";
import { Link } from "react-router";
import { formatPrice } from "../utils/format";
import { Show, SignInButton } from "@clerk/react";

function CartPage() {
    const {
        checkout,
        checkoutLoading,
        items,
        lines,
        productsError,
        productsLoading,
        removeItem,
        setQty,
        subtotal,
    } = useCartPage();

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">

            {/* ambient glow (matches Layout) */}
            <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 py-10">

                {/* Header */}
                <div className="mb-10 flex items-center gap-5">
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur">
                        <ShoppingCartIcon className="size-8 text-indigo-400" />
                    </div>

                    <div>
                        <h1 className="text-4xl font-bold tracking-tight">
                            Shopping Cart
                        </h1>
                        <p className="text-sm text-slate-400">
                            Review your selected items before checkout
                        </p>
                    </div>
                </div>

                {/* States */}
                {items.length === 0 ? (
                    <EmptyCart />

                ) : productsLoading ? (
                    <CartSkeleton lines={items.length} />

                ) : productsError ? (
                    <PageError message="Could not load product details. Try again shortly." />

                ) : (
                    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

                        {/* Items */}
                        <div className="space-y-6">

                            {lines.map(({ line, product: p }) => (
                                <div
                                    key={line.productId}
                                    className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl backdrop-blur transition hover:border-slate-700 hover:bg-slate-900/80"
                                >
                                    <div className="flex flex-col gap-6 md:flex-row">

                                        {/* Image */}
                                        <div className="shrink-0">
                                            {p?.imageUrl ? (
                                                <img
                                                    src={imageKitOptimizedUrl(
                                                        p.imageUrl,
                                                        IK_PRESETS.cartThumb
                                                    )}
                                                    alt={p.name}
                                                    className="h-32 w-32 rounded-2xl border border-slate-800 object-cover"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="h-32 w-32 rounded-2xl border border-slate-800 bg-slate-950/40" />
                                            )}
                                        </div>

                                        {/* Info */}
                                        <div className="flex flex-1 flex-col justify-between">

                                            <div>
                                                {p ? (
                                                    <Link
                                                        to={`/product/${p.slug}`}
                                                        className="text-xl font-semibold hover:text-indigo-400"
                                                    >
                                                        {p.name}
                                                    </Link>
                                                ) : (
                                                    <div className="font-semibold text-slate-400">
                                                        Unknown Product
                                                    </div>
                                                )}

                                                {p && (
                                                    <p className="mt-2 text-sm text-slate-400">
                                                        {formatPrice(
                                                            p.priceCents,
                                                            p.currency
                                                        )}{" "}
                                                        each
                                                    </p>
                                                )}
                                            </div>

                                            {/* Controls */}
                                            <div className="mt-5 flex flex-wrap items-center gap-3">

                                                <div className="join border border-slate-800 rounded-xl overflow-hidden">
                                                    <button
                                                        className="btn btn-ghost join-item"
                                                        onClick={() =>
                                                            setQty(
                                                                line.productId,
                                                                line.quantity - 1
                                                            )
                                                        }
                                                    >
                                                        <MinusIcon className="size-4" />
                                                    </button>

                                                    <div className="flex min-w-14 items-center justify-center bg-slate-950/40 px-4 font-semibold">
                                                        {line.quantity}
                                                    </div>

                                                    <button
                                                        className="btn btn-ghost join-item"
                                                        onClick={() =>
                                                            setQty(
                                                                line.productId,
                                                                Math.min(99, line.quantity + 1)
                                                            )
                                                        }
                                                        disabled={line.quantity >= 99}
                                                    >
                                                        <PlusIcon className="size-4" />
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() =>
                                                        removeItem(line.productId)
                                                    }
                                                    className="btn btn-outline btn-error btn-sm border-slate-800 text-slate-300 hover:bg-red-500/10"
                                                >
                                                    <Trash2Icon className="size-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Price */}
                                        <div className="flex items-center">
                                            <div className="text-right">
                                                <div className="text-xs text-slate-500">
                                                    Total
                                                </div>

                                                <div className="text-2xl font-bold text-indigo-400">
                                                    {p
                                                        ? formatPrice(
                                                            p.priceCents * line.quantity,
                                                            p.currency
                                                        )
                                                        : "-"}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <aside className="sticky top-24 h-fit rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-2xl backdrop-blur">

                            <h2 className="mb-6 text-2xl font-bold">
                                Order Summary
                            </h2>

                            <div className="flex justify-between border-b border-slate-800 pb-4">
                                <span className="text-slate-400">Subtotal</span>

                                <span className="text-xl font-bold text-indigo-400">
                                    {formatPrice(
                                        subtotal,
                                        lines[0]?.product?.currency ?? "inr"
                                    )}
                                </span>
                            </div>

                            {/* Checkout */}
                            <Show when="signed-in">
                                <button
                                    onClick={checkout}
                                    disabled={checkoutLoading}
                                    className="btn btn-primary mt-8 w-full"
                                >
                                    {checkoutLoading ? "Processing..." : "Checkout Securely"}
                                </button>
                            </Show>

                            <Show when="signed-out">
                                <SignInButton mode="modal">
                                    <button className="btn btn-outline mt-8 w-full border-slate-700 text-slate-200 hover:bg-slate-800">
                                        <LogInIcon className="size-4" />
                                        Sign in to checkout
                                    </button>
                                </SignInButton>
                            </Show>

                            {/* support box */}
                            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
                                <div className="flex gap-3">
                                    <HeadphonesIcon className="size-5 text-indigo-400" />
                                    <p className="text-sm text-slate-400">
                                        Post-purchase support is available from your order page.
                                    </p>
                                </div>
                            </div>
                        </aside>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CartPage;