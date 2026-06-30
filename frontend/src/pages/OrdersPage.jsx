import { ChevronRightIcon, PackageIcon } from "lucide-react";
import { Link } from "react-router";

import { OrdersListSkeleton } from "../components/LoadingSkeletons";
import { PageError } from "../components/PageError";
import { OrderPreview } from "../components/OrderPreview";
import useOrdersPage from "../hooks/useOrdersPage";
import { formatOrderWhen, formatPrice } from "../utils/format";

function OrdersPage() {
    const { isLoading, error, orders, staff } = useOrdersPage();

    if (isLoading) {
        return (
            <div>
                <div className="mb-3 h-10 w-64 animate-pulse rounded-xl bg-slate-800" />
                <div className="mb-8 h-4 w-96 animate-pulse rounded bg-slate-800" />
                <OrdersListSkeleton />
            </div>
        );
    }

    if (error) {
        return (
            <PageError
                message="Could not load orders."
                action={{
                    to: "/",
                    label: "Back to shop",
                }}
            />
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="flex items-center gap-3 text-3xl font-bold text-white">
                    <div className="rounded-2xl bg-indigo-500/15 p-3">
                        <PackageIcon className="h-7 w-7 text-indigo-400" />
                    </div>

                    {staff ? "Orders" : "Your Orders"}
                </h1>

                <p className="mt-3 text-sm text-slate-400">
                    {staff
                        ? "Manage and monitor all customer orders."
                        : "View your purchases and access support chats."}
                </p>
            </div>

            {/* Empty State */}
            {orders.length === 0 ? (
                <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-12 text-center backdrop-blur-xl">
                    <PackageIcon className="mx-auto mb-4 h-14 w-14 text-slate-600" />

                    <h2 className="mb-2 text-xl font-semibold text-white">
                        No orders yet
                    </h2>

                    <p className="mb-6 text-slate-400">
                        Your purchases will appear here.
                    </p>

                    <Link
                        to="/"
                        className="inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-500"
                    >
                        Browse Shop
                    </Link>
                </div>
            ) : (
                <div className="space-y-5">
                    {orders.map((o) => {
                        const previewItems = o.previewItems ?? [];

                        const totalUnits = previewItems.reduce(
                            (sum, item) => sum + item.quantity,
                            0
                        );

                        const lineCount = previewItems.length;

                        const summary =
                            lineCount === 0
                                ? "No products"
                                : lineCount === 1
                                    ? `${totalUnits} ${totalUnits === 1 ? "item" : "items"
                                    }`
                                    : `${lineCount} products • ${totalUnits} items`;

                        return (
                            <Link
                                key={o.id}
                                to={`/orders/${o.id}`}
                                className="
                  group
                  block
                  rounded-3xl
                  border
                  border-slate-800
                  bg-slate-900/60
                  p-5
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-indigo-500/40
                  hover:bg-slate-900/80
                  hover:shadow-2xl
                  hover:shadow-indigo-500/10
                "
                            >
                                <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                                    {/* Preview */}
                                    <div className="shrink-0">
                                        <OrderPreview items={previewItems} />
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="rounded-lg bg-slate-800 px-3 py-1 font-mono text-xs text-slate-300">
                                                #{o.id.slice(0, 8)}
                                            </span>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${o.status === "paid"
                                                        ? "bg-emerald-500/20 text-emerald-400"
                                                        : o.status === "pending"
                                                            ? "bg-amber-500/20 text-amber-400"
                                                            : "bg-red-500/20 text-red-400"
                                                    }`}
                                            >
                                                {o.status}
                                            </span>
                                        </div>

                                        <p className="mt-3 text-sm text-slate-400">
                                            {formatOrderWhen(o.createdAt)}
                                        </p>

                                        <p className="mt-2 text-sm text-slate-300">
                                            {summary}
                                        </p>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-center gap-4 lg:text-right">
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-slate-500">
                                                Total
                                            </p>

                                            <p className="mt-1 text-2xl font-bold text-white">
                                                {formatPrice(o.totalCents, "usd")}
                                            </p>
                                        </div>

                                        <ChevronRightIcon
                                            className="
                        h-5
                        w-5
                        text-slate-500
                        transition-all
                        group-hover:translate-x-1
                        group-hover:text-indigo-400
                      "
                                        />
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default OrdersPage;