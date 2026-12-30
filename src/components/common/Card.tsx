import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface CardProps {
    title: string;
    icon?: LucideIcon;
    children?: ReactNode;
    containerClassName?: string;
    bodyClassName?: string;
    /** Optional supporting line under the title. */
    subtitle?: ReactNode;
    /** Optional buttons rendered on the right of the header. */
    actions?: ReactNode;
}

const Card = ({
    title,
    icon: Icon,
    children,
    containerClassName = "",
    bodyClassName = "",
    subtitle,
    actions,
}: CardProps) => {
    return (
        <section
            className={`overflow-hidden rounded-2xl border border-card-border bg-card-bg shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)] ${containerClassName}`}
        >
            <header className="card-header-surface relative flex items-center gap-3 border-b border-card-header-border px-5 py-3.5">
                <span className="absolute inset-y-0 left-0 w-1 bg-primary" aria-hidden="true" />
                {Icon && (
                    <span className="card-icon-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-card-icon-color shadow-md shadow-primary/25">
                        <Icon size={19} strokeWidth={2.2} />
                    </span>
                )}
                <div className="min-w-0 flex-1">
                    <h2 className="truncate font-heading text-[17px] font-semibold leading-tight text-card-header-text">
                        {title}
                    </h2>
                    {subtitle && <p className="mt-0.5 truncate text-[12.5px] text-muted">{subtitle}</p>}
                </div>
                {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
            </header>
            <div className={`px-5 py-5 text-[14px] text-card-text ${bodyClassName}`}>{children}</div>
        </section>
    );
};

export default Card;
