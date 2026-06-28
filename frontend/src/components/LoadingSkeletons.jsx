/** shared loading placeholders — upgraded to match slate glass layout */

function baseSkeleton(extra = "") {
    return `skeleton bg-slate-800/40 border border-slate-800 ${extra}`;
}

/* ----------------------------- PRODUCT PAGE ----------------------------- */

export function ProductPageSkeleton() {
    return (
        <div className="grid gap-10 md:grid-cols-2">

            <div className={baseSkeleton("aspect-square w-full rounded-3xl")} />

            <div className="space-y-4">
                <div className={baseSkeleton("h-8 w-3/4 rounded-xl")} />
                <div className={baseSkeleton("h-12 w-1/2 rounded-xl")} />
                <div className={baseSkeleton("h-40 w-full rounded-2xl")} />
            </div>
        </div>
    );
}

/* ----------------------------- CART ----------------------------- */

export function CartSkeleton({ lines = 3 }) {
    const n = Math.min(Math.max(lines, 1), 8);

    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

            <ul className="space-y-4">
                {Array.from({ length: n }).map((_, i) => (
                    <li
                        key={i}
                        className="flex gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur"
                    >
                        <div className={baseSkeleton("h-24 w-24 rounded-2xl")} />

                        <div className="flex-1 space-y-3">
                            <div className={baseSkeleton("h-6 w-48 rounded-lg")} />
                            <div className={baseSkeleton("h-4 w-28 rounded-lg")} />

                            <div className="flex gap-3">
                                <div className={baseSkeleton("h-8 w-28 rounded-lg")} />
                                <div className={baseSkeleton("h-6 w-16 rounded-lg")} />
                            </div>
                        </div>

                        <div className={baseSkeleton("h-6 w-20 self-center rounded-lg")} />
                    </li>
                ))}
            </ul>

            <aside className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">
                <div className="flex justify-between">
                    <div className={baseSkeleton("h-4 w-20 rounded-lg")} />
                    <div className={baseSkeleton("h-4 w-24 rounded-lg")} />
                </div>

                <div className={baseSkeleton("mt-6 h-12 w-full rounded-xl")} />
                <div className={baseSkeleton("mt-4 h-10 w-full rounded-xl")} />
            </aside>
        </div>
    );
}

/* ----------------------------- ORDERS LIST ----------------------------- */

export function OrdersListSkeleton() {
    return (
        <div className="space-y-4">

            {[1, 2, 3, 4].map((i) => (
                <div
                    key={i}
                    className="flex items-center gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur"
                >
                    <div className={baseSkeleton("h-16 w-16 rounded-2xl")} />

                    <div className="flex-1 space-y-3">
                        <div className={baseSkeleton("h-5 w-40 rounded-lg")} />
                        <div className={baseSkeleton("h-4 w-56 rounded-lg")} />

                        <div className="flex gap-2">
                            <div className={baseSkeleton("h-6 w-20 rounded-full")} />
                            <div className={baseSkeleton("h-4 w-24 rounded-lg")} />
                        </div>
                    </div>

                    <div className={baseSkeleton("h-8 w-24 rounded-lg")} />
                </div>
            ))}
        </div>
    );
}

/* ----------------------------- ADMIN TABLE ----------------------------- */

export function AdminProductsTableSkeleton() {
    return (
        <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur">

            <table className="table">
                <thead>
                    <tr>
                        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                            <th key={i}>
                                <div className={baseSkeleton("h-4 w-16 rounded-lg")} />
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {[1, 2, 3, 4, 5].map((row) => (
                        <tr key={row}>
                            <td>
                                <div className={baseSkeleton("mx-auto h-14 w-14 rounded-xl")} />
                            </td>

                            {[2, 3, 4, 5, 6, 7].map((col) => (
                                <td key={col}>
                                    <div className={baseSkeleton("h-5 w-full max-w-32 rounded-lg")} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/* ----------------------------- ORDER DETAIL ----------------------------- */

export function OrderDetailSkeleton() {
    return (
        <div className="space-y-8">

            <div className={baseSkeleton("h-9 w-40 rounded-lg")} />

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur space-y-6">

                <div className="flex justify-between">
                    <div className="space-y-3">
                        <div className={baseSkeleton("h-4 w-28 rounded-lg")} />
                        <div className={baseSkeleton("h-8 w-48 rounded-lg")} />
                        <div className={baseSkeleton("h-4 w-64 rounded-lg")} />
                    </div>

                    <div className="space-y-3 text-right">
                        <div className={baseSkeleton("h-8 w-20 rounded-lg ml-auto")} />
                        <div className={baseSkeleton("h-10 w-32 rounded-lg ml-auto")} />
                    </div>
                </div>

                <div className={baseSkeleton("h-4 w-full rounded-lg")} />
                <div className={baseSkeleton("h-4 w-3/4 rounded-lg")} />
            </div>

            <div className={baseSkeleton("h-10 w-full max-w-md rounded-xl")} />
            <div className={baseSkeleton("h-64 w-full rounded-3xl")} />
        </div>
    );
}

/* ----------------------------- VIDEO ----------------------------- */

export function OrderVideoSkeleton() {
    return (
        <div className="space-y-4">
            <div className={baseSkeleton("h-10 w-40 rounded-lg")} />
            <div className={baseSkeleton("min-h-[50vh] w-full rounded-3xl")} />
        </div>
    );
}

/* ----------------------------- CHAT PANEL ----------------------------- */

export function OrderChatPanelSkeleton() {
    return (
        <div className="space-y-4">

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur">
                <div className="flex gap-4">
                    <div className={baseSkeleton("h-12 w-12 rounded-xl")} />
                    <div className="flex-1 space-y-2">
                        <div className={baseSkeleton("h-6 w-48 rounded-lg")} />
                        <div className={baseSkeleton("h-4 w-full max-w-lg rounded-lg")} />
                        <div className={baseSkeleton("h-4 w-2/3 max-w-md rounded-lg")} />
                    </div>
                </div>
            </div>

            <div className="flex h-140 flex-col rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur">

                <div className="border-b border-slate-800 p-4">
                    <div className={baseSkeleton("h-8 w-56 rounded-lg")} />
                </div>

                <div className="flex flex-1 flex-col gap-3 p-4">
                    <div className={baseSkeleton("h-16 w-3/4 rounded-xl")} />
                    <div className={baseSkeleton("ml-auto h-14 w-2/3 rounded-xl")} />
                    <div className={baseSkeleton("h-20 w-4/5 rounded-xl")} />
                </div>

                <div className="border-t border-slate-800 p-3">
                    <div className={baseSkeleton("h-10 w-full rounded-xl")} />
                </div>
            </div>
        </div>
    );
}