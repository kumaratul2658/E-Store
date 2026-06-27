import { Link } from "react-router";
import {
    TruckIcon,
    HeadphonesIcon,
    ShieldCheckIcon,
    ShoppingBagIcon,
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-slate-800/60 bg-slate-950/95 backdrop-blur-xl">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {/* Features */}
                <div className="mb-12 grid gap-5 md:grid-cols-3">
                    <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:border-blue-500/40 hover:bg-slate-900">
                        <div className="rounded-xl bg-blue-500/10 p-3">
                            <TruckIcon className="size-7 text-blue-500" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-100">
                                Free Shipping
                            </h3>

                            <p className="text-sm text-slate-400">
                                Free delivery on orders above ₹499
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:border-emerald-500/40 hover:bg-slate-900">
                        <div className="rounded-xl bg-emerald-500/10 p-3">
                            <ShieldCheckIcon className="size-7 text-emerald-500" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-100">
                                Secure Payment
                            </h3>

                            <p className="text-sm text-slate-400">
                                UPI, Cards & Net Banking
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:border-orange-500/40 hover:bg-slate-900">
                        <div className="rounded-xl bg-orange-500/10 p-3">
                            <HeadphonesIcon className="size-7 text-orange-400" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-100">
                                24×7 Support
                            </h3>

                            <p className="text-sm text-slate-400">
                                Dedicated customer service
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="grid gap-10 border-t border-slate-800 py-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div>
                        <div className="mb-4 flex items-center gap-3">
                            <div className="rounded-xl bg-blue-500/10 p-2">
                                <ShoppingBagIcon className="size-6 text-blue-500" />
                            </div>

                            <h2 className="text-2xl font-bold text-white">
                                E-Store
                            </h2>
                        </div>

                        <p className="leading-7 text-slate-400">
                            Premium shopping experience with
                            fast delivery, secure payment
                            and trusted customer support.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="mb-5 text-lg font-semibold text-white">
                            Shop
                        </h3>

                        <ul className="space-y-3">
                            <li>
                                <Link
                                    to="/"
                                    className="text-slate-400 transition hover:text-blue-500"
                                >
                                    Products
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/cart"
                                    className="text-slate-400 transition hover:text-blue-500"
                                >
                                    Cart
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/orders"
                                    className="text-slate-400 transition hover:text-blue-500"
                                >
                                    Orders
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="mb-5 text-lg font-semibold text-white">
                            Support
                        </h3>

                        <ul className="space-y-3">
                            <li className="text-slate-400 hover:text-blue-500 transition cursor-pointer">
                                Live Chat
                            </li>

                            <li className="text-slate-400 hover:text-blue-500 transition cursor-pointer">
                                Help Center
                            </li>

                            <li className="text-slate-400 hover:text-blue-500 transition cursor-pointer">
                                Video Support
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="mb-5 text-lg font-semibold text-white">
                            Company
                        </h3>

                        <p className="leading-7 text-slate-400">
                            Building premium shopping
                            experiences with secure
                            transactions and human support.
                        </p>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-slate-800 pt-6">
                    <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
                        <p>
                            © {new Date().getFullYear()} E-Store.
                            All rights reserved.
                        </p>

                        <p>
                            Prices shown in INR (₹)
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}