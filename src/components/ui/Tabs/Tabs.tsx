import type { TabsProps } from "./tab.types";

export default function Tabs({ tabs, activeTab, onChange }: TabsProps) {
    return (
        <div role="tablist" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-card-border bg-tab-bg p-1">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.key;
                return (
                    <button
                        key={tab.key}
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChange(tab.key)}
                        className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${isActive
                            ? "bg-tab-active text-tab-text-active shadow-sm ring-1 ring-primary/10"
                            : "text-tab-text-inactive hover:bg-tab-active/60 hover:text-primary"}`}
                    >
                        {Icon && <Icon className="h-4 w-4" />}
                        <span>{tab.label}</span>
                        {tab.count !== undefined && (
                            <span className={`ml-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ${isActive ? "bg-primary/10 text-primary" : "bg-surface-hover text-muted"}`}>
                                {tab.count}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
