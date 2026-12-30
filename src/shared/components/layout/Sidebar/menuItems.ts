import {
    ClipboardList,
    LayoutDashboard,
    UserCheck,
    FileCheck2,
    Inbox,
    History,
    FolderCheck,
    type LucideIcon,
} from "lucide-react";

export interface MenuItem {
    icon?: LucideIcon;
    label: string;
    path?: string;
    submenu?: MenuItem[];
}

/** Pay Fixation module: every menu item. Each role sees only its own (ROLE_MENU_MAP). */
export const ALL_MENU_ITEMS: MenuItem[] = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/pay-fixation/department-dashboard" },
    {
        icon: ClipboardList,
        label: "Pay Fixation",
        submenu: [
            { label: "Application List", path: "/pay-fixation/dashboard" },
            { label: "Staff Application", path: "/pay-fixation/new-application" },
            { label: "Arrear Calculation", path: "/pay-fixation/staff-application/arrear" },
        ],
    },
    { icon: Inbox, label: "Fixation List", path: "/pay-fixation/inbox" },
    { icon: UserCheck, label: "Checker Assign", path: "/pay-fixation/checker-assign" },
    { icon: FileCheck2, label: "Fixation Orders", path: "/pay-fixation/orders" },
    { icon: History, label: "Processed", path: "/pay-fixation/processed" },
    { icon: FolderCheck, label: "Document Requirements", path: "/pay-fixation/documents" },
];

/** Role-to-menu mapping (Pay Fixation prototype). */
export const ROLE_MENU_MAP: Record<string, string[]> = {
    "Staff": ["Pay Fixation"],
    "Checker": ["Fixation List"],
    "Principal": ["Fixation List"],
    "Department / RDE": ["Dashboard", "Fixation List"],
};

/** First page of each role (landing page after login / role switch). */
export const homePathForRole = (role?: string): string =>
    (getMenuItemsForRole(role)[0]?.path ?? getMenuItemsForRole(role)[0]?.submenu?.[0]?.path) ?? "/pay-fixation/dashboard";

/** Returns the list of menu items arranged for the given role */
export const getMenuItemsForRole = (role?: string): MenuItem[] => {
    let activeRole = role;
    if (!activeRole && typeof window !== "undefined") {
        try {
            activeRole = localStorage.getItem("arf.activeRole") || "Staff";
        } catch {
            activeRole = "Staff";
        }
    }
    const allowed = ROLE_MENU_MAP[activeRole ?? "Staff"] ?? ROLE_MENU_MAP["Staff"];
    return allowed
        .map((label) => ALL_MENU_ITEMS.find((item) => item.label === label))
        .filter((item): item is MenuItem => !!item);
};

/** Default menu items for initial render or fallback */
export const MENU_ITEMS: MenuItem[] = getMenuItemsForRole();

export interface MenuLeaf {
    label: string;
    path: string;
    icon?: LucideIcon;
    /** Labels of the groups above this page, e.g. ["Employee Details"]. */
    trail: string[];
}

/** Every clickable page in the menu for the current role (used by header search). */
export const flattenMenu = (items?: MenuItem[], trail: string[] = [], icon?: LucideIcon): MenuLeaf[] => {
    const list = items ?? getMenuItemsForRole();
    return list.flatMap((item) => {
        const itemIcon = item.icon ?? icon;
        if (item.submenu?.length) return flattenMenu(item.submenu, [...trail, item.label], itemIcon);
        return item.path ? [{ label: item.label, path: item.path, icon: itemIcon, trail }] : [];
    });
};
