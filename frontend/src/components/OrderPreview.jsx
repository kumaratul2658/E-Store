import { PackageIcon } from "lucide-react";
import { IK_PRESETS, imageKitOptimizedUrl } from "../lib/imagekitUrl.js";

const SIZES = {
    md: "h-24 w-24",
    lg: "h-32 w-32 sm:h-36 sm:w-36",
};

export function OrderPreview({ items, size = "md" }) {
    const box = SIZES[size] ?? SIZES.md;

    const ikPreset =
        size === "lg"
            ? IK_PRESETS.orderPreviewLg
            : IK_PRESETS.orderPreviewMd;

    const iconSize = size === "lg" ? "h-10 w-10" : "h-7 w-7";

    // Render empty preview
    if (!items?.length) {
        return (
            <div
                className={`
          ${box}
          shrink-0
          flex
          items-center
          justify-center
          rounded-2xl
          border
          border-slate-800
          bg-slate-900/60
          backdrop-blur-xl
        `}
            >
                <PackageIcon
                    className={`${iconSize} text-slate-600`}
                    aria-hidden
                />
            </div>
        );
    }

    // Render single product preview
    if (items.length === 1) {
        const p = items[0];

        return (
            <div
                className={`
          ${box}
          relative
          shrink-0
          overflow-hidden
          rounded-2xl
          border
          border-slate-800
          bg-slate-900/60
          shadow-xl
          backdrop-blur-xl
          transition
          duration-300
          group-hover:border-indigo-500/40
        `}
            >
                {p.imageUrl ? (
                    <img
                        src={imageKitOptimizedUrl(p.imageUrl, ikPreset)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-300
              group-hover:scale-105
            "
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-800">
                        <PackageIcon
                            className={`${iconSize} text-slate-600`}
                            aria-hidden
                        />
                    </div>
                )}

                {/* Subtle image overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
            </div>
        );
    }

    // Render multiple products preview
    const cap = 4;
    const show = items.slice(0, cap);
    const rest = items.length > cap ? items.length - cap : 0;

    return (
        <div
            className={`
        ${box}
        shrink-0
        grid
        grid-cols-2
        grid-rows-2
        gap-1
        overflow-hidden
        rounded-2xl
        border
        border-slate-800
        bg-slate-900/60
        p-1
        shadow-xl
        backdrop-blur-xl
      `}
        >
            {show.map((p, i) => (
                <div
                    key={`${p.slug}-${i}`}
                    className="
            relative
            overflow-hidden
            rounded-lg
            bg-slate-800
          "
                >
                    {p.imageUrl ? (
                        <img
                            src={imageKitOptimizedUrl(p.imageUrl, ikPreset)}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-300
                hover:scale-110
              "
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center">
                            <PackageIcon
                                className="h-4 w-4 text-slate-600"
                                aria-hidden
                            />
                        </div>
                    )}

                    {/* Show remaining items count */}
                    {i === cap - 1 && rest > 0 && (
                        <div
                            className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                bg-black/75
                backdrop-blur-sm
              "
                        >
                            <span
                                className="
                  rounded-full
                  bg-indigo-600/90
                  px-3
                  py-1
                  text-sm
                  font-bold
                  text-white
                "
                            >
                                +{rest}
                            </span>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}