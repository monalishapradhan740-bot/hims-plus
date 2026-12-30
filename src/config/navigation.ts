/**
 * Single source of truth for the application navigation.
 * Used by: Sidebar, Breadcrumb and the Header quick-search.
 * To add a screen: add an entry to the right group below — nothing else to wire.
 */
import {
    LayoutDashboard,
    Users,
    Package,
    GraduationCap,
    UserRound,
    HeartHandshake,
    Boxes,
    ReceiptText,
    Truck,
    Warehouse,
    PackageSearch,
    HeartPulse,
    Award,
    Tent,
    Layers,
    CalendarClock,
    CalendarPlus,
    MessageSquare,
    UserSearch,
    UserCheck,
    ClipboardCheck,
    MapPin,
    Activity,
    BadgeCheck,
    CalendarCheck,
    CalendarRange,
    ClipboardList,
    Clock,
    Crosshair,
    FilePlus,
    List,
    ListChecks,
    Navigation,
    Megaphone,
    History,
    PackagePlus,
    Settings,
    Stethoscope,
    Table,
    UserCog,
    UserPlus,
    type LucideIcon,
    BellRing,
    Send,
    TrendingUp,
    ArrowUpRight,
    CalendarDays,
    PlusCircle,
    PackageCheck,
    ShieldCheck,
    SlidersHorizontal,
    AlertTriangle,
    Flame,
    Compass,
    RotateCw,
    QrCode,
    Globe,
    LayoutTemplate,
    Files,
    FileCheck,
    Heart,
    Droplet,
    Bell,
    Sparkles,
    IdCard,
} from "lucide-react";

export interface NavLeaf {
    label: string;
    path: string;
    /** Optional icon for the sub-item (falls back to the parent's icon). */
    icon?: LucideIcon;
    /** Open in a new browser tab (e.g. the public website). */
    newTab?: boolean;
}

export interface NavItem {
    icon: LucideIcon;
    label: string;
    path?: string;
    submenu?: NavLeaf[];
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
    {
        title: "Overview",
        items: [{ icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" }],
    },
    {
        title: "Relief Operations",
        items: [
            {
                icon: HeartHandshake,
                label: "Relief Operations",
                submenu: [
                    { label: "Relief Requirements", path: "/relief-requirements", icon: ClipboardList },
                    { label: "Relief Allocation", path: "/relief-allocations", icon: Truck },
                    { label: "Stock & Warehouse", path: "/relief-stock", icon: Warehouse },
                ],
            },
            { icon: Boxes, label: "Inventory Management", path: "/inventory-management" },
            {
                icon: ReceiptText,
                label: "Stock Receipt",
                submenu: [
                    { label: "Create Receipt", path: "/create-receipt", icon: FilePlus },
                    { label: "Stock Receipt", path: "/stock-receipt", icon: ReceiptText },
                ],
            },
            {
                icon: Truck,
                label: "Supplier Management",
                submenu: [
                    { label: "Supplier List", path: "/supplier-management", icon: List },
                    { label: "Add Source / Supplier", path: "/add-supplier", icon: UserPlus },
                ],
            },
            { icon: Warehouse, label: "Warehouse", path: "/warehouse" },
            {
                icon: PackageSearch,
                label: "Relief Material Master",
                submenu: [
                    { label: "Material Master", path: "/relief-material-master", icon: PackageSearch },
                    { label: "Add Relief Commodity", path: "/add-relief-commodity", icon: PackagePlus },
                ],
            },
        ],
    },
    {
        title: "Blood Services",
        items: [
            {
                icon: HeartPulse,
                label: "Emergency Requests",
                submenu: [
                    { label: "All Requests", path: "/emergency-blood-requests", icon: ListChecks },
                    { label: "Register Request", path: "/register-blood-request", icon: FilePlus },
                ],
            },
            { icon: UserSearch, label: "Donor Search", path: "/donor-search" },
            {
                icon: UserCheck,
                label: "Donor Availability",
                submenu: [
                    { label: "Availability", path: "/donor-availability", icon: CalendarCheck },
                    { label: "Configure Availability", path: "/configure-availability", icon: Settings },
                ],
            },
            {
                icon: ClipboardCheck,
                label: "Eligibility Management",
                submenu: [
                    { label: "Eligibility List", path: "/eligibility-management", icon: ListChecks },
                    { label: "New Assessment", path: "/eligibility-assessment", icon: Stethoscope },
                ],
            },
            {
                icon: MessageSquare,
                label: "Donor Communication",
                submenu: [
                    { label: "Communication Log", path: "/donor-communication", icon: History },
                    { label: "New Broadcast", path: "/donor-broadcast", icon: Megaphone },
                ],
            },
            { icon: Award, label: "Donor Certificate", path: "/donor-certificate" },
        ],
    },
    {
        title: "Camp Management",
        items: [
            {
                icon: CalendarPlus,
                label: "Camp Planning",
                submenu: [
                    { label: "Camp Planning", path: "/camp-planning", icon: CalendarRange },
                    { label: "Camp Creation", path: "/create-camp", icon: CalendarPlus },
                ],
            },
            {
                icon: Tent,
                label: "Camp Day Operations",
                submenu: [
                    { label: "Day Operations", path: "/camp-day-operations", icon: Activity },
                    { label: "Register Walk-in Donor", path: "/register-walkin-donor", icon: UserPlus },
                ],
            },
            {
                icon: Layers,
                label: "Camp Resources",
                submenu: [
                    { label: "Resource Management", path: "/camp-resource-management", icon: Layers },
                    { label: "Raise Equipment Requisition", path: "/raise-equipment-requisition", icon: PackagePlus },
                ],
            },
            {
                icon: CalendarClock,
                label: "Slot Management",
                submenu: [
                    { label: "Slot Management", path: "/slot-management", icon: CalendarClock },
                    { label: "Schedule Slot", path: "/schedule-slot", icon: Clock },
                ],
            },
            {
                icon: MapPin,
                label: "Camp Geo-tagging",
                submenu: [
                    { label: "Geo-tag Register", path: "/camp-geo-tagging", icon: Navigation },
                    { label: "Capture Geo-tag", path: "/capture-geo-tag", icon: Crosshair },
                ],
            },
        ],
    },
    {
        title: "Sample Modules",
        items: [
            {
                icon: Users,
                label: "Employee Details",
                submenu: [
                    { label: "Add Employee", path: "/employee-details", icon: UserPlus },
                    { label: "View Employees", path: "/employee-details-view", icon: Users },
                    { label: "Employee Management", path: "/employee-detailss", icon: UserCog },
                    { label: "Editable List", path: "/employee-editable", icon: Table },
                ],
            },
            {
                icon: Package,
                label: "Product Details",
                submenu: [
                    { label: "Add Product", path: "/Product-details", icon: PackagePlus },
                    { label: "View Product", path: "/Product-details-view", icon: Package },
                    { label: "Approve Product", path: "/Product-approval-view", icon: BadgeCheck },
                ],
            },
            {
                icon: GraduationCap,
                label: "Student Details",
                submenu: [{ label: "Add Student", path: "/student-details", icon: UserPlus }],
            },
            {
                icon: UserRound,
                label: "Parent Details",
                submenu: [{ label: "Add Parent", path: "/add-parent", icon: UserPlus }],
            },
        ],
    },


    {
        title: "Disaster Relief Operations",
        items: [
            {
                icon: Users,
                label: "Distribution to Beneficiaries",
                submenu: [
                    {
                        label: "Distribution to Beneficiaries",
                        path: "/distribution-beneficiaries",
                        icon: Users,
                    },
                    {
                        label: "Record Distribution",
                        path: "/record-distribution",
                        icon: UserPlus,
                    },
                ],
            },
            {
                icon: Truck,
                label: "Dispatch",
                submenu: [
                    {
                        label: "Dispatch",
                        path: "/dispatch",
                        icon: Truck,
                    },
                    {
                        label: "Create Relief Supply Dispatch",
                        path: "/create-dispatch",
                        icon: PackagePlus,
                    },
                ],
            },
            {
                icon: AlertTriangle,
                label: "Incident Reporting",
                submenu: [
                    {
                        label: "Incident Register",
                        path: "/incident-reporting",
                        icon: ClipboardList,
                    },
                    {
                        label: "Report Incident",
                        path: "/report-incident",
                        icon: FilePlus,
                    },
                ],
            },
            {
                icon: SlidersHorizontal,
                label: "Incident Classification Master",
                submenu: [
                    {
                        label: "Classification Master List",
                        path: "/incident-classification-master",
                        icon: List,
                    },
                    {
                        label: "Add Classification Master",
                        path: "/add-classification-master",
                        icon: PlusCircle,
                    },
                ],
            },
            {
                icon: ShieldCheck,
                label: "Incident Verification",
                submenu: [
                    {
                        label: "Verification Queue",
                        path: "/incident-verification",
                        icon: ClipboardCheck,
                    },
                    {
                        label: "Verify & Process Incident",
                        path: "/process-incident-verification",
                        icon: ShieldCheck,
                    },
                ],
            },
            {
                icon: BellRing,
                label: "Critical Incident Alerts to Officials",
                submenu: [
                    {
                        label: "Alerts Register",
                        path: "/critical-incident-alerts",
                        icon: BellRing,
                    },
                    {
                        label: "Send Manual Alert",
                        path: "/send-critical-alert",
                        icon: Send,
                    },
                ],
            },
            {
                icon: Truck,
                label: "Resources Deployed",
                submenu: [
                    {
                        label: "Resources Deployed List",
                        path: "/resources-deployed",
                        icon: ClipboardList,
                    },
                    {
                        label: "Deploy Resource",
                        path: "/deploy-resource",
                        icon: Truck,
                    },
                ],
            },
            {
                icon: TrendingUp,
                label: "Incident Escalation",
                submenu: [
                    {
                        label: "Incident Escalation List",
                        path: "/incident-escalation",
                        icon: List,
                    },
                    {
                        label: "Escalate Incident",
                        path: "/escalate-incident",
                        icon: ArrowUpRight,
                    },
                ],
            },
            {
                icon: Activity,
                label: "Disaster Response Event Creation",
                submenu: [
                    {
                        label: "Response Events List",
                        path: "/disaster-response-events",
                        icon: CalendarDays,
                    },
                    {
                        label: "Create Response Event",
                        path: "/create-response-event",
                        icon: CalendarPlus,
                    },
                ],
            },
            {
                icon: Tent,
                label: "Relief Camp Management",
                submenu: [
                    {
                        label: "Relief Camps List",
                        path: "/relief-camps",
                        icon: Tent,
                    },
                    {
                        label: "Create Relief Camp",
                        path: "/create-relief-camp",
                        icon: PlusCircle,
                    },
                ],
            },
            {
                icon: Users,
                label: "Camp Occupancy and Beneficiary Registration", //rahul
                submenu: [
                    {
                        label: "Beneficiary Register List",
                        path: "/camp-occupancy-beneficiaries",
                        icon: Users,
                    },
                    {
                        label: "Beneficiary Registration",
                        path: "/register-beneficiary",
                        icon: UserPlus,
                    },
                ],
            },
            {
                icon: PackageCheck,
                label: "Relief Distribution Monitoring",
                submenu: [
                    {
                        label: "Distribution Monitoring List",
                        path: "/relief-distribution-monitoring",
                        icon: ClipboardList,
                    },
                    {
                        label: "Record Distribution Entry",
                        path: "/record-distribution-monitoring",
                        icon: PackageCheck,
                    },
                ],
            },
            {
                icon: HeartPulse,
                label: "Medical Assistance Management",
                submenu: [
                    {
                        label: "Medical Assistance List",
                        path: "/medical-assistance-list",
                        icon: ClipboardList,
                    },
                    {
                        label: "Record Medical Assistance",
                        path: "/record-medical-assistance",
                        icon: HeartPulse,
                    },
                ],
            },
            {
                icon: Boxes,
                label: "Resource Consumption and Replenishment",
                submenu: [
                    {
                        label: "Consumption & Replenishment List",
                        path: "/resource-consumption-replenishment",
                        icon: Boxes,
                    },
                    {
                        label: "Record Resource Consumption",
                        path: "/record-resource-consumption",
                        icon: PackagePlus,
                    },
                ],
            },
        ],
    },



    {
        title: "Volunteer Management",
        items: [
            {
                icon: HeartHandshake,
                label: "Volunteer Registration", //rahul
                submenu: [
                    { label: "Volunteer Registration", path: "/volunteer-registration", icon: UserPlus },
                    { label: "Registered Volunteers", path: "/volunteer-profile-management", icon: Users },
                ],
            },
            {
                icon: FileCheck,
                label: "Application Verification",
                submenu: [
                    { label: "Application Verification", path: "/application-verification", icon: FileCheck },
                ],
            },
            {
                icon: IdCard,
                label: "Volunteer ID Management",
                submenu: [
                    { label: "Volunteer ID Management", path: "/volunteer-id-management", icon: IdCard },
                ],
            },
            {
                icon: UserCheck,
                label: "Volunteer Profile Management",
                submenu: [
                    { label: "Volunteer Profile Management", path: "/volunteer-profile-management", icon: UserCheck },
                ],
            },
            {
                icon: History,
                label: "Volunteer Engagement History",
                submenu: [
                    { label: "Volunteer Engagement History", path: "/volunteer-engagement-history", icon: History },
                    { label: "Engagement Records", path: "/engagement-records", icon: ClipboardList },
                ],
            },
            {
                icon: Award,
                label: "Skills & Readiness",
                submenu: [
                    { label: "Skill Category and Competency Master", path: "/skill-category-competency-master", icon: Award },
                    { label: "Availability Management", path: "/availability-management", icon: CalendarCheck },
                    { label: "Readiness Status", path: "/readiness-status", icon: Activity },
                    { label: "AI Volunteer Recommendation", path: "/ai-volunteer-recommendation", icon: Sparkles },
                ],
            },
            {
                icon: Megaphone,
                label: "Volunteer Mobilization",
                submenu: [
                    { label: "Mobilization Request", path: "/mobilization-request", icon: Megaphone },
                    { label: "Volunteer Identification", path: "/volunteer-identification", icon: UserSearch },
                    { label: "Volunteer Assignment", path: "/volunteer-assignment", icon: UserCheck },
                    { label: "Alerts and Notifications", path: "/alerts-notifications", icon: Bell },
                ],
            },
        ],
    },
    {
        title: "Event Management",
        items: [
            {
                icon: CalendarPlus,
                label: "Event Creation",
                submenu: [
                    { label: "Create Event", path: "/create-event", icon: CalendarPlus },
                    { label: "Event Schedule and Location", path: "/event-schedule-location", icon: CalendarClock },
                    { label: "Volunteer Assignment / Invitation", path: "/volunteer-assignment-invitation", icon: UserCheck },
                ],
            },
            {
                icon: CalendarDays,
                label: "Event Calendar",
                submenu: [
                    { label: "Event Calendar", path: "/event-calendar", icon: CalendarDays },
                ],
            },
        ],
    },
    {
        title: "Blood Donor Management",
        items: [
            {
                icon: Droplet,
                label: "Donor Registration", //rahul
                submenu: [
                    { label: "Donor Registration", path: "/donor-registration", icon: Droplet },
                    { label: "Donor Profile Repository", path: "/donor-profile-repository", icon: HeartPulse },
                    { label: "Donation History", path: "/donation-history", icon: History },
                ],
            },
        ],
    },
    {
        title: "Participant & Beneficiary Management",
        items: [
            {
                icon: Users,
                label: "Participant Registration", //rahul
                submenu: [
                    { label: "Participant Registration", path: "/participant-registration", icon: Users },
                    { label: "Beneficiary Participation", path: "/beneficiary-participation", icon: Heart },
                ],
            },
        ],
    },
    {
        title: "Document Management",
        items: [
            {
                icon: Files,
                label: "Document Management System",
                submenu: [
                    { label: "Document Management System", path: "/document-management-system", icon: Files },
                    { label: "Document Verification and Approval", path: "/document-verification-approval", icon: FileCheck },
                ],
            },
        ],
    },
    {
        title: "Content Management",
        items: [
            {
                icon: Globe,
                label: "Public Information Portal",
                submenu: [
                    // { label: "Landing Page / Public Information Portal", path: "/public-information-portal", icon: Globe, newTab: true },
                    { label: "Dynamic Content Management (Admin CMS)", path: "/dynamic-content-management", icon: LayoutTemplate },
                ],
            },
        ],
    },
    {
        title: "Training & Certification",
        items: [
            {
                icon: GraduationCap,
                label: "Training Management",
                submenu: [
                    { label: "Training Master (Categories and Courses)", path: "/training-master", icon: GraduationCap },
                    { label: "Training Programme Creation and Scheduling", path: "/training-programme-scheduling", icon: CalendarClock },
                    { label: "Eligibility Criteria Configuration", path: "/eligibility-criteria-configuration", icon: ShieldCheck },
                    { label: "Trainer and Resource Person Management", path: "/trainer-resource-management", icon: UserCog },
                    { label: "Training Calendar", path: "/training-calendar", icon: CalendarCheck },
                    { label: "Online Enrolment", path: "/online-enrolment", icon: UserPlus },
                    { label: "Attendance Management", path: "/attendance-management", icon: ClipboardList },
                    { label: "Assessment and Examination Management", path: "/assessment-examination-management", icon: Award },
                ],
            },
            {
                icon: QrCode,
                label: "Certificate Management",
                submenu: [
                    { label: "QR enabled Certificate Generation", path: "/qr-certificate-generation", icon: QrCode },
                    // { label: "QR Certificate Verification", path: "/qr-certificate-verification", icon: ShieldCheck },
                    { label: "Certificate Renewal and Validity Tracking", path: "/certificate-renewal-tracking", icon: RotateCw },
                ],
            },
        ],
    },
    {
        title: "GIS & Mapping",
        items: [
            {
                icon: MapPin,
                label: "Geographic Information",
                submenu: [
                    { label: "Geo-tagging and Map View", path: "/geotagging-map-view", icon: MapPin },
                    { label: "GIS Map Viewer", path: "/gis-map-viewer", icon: Compass },
                    { label: "Heat Maps and Density Maps", path: "/heat-density-maps", icon: Flame },
                ],
            },
        ],
    },
];

/** Flat, searchable list of every navigable screen. */
export interface NavEntry {
    label: string;
    path: string;
    group: string;
    parent?: string;
    icon: LucideIcon;
}

export const NAV_ENTRIES: NavEntry[] = NAV_GROUPS.flatMap((group) =>
    group.items.flatMap((item): NavEntry[] => {
        if (item.submenu?.length) {
            return item.submenu.map((sub) => ({
                label: sub.label,
                path: sub.path,
                group: group.title,
                parent: item.label,
                icon: sub.icon ?? item.icon,
            }));
        }
        return item.path ? [{ label: item.label, path: item.path, group: group.title, icon: item.icon }] : [];
    })
);

const normalise = (p: string) => p.replace(/\/+$/, "").toLowerCase() || "/";

/** Returns the navigation entry matching the current pathname, if any. */
export const findNavEntry = (pathname: string): NavEntry | undefined =>
    NAV_ENTRIES.find((e) => normalise(e.path) === normalise(pathname));

/** Turns "/raise-equipment-requisition" into "Raise Equipment Requisition" for unmapped routes. */
export const titleFromPath = (pathname: string): string => {
    const last = pathname.split("/").filter(Boolean).pop() ?? "";
    return last
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
};
