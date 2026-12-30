/** Staff menu "Staff Application": Application and Arrear Calculation pages. */
import { useState } from "react";
import { Badge, Button, Card, DataTable, PageHeader, useAppNavigate, type TableColumnDef } from "@mfe/components";
import { Plus } from "lucide-react";
import { APPS, ARREAR, ARREAR_MONTHS, CURRENT_STAFF_ID, rupee, type PayFixationApp } from "../data/sampleData";
import { ApplicationModal } from "../components/ApplicationModal";
import { KV, KVGrid, Note, StatusBadge, slNoColumn } from "../components/parts";

/* ---------------------------------------------------------------------- */
/* Application: the logged-in staff member's own applications             */
/* ---------------------------------------------------------------------- */

export const StaffApplicationList = () => {
    const navigate = useAppNavigate();
    const [viewing, setViewing] = useState<PayFixationApp | null>(null);
    const mine = APPS.filter((a) => a.id === CURRENT_STAFF_ID);

    const columns: TableColumnDef<PayFixationApp>[] = [
        slNoColumn<PayFixationApp>(),
        { id: "no", header: "Application No", accessorFn: (r) => r.no, Cell: ({ row }) => <b className="whitespace-nowrap">{row.original.no}</b> },
        { id: "date", header: "Applied On", accessorFn: (r) => r.date },
        { id: "type", header: "Type", accessorFn: (r) => r.type },
        { id: "fromTo", header: "Existing → Proposed", accessorFn: (r) => `${r.from} → ${r.to}` },
        { id: "newPay", header: "8th Matrix Target", accessorFn: (r) => rupee(r.newPay) },
        { id: "stage", header: "At Role", accessorFn: (r) => r.stage },
        { id: "status", header: "Status", accessorFn: (r) => r.status, Cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    ];

    return (
        <div className="space-y-4">
            <PageHeader title="Application" />
            <Card flush>
                <DataTable
                    title="My Applications"
                    headerActions={<Button variant="primary" icon={<Plus size={16} />} label="New Application" onClick={() => navigate("/pay-fixation/new-application")} />}
                    caption="My Applications"
                    columns={columns}
                    data={mine}
                    getRowId={(r) => r.no}
                    renderPreview={null}
                    actions={{ onView: setViewing }}
                />
            </Card>
            <ApplicationModal app={viewing} onClose={() => setViewing(null)} />
        </div>
    );
};

/* ---------------------------------------------------------------------- */
/* Arrear Calculation: month-wise difference from the effective date      */
/* ---------------------------------------------------------------------- */

export const ArrearCalculation = () => {
    const { oldBasic, newBasic, daPercent, effective } = ARREAR;
    const months = ARREAR_MONTHS.length;
    const basicDiff = newBasic - oldBasic;
    const daDiff = Math.round((basicDiff * daPercent) / 100);
    const monthly = basicDiff + daDiff;
    const grandTotal = monthly * months;
    const npsDeduction = Math.round(grandTotal * 0.1);
    const incomeTax = Math.round((grandTotal - npsDeduction) * 0.1);
    const netPayable = grandTotal - npsDeduction - incomeTax;

    return (
        <div className="space-y-4">
            <PageHeader title="Arrear Calculation" />
            <Card title="Arrear Summary" actions={<Badge variant="warning">Pending Disbursement</Badge>}>
                <KVGrid>
                    <KV k="Effective From" v={effective} />
                    <KV k="Drawn / Due Basic" v={`${rupee(oldBasic)} → ${rupee(newBasic)}`} />
                    <KV k="Arrear Period" v={`${ARREAR_MONTHS[0]} to ${ARREAR_MONTHS[months - 1]} (${months} months)`} />
                    <KV k="Total Arrear" v={<b className="text-green-700">{rupee(grandTotal)}</b>} />
                </KVGrid>
                <h4 className="mt-6 mb-3 text-sm font-semibold text-gray-700">Pay Difference (Per Month)</h4>
                <KVGrid>
                    <KV k="Basic Difference" v={rupee(basicDiff)} />
                    <KV k={`DA Difference (${daPercent}%)`} v={rupee(daDiff)} />
                    <KV k="Monthly Arrear" v={rupee(monthly)} />
                    <KV k="Pay Matrix" v="Level 10 Cell 5 → Level 11 Cell 1" />
                </KVGrid>
                <h4 className="mt-6 mb-3 text-sm font-semibold text-gray-700">Deductions &amp; Net Payable</h4>
                <KVGrid>
                    <KV k="Gross Arrear" v={rupee(grandTotal)} />
                    <KV k="NPS Contribution (10%)" v={rupee(npsDeduction)} />
                    <KV k="Income Tax (TDS, Est. 10%)" v={rupee(incomeTax)} />
                    <KV k="Net Payable" v={<b className="text-green-700">{rupee(netPayable)}</b>} />
                </KVGrid>
                <h4 className="mt-6 mb-3 text-sm font-semibold text-gray-700">Disbursement Details</h4>
                <KVGrid>
                    <KV k="Fixation Order" v="PF/ORD/2025/0412" />
                    <KV k="Sanctioned By" v="Director, Higher Education" />
                    <KV k="Bill Type" v="Arrear Pay Bill (IFMS)" />
                    <KV k="Expected Credit" v="Jan-2026 salary" />
                    <KV k="Bank Account" v="SBI ••••4521" />
                    <KV k="DDO" v="Principal, Rama Devi Govt. College" />
                    <KV k="Relief U/S 89(1)" v="Eligible — file Form 10E" />
                    <KV k="Next Increment" v="01-07-2026" />
                </KVGrid>
            </Card>
            <Note>Figures are provisional until the arrear bill is passed by the treasury. Tax relief under Section 89(1) can be claimed via Form 10E on the Income Tax portal.</Note>
        </div>
    );
};
