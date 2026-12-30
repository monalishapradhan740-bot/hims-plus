import { Button, Card, CardBody, PageHeader, useAppNavigate } from "@mfe/components";
import { ArrowRight, ClipboardList, Landmark, Users, UserCheck } from "lucide-react";
import { APPS } from "../data/sampleData";

const DepartmentDashboard = () => {
    const navigate = useAppNavigate();
    const stages = [
        { label: "At Staff", stage: "Staff", hint: "Applications with staff", icon: Users, tone: "blue" },
        { label: "At Checker", stage: "Checker", hint: "Awaiting checker review", icon: ClipboardList, tone: "orange" },
        { label: "At Principal", stage: "Principal", hint: "Awaiting principal review", icon: UserCheck, tone: "violet" },
        { label: "At Department / RDE", stage: "Department", hint: "Pending department action", icon: Landmark, tone: "green" },
    ] as const;
    const countFor = (stage: string) => APPS.filter((app) => app.stage === stage && app.status !== "Draft").length;
    const total = APPS.filter((app) => app.status !== "Draft").length;
    const approved = APPS.filter((app) => app.status === "Approved").length;

    return <div className="space-y-5">
        <PageHeader title="Pay Fixation Dashboard" description="Department / RDE application workflow overview" actions={<Button variant="primary" icon={<ClipboardList size={16}/>} label="Open Fixation List" onClick={() => navigate("/pay-fixation/inbox")}/>}/>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stages.map((item) => {
                const Icon = item.icon;
                const count = countFor(item.stage);
                const color = item.tone === "blue" ? "border-t-blue-900 text-blue-900" : item.tone === "orange" ? "border-t-orange-500 text-orange-700" : item.tone === "violet" ? "border-t-violet-500 text-violet-700" : "border-t-emerald-600 text-emerald-700";
                return <button key={item.stage} type="button" onClick={() => navigate("/pay-fixation/inbox")} className={`min-h-36 rounded-xl border border-gray-200 border-t-4 bg-white p-4 text-left shadow-sm transition-shadow hover:shadow-md ${color}`}>
                    <div className="flex items-start justify-between gap-3"><div><div className="text-xs font-semibold uppercase tracking-wide text-gray-500">{item.label}</div><div className="mt-2 text-3xl font-semibold text-gray-900">{count}</div></div><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50"><Icon size={19}/></span></div>
                    <div className="mt-3 text-sm text-gray-600">{item.hint}</div>
                </button>;
            })}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <Card title="Workflow Overview"><CardBody>
                <div className="mb-4 flex items-center justify-between gap-3"><div><div className="text-sm text-gray-500">Applications in workflow</div><div className="mt-1 text-2xl font-semibold text-gray-900">{total}</div></div><div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800"><span className="font-semibold">{approved}</span> approved</div></div>
                <div className="space-y-3">
                    {stages.map((item) => {
                        const count = countFor(item.stage);
                        const width = total ? `${Math.max(count ? 5 : 0, Math.round((count / total) * 100))}%` : "0%";
                        return <div key={item.stage}><div className="mb-1 flex justify-between gap-3 text-xs"><span className="font-medium text-gray-700">{item.label}</span><span className="text-gray-500">{count}</span></div><div className="h-2 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-[#0b3b70]" style={{ width }}/></div></div>;
                    })}
                </div>
            </CardBody></Card>

            <Card title="Department Actions"><CardBody className="space-y-3">
                <button type="button" onClick={() => navigate("/pay-fixation/inbox")} className="flex w-full items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white p-3 text-left hover:border-blue-300 hover:bg-blue-50/40"><span className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-800"><ClipboardList size={18}/></span><span><span className="block text-sm font-semibold text-gray-900">Pending Applications</span><span className="block text-xs text-gray-500">Review and forward applications</span></span></span><ArrowRight size={17} className="text-gray-500"/></button>
            </CardBody></Card>
        </div>
    </div>;
};

export default DepartmentDashboard;
