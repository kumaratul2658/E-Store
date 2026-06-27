import { Link } from "react-router";
import {
    TruckIcon,
    HeadphonesIcon,
    ShieldCheckIcon,
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-slate-800 bg-slate-950">
            <div className="mx-auto max-w-7xl px-4 py-12">

                {/* Features */}
                <div className="mb-10 grid gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:grid-cols-3">

                    <div className="flex items-center gap-4">
                        <TruckIcon className="size-8 text-blue-500" />
                        <div>
                            <h3 className="font-semibold text-slate-100">
                                Free Shipping
                            </h3>
                            <p className="text-sm text-slate-400">
                                Orders over $100
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <ShieldCheckIcon className="size-8 text-green-500" />
                        <div>
                            <h3 className="font-semibold text-slate-100">
                                Secure Payment
                            </h3>
                            <p className="text-sm text-slate-400">
                                Safe & encrypted checkout
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <HeadphonesIcon className="size-8 text-orange-400" />
                        <div>
                            <h3 className="font-semibold text-slate-100">
                                24/7 Support
                            </h3>
                            <p className="text-sm text-slate-400">
                                Dedicated support team
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="grid gap-10 md:grid-cols-4">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold text-blue-500">
                            E-Store
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-400">
                            Premium workspace tools and hardware
                            with fast delivery and trusted support.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="mb-4 font-semibold text-slate-100">
                            Shop
                        </h3>

                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/"
                                    className="text-slate-400 hover:text-blue-500"
                                >
                                    Products
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/cart"
                                    className="text-slate-400 hover:text-blue-500"
                                >
                                    Cart
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/orders"
                                    className="text-slate-400 hover:text-blue-500"
                                >
                                    Orders
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="mb-4 font-semibold text-slate-100">
                            Support
                        </h3>

                        <ul className="space-y-2">
                            <li className="text-slate-400">
                                Live Chat
                            </li>

                            <li className="text-slate-400">
                                Help Center
                            </li>

                            <li className="text-slate-400">
                                Video Support
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="mb-4 font-semibold text-slate-100">
                            Company
                        </h3>

                        <p className="text-sm leading-7 text-slate-400">
                            Building premium shopping experiences
                            with secure payments and human support.
                        </p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-10 border-t border-slate-800 pt-6 text-center">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} E-Store Supply.
                        All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}