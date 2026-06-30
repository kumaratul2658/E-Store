import { Link, useSearchParams } from "react-router";
import { useCart } from "../store/cart";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import {
    CheckCircle2Icon,
    PackageIcon,
    ArrowRightIcon,
} from "lucide-react";

function CheckoutReturnPage() {
    const clearCart = useCart((s) => s.clear);
    const [params] = useSearchParams();
    const checkoutId = params.get("checkout_id");

    const queryClient = useQueryClient();

    useEffect(() => {
        clearCart();
        queryClient.invalidateQueries({
            queryKey: ["orders"],
        });
    }, [clearCart, queryClient]);

    return (
        <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center">
            <div
                className="
          w-full
          rounded-3xl
          border
          border-slate-800
          bg-slate-900/60
          p-8
          text-center
          shadow-2xl
          backdrop-blur-xl
        "
            >
                {/* Success Icon */}
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/10">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
                        <CheckCircle2Icon
                            className="h-10 w-10 text-emerald-400"
                            aria-hidden
                        />
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-3xl font-bold text-white">
                    Payment Successful
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
                    Thank you for your purchase. Your order will appear in your
                    orders list once payment confirmation is received. You can
                    open the order anytime to access customer support and
                    receive updates.
                </p>

                {/* Checkout ID */}
                {checkoutId && (
                    <div
                        className="
              mx-auto
              mt-6
              inline-flex
              rounded-xl
              border
              border-slate-800
              bg-slate-950/60
              px-4
              py-3
            "
                    >
                        <span className="font-mono text-xs text-slate-400">
                            Checkout ID: {checkoutId}
                        </span>
                    </div>
                )}

                {/* Actions */}
                <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                    <Link
                        to="/orders"
                        className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-indigo-600
              px-6
              py-3
              font-medium
              text-white
              transition
              hover:bg-indigo-500
            "
                    >
                        <PackageIcon className="h-5 w-5" />
                        View Orders
                    </Link>

                    <Link
                        to="/"
                        className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-700
              bg-slate-900/50
              px-6
              py-3
              font-medium
              text-slate-300
              transition
              hover:border-slate-600
              hover:bg-slate-800
            "
                    >
                        Continue Shopping
                        <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default CheckoutReturnPage;