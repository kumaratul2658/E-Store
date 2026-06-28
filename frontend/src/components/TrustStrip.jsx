import {
    CreditCardIcon,
    HeadphonesIcon,
    ShieldCheckIcon,
    TruckIcon,
} from "lucide-react";

const items = [
    {
        icon: TruckIcon,
        title: "Fast Delivery",
        desc: "Reliable shipping and inventory tracking",
    },
    {
        icon: ShieldCheckIcon,
        title: "Secure Payment",
        desc: "Encrypted checkout and buyer protection",
    },
    {
        icon: CreditCardIcon,
        title: "Transparent Pricing",
        desc: "No hidden charges or surprise fees",
    },
    {
        icon: HeadphonesIcon,
        title: "24/7 Support",
        desc: "Live chat and video assistance",
    },
];

export function TrustStrip() {
    return (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map(({ icon, title, desc }) => {
                const IconCmp = icon;

                return (
                    <div
                        key={title}
                        className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl"
                    >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                            <IconCmp className="h-6 w-6" />
                        </div>

                        <h3 className="text-lg font-semibold text-white">
                            {title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            {desc}
                        </p>
                    </div>
                );
            })}
        </section>
    );
}