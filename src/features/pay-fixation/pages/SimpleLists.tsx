/** Processed, Fixation Orders and the Admin screens (Pay Matrix, Rules, Documents). */
import { useState } from "react";
import { Badge, Button, Card, DataTable, PageHeader, Select, type TableColumnDef } from "@mfe/components";
import { CheckCircle2, Download, Plus, Send, Undo2, XCircle, type LucideIcon } from "lucide-react";
import { APPS, DOC_REQUIREMENTS, ORDERS, PAY_MATRIX, PROCESSED, rupee, type PayFixationApp } from "../data/sampleData";
import { ApplicationModal } from "../components/ApplicationModal";
import { IconAction, StatusBadge, slNoColumn } from "../components/parts";

type Processed = (typeof PROCESSED)[number];
type Order = (typeof ORDERS)[number];
type DocReq = (typeof DOC_REQUIREMENTS)[number];

const ACTION_ICON: Record<string, { icon: LucideIcon; cls: string }> = {
    Forwarded: { icon: Send, cls: "text-blue-700" },
    Approved: { icon: CheckCircle2, cls: "text-green-700" },
    Returned: { icon: Undo2, cls: "text-amber-700" },
    Rejected: { icon: XCircle, cls: "text-red-700" },
};

export const Processed = () => {
    const [viewing, setViewing] = useState<PayFixationApp | null>(null);
    const columns: TableColumnDef<Processed>[] = [
        slNoColumn<Processed>(),
        { id: "no", header: "Application", accessorKey: "no", Cell: ({ row }) => <b>{row.original.no}</b> },
        { id: "staff", header: "Staff", accessorKey: "staff" },
        {
            id: "yourAction", header: "Your Action", accessorKey: "action",
            Cell: ({ row }) => {
                const a = ACTION_ICON[row.original.action] ?? { icon: Send, cls: "text-gray-600" };
                const Icon = a.icon;
                return <span className={`inline-flex items-center gap-1.5 font-medium ${a.cls}`}><Icon size={16} aria-hidden />{row.original.action}</span>;
            },
        },
        { id: "date", header: "Date", accessorKey: "date" },
        { id: "status", header: "Current Status", accessorKey: "status", Cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    ];
    return (
        <div className="space-y-4">
            <PageHeader title="Processed Applications"/>
            <Card flush><DataTable title="Processed Applications" caption="Processed Applications" columns={columns} data={PROCESSED} getRowId={(r) => r.no} renderPreview={null} actions={{ onView: (r) => setViewing(APPS.find((a) => a.no === r.no) ?? null) }} /></Card>
            <ApplicationModal app={viewing} onClose={() => setViewing(null)} />
        </div>
    );
};

/** Fixation Orders table columns — shared by the Fixation Orders page and the Staff Dashboard. */
export const orderColumns = (): TableColumnDef<Order>[] => [
    slNoColumn<Order>(),
    { id: "orderNo", header: "Order No", accessorKey: "orderNo", Cell: ({ row }) => <b>{row.original.orderNo}</b> },
    { id: "staff", header: "Staff", accessorKey: "staff" },
    { id: "pay", header: "Approved Pay", accessorKey: "pay" },
    { id: "effective", header: "Effective", accessorKey: "effective" },
    { id: "orderDate", header: "Order Date", accessorKey: "orderDate" },
    { id: "payroll", header: "Payroll", accessorKey: "payroll", Cell: ({ row }) => <Badge size="sm" variant="success">{row.original.payroll}</Badge> },
    { id: "dl", header: "Actions", accessorFn: () => "", enableSorting: false, align: "center", Cell: ({ row }) => <div className="flex justify-center"><IconAction icon={Download} label={`Download Order ${row.original.orderNo}`} /></div> },
];

export const FixationOrders = () => {
    const columns = orderColumns();
    return (
        <div className="space-y-4">
            <PageHeader title="Fixation Orders"/>
            <Card flush><DataTable title="Fixation Orders" caption="Fixation Orders" columns={columns} data={ORDERS} renderPreview={null} /></Card>
        </div>
    );
};

export const PayMatrix = () => {
    // Explicit order: object keys put "13A" after the numeric levels.
    const levels = ["10", "11", "12", "13A", "14"].filter((l) => PAY_MATRIX[l]);
    type MatrixRow = { cell: number } & Record<string, number>;
    const rows: MatrixRow[] = Array.from({ length: 8 }, (_, i) => {
        const r = { cell: i + 1 } as MatrixRow;
        levels.forEach((l) => { r[l] = PAY_MATRIX[l][i]; });
        return r;
    });
    const columns: TableColumnDef<MatrixRow>[] = [
        { id: "cell", header: "Cell", accessorFn: (r) => r.cell, align: "center", size: 80, enableHiding: false, Cell: ({ row }) => <b>{row.original.cell}</b> },
        ...levels.map<TableColumnDef<MatrixRow>>((l) => ({
            id: `level-${l}`,
            header: `Level ${l}`,
            accessorFn: (r) => r[l],
            align: "right",
            Cell: ({ row }) => <span className="tabular-nums">{rupee(row.original[l])}</span>,
        })),
    ];
    return (
        <div className="space-y-4">
            <PageHeader
                title="Pay Matrix"
                actions={
                    <div className="flex gap-2 items-center">
                        <Select options={[{ label: "ORSP (CT) – Revision 2019", value: "2019" }]} value="2019" onChange={() => undefined} />
                        <Button variant="primary" icon={<Plus size={16} />} label="Add Cell" />
                    </div>
                }
            />
            <Card flush>
                <DataTable
                    title="ORSP (CT) 2019 · First Schedule"
                    columns={columns}
                    data={rows}
                    getRowId={(r) => String(r.cell)}
                    caption="ORSP (CT) 2019 · First Schedule (first 8 cells shown)"
                    renderPreview={null}
                    actions={{ onEdit: () => undefined }}
                />
            </Card>
        </div>
    );
};

export const DocumentRequirements = () => {
    const columns: TableColumnDef<DocReq>[] = [
        slNoColumn<DocReq>(),
        { id: "document", header: "Document", accessorKey: "document" },
        { id: "stage", header: "Stage", accessorKey: "stage" },
        { id: "mandatory", header: "Mandatory", accessorKey: "mandatory" },
        { id: "maxSize", header: "Max Size", accessorKey: "maxSize" },
    ];
    return (
        <div className="space-y-4">
            <PageHeader title="Document Requirements" actions={<Button variant="primary" icon={<Plus size={16} />} label="Add" />} />
            <Card flush><DataTable title="Document Requirements" caption="Document Requirements" columns={columns} data={DOC_REQUIREMENTS} renderPreview={null} actions={{ onEdit: () => undefined }} /></Card>
        </div>
    );
};
