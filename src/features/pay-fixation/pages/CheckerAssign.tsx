/** Administrator: assign a Checker to a college. */
import { useState } from "react";
import { Badge, Button, Card, DataTable, FormGenerator, PageHeader, showToast, type FormField, type TableColumnDef } from "@mfe/components";
import { RotateCcw, UserCheck } from "lucide-react";
import { CHECKERS, CHECKER_ASSIGNMENTS, COLLEGES, type CheckerAssignment } from "../data/sampleData";
import { slNoColumn } from "../components/parts";

const FIELDS: FormField[] = [
    {
        name: "college",
        label: "College Name",
        type: "select",
        placeholder: "Select College",
        gridColumn: 4,
        options: COLLEGES.map((c) => ({ label: c, value: c })),
        validation: { required: true, message: "Select a college" },
    },
    {
        name: "checker",
        label: "Checker Name",
        type: "select",
        placeholder: "Select Checker",
        gridColumn: 4,
        options: CHECKERS.map((c) => ({ label: `${c.name} (${c.designation})`, value: c.name })),
        validation: { required: true, message: "Select a checker" },
    },
    { name: "remark", label: "Remark", type: "textarea", rows: 1, autoResize: true, gridColumn: 4 },
] as FormField[];

const today = () => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`;
};

const CheckerAssign = () => {
    const [rows, setRows] = useState<CheckerAssignment[]>(CHECKER_ASSIGNMENTS);
    const [formKey, setFormKey] = useState(0);

    const assign = (data: Record<string, unknown>) => {
        const college = String(data.college ?? "");
        const checker = String(data.checker ?? "");
        setRows((prev) => [
            {
                id: `ASG-${String(prev.length + 1).padStart(3, "0")}-${Date.now()}`,
                college,
                checker,
                remark: String(data.remark ?? "").trim(),
                assignedOn: today(),
                status: "Active",
            },
            ...prev,
        ]);
        showToast.success(`${checker} assigned to ${college}`);
        setFormKey((k) => k + 1);
    };

    const columns: TableColumnDef<CheckerAssignment>[] = [
        slNoColumn<CheckerAssignment>(),
        { id: "college", header: "College Name", accessorKey: "college" },
        { id: "checker", header: "Checker Name", accessorKey: "checker", Cell: ({ row }) => <b>{row.original.checker}</b> },
        { id: "assignedOn", header: "Assigned On", accessorKey: "assignedOn" },
        {
            id: "status",
            header: "Status",
            accessorKey: "status",
            Cell: ({ row }) => <Badge size="sm" variant={row.original.status === "Active" ? "success" : "secondary"}>{row.original.status}</Badge>,
        },
    ];

    return (
        <div className="space-y-4">
            <PageHeader title="Checker Assign" />
            <Card title="Assign Checker">
                <FormGenerator key={formKey} formId="pf-checker-assign" fields={FIELDS} gridColumns={12} onSubmit={assign} />
                <div className="flex justify-end gap-2 mt-4">
                    <Button variant="outline" icon={<RotateCcw size={16} />} label="Reset" onClick={() => setFormKey((k) => k + 1)} />
                    <Button variant="primary" type="submit" form="pf-checker-assign" icon={<UserCheck size={16} />} label="Assign" />
                </div>
            </Card>
            <Card flush>
                <DataTable
                    title="Assigned Checkers"
                    caption="Assigned Checkers"
                    columns={columns}
                    data={rows}
                    getRowId={(r) => r.id}
                    renderPreview={null}
                    actions={{
                        onDelete: (r) => {
                            setRows((prev) => prev.filter((x) => x.id !== r.id));
                            showToast.success(`${r.checker} removed from ${r.college}`);
                        },
                    }}
                />
            </Card>
        </div>
    );
};

export default CheckerAssign;
