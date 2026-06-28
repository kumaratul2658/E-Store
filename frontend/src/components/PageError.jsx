import { Link } from "react-router";
import { AlertTriangleIcon } from "lucide-react";

export function PageError({ message, action }) {
    return (
        <div
            className="flex flex-col items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/60 p-10 text-center shadow-xl backdrop-blur-xl"
            role="alert"
        >
            {/* Error Icon */}
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                <AlertTriangleIcon className="h-8 w-8 text-red-400" />
            </div>

            {/* Heading */}
            <h2 className="mb-2 text-2xl font-bold text-white">
                Something went wrong
            </h2>

            {/* Error Message */}
            <p className="max-w-md text-slate-400">
                {message}
            </p>

            {/* Action Button */}
            {action && (
                <Link
                    to={action.to}
                    className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-500"
                >
                    {action.label}
                </Link>
            )}
        </div>
    );
}