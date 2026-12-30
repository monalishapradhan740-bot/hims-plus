import { BRAND } from "../../config/brand";

interface BrandMarkProps {
    size?: number;
    className?: string;
}

/** App logo: shows BRAND.logo when configured, otherwise a red cross mark (className styles the fallback mark). */
const BrandMark = ({ size = 40, className = "rounded-xl shadow-sm ring-1 ring-primary/15" }: BrandMarkProps) => {
    if (BRAND.logo) {
        return (
            <img
                src={BRAND.logo}
                alt={BRAND.name}
                style={{ width: size, height: size }}
                className="shrink-0 rounded-full bg-white object-contain p-[2px] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.5)] ring-2 ring-white/40"
            />
        );
    }

    const bar = Math.round(size * 0.25);
    const arm = Math.round(size * 0.62);
    return (
        <span
            aria-label={BRAND.name}
            role="img"
            style={{ width: size, height: size }}
            className={`relative inline-flex shrink-0 items-center justify-center bg-white ${className}`}
        >
            <span className="absolute rounded-[2px] bg-primary" style={{ width: arm, height: bar }} />
            <span className="absolute rounded-[2px] bg-primary" style={{ width: bar, height: arm }} />
        </span>
    );
};

export default BrandMark;
