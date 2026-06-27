import { Show, SignInButton, useAuth, UserButton } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import {
    LogInIcon,
    PackageIcon,
    SettingsIcon,
    ShoppingBagIcon,
    ShoppingCartIcon,
    StoreIcon,
} from "lucide-react";

import { apiFetch } from "../lib/api";
import { useCart } from "../store/cart";

const Navbar = () => {
    const { getToken, isSignedIn } = useAuth();

    const { data: meData } = useQuery({
        queryKey: ["me"],
        queryFn: () => apiFetch("/api/me", { getToken }),
        enabled: isSignedIn,
    });

    const role = meData?.user?.role;

    const cartCount = useCart((s) =>
        s.items.reduce((total, item) => total + item.quantity, 0)
    );

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-3 transition hover:opacity-90"
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 ring-1 ring-blue-500/20">
                        <StoreIcon className="size-6 text-blue-500" />
                    </div>

                    <div className="hidden sm:block">
                        <h1 className="text-lg font-bold text-white">
                            E-Store
                        </h1>

                        <p className="text-xs text-slate-400">
                            Premium Shopping
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-2">

                    <Link
                        to="/"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                    >
                        <ShoppingBagIcon className="size-5" />
                        <span className="hidden md:block">Shop</span>
                    </Link>

                    <Show when="signed-in">
                        <Link
                            to="/orders"
                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        >
                            <PackageIcon className="size-5" />
                            <span className="hidden md:block">Orders</span>
                        </Link>

                        {role === "admin" && (
                            <Link
                                to="/admin"
                                className="flex items-center gap-2 rounded-xl px-3 py-2 text-blue-400 transition hover:bg-slate-800"
                            >
                                <SettingsIcon className="size-5" />
                                <span className="hidden md:block">Admin</span>
                            </Link>
                        )}
                    </Show>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        className="relative flex items-center gap-2 rounded-xl px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                    >
                        {cartCount > 0 && (
                            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-500 px-1 text-xs font-bold text-white">
                                {cartCount > 99 ? "99+" : cartCount}
                            </span>
                        )}

                        <ShoppingCartIcon className="size-5" />
                        <span className="hidden md:block">Cart</span>
                    </Link>

                    {/* Auth */}
                    <Show when="signed-out">
                        <SignInButton mode="modal">
                            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-500">
                                <LogInIcon className="size-4" />
                                Sign In
                            </button>
                        </SignInButton>
                    </Show>

                    <Show when="signed-in">
                        <div className="ml-2 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2">
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox:
                                            "h-10 w-10 ring-2 ring-slate-700",
                                    },
                                }}
                            />

                            {(role === "admin" || role === "support") && (
                                <span className="hidden rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium capitalize text-blue-400 md:block">
                                    {role}
                                </span>
                            )}
                        </div>
                    </Show>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;