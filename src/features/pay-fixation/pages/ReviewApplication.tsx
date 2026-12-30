import { useParams } from "react-router-dom";
import { Badge, Button, Card, CardBody, PageHeader, useAppNavigate } from "@mfe/components";
import { ArrowLeft } from "lucide-react";
import { APPS, PF_ROLES, type AppStatus } from "../data/sampleData";
import { AppPayCards, KV, KVGrid, Timeline, useActiveRole } from "../components/parts";
import { ReviewActions } from "../components/ReviewActions";

const ReviewApplication = () => {
    const { no } = useParams();
    const navigate = useAppNavigate();
    const role = useActiveRole();
    const app = APPS.find((item) => item.no === no) ?? APPS[0];
    const finishReview = (status: AppStatus, remarks: string) => {
        app.status = status;
        app.remarks = remarks;
        if (role === PF_ROLES.checker) {
            app.checkerRemarks = remarks;
            app.stage = status === "Forwarded" ? "Principal" : status === "Returned" ? "Staff" : app.stage;
        } else if (role === PF_ROLES.principal) {
            app.principalRemarks = remarks;
            app.stage = status === "Forwarded" ? "Department" : status === "Returned" ? "Checker" : app.stage;
        } else if (role === PF_ROLES.dept) {
            app.departmentRemarks = remarks;
            if (status === "Approved") app.stage = "Closed";
            else if (status === "Returned") app.stage = "Principal";
        }
        navigate("/pay-fixation/inbox");
    };

    return <div className="space-y-4">
        <Button size="sm" variant="outline" icon={<ArrowLeft size={14} />} label="Back to Inbox" onClick={() => navigate("/pay-fixation/inbox")} />
        <PageHeader title="Application Details" />
        <Card><CardBody>
            <KVGrid>
                <KV k="Application Number" v={app.no} />
                <KV k="Staff Name" v={app.staff} />
                <KV k="Staff Code" v={app.id} />
                <KV k="College Name" v={app.college} />
                <KV k="Staff Category" v={app.staffCategory ?? "Teaching"} />
                <KV k="Current Designation" v={app.from} />
                <KV k="Proposed Designation" v={app.designation ?? app.to} />
                <KV k="Fixation Type" v={app.type} />
                <KV k="Submitted On" v={app.date} />
                <KV k="Eligibility" v={<Badge size="sm" variant="success">Eligible</Badge>} />
            </KVGrid>
        </CardBody></Card>
        <AppPayCards a={app} />
        <Card title="Documents"><CardBody>
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                {Object.entries(app.documents ?? {}).map(([name, file]) => <div key={name} className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm"><span className="min-w-0"><span className="block font-medium">{name}</span><span className="block truncate text-xs text-gray-500" title={file}>{file}</span></span><a href={`/pay-fixation/${file}`} download={file} aria-label={`Download ${name}`} className="shrink-0 rounded border border-green-200 p-2 text-green-700">Download</a></div>)}
            </div>
        </CardBody></Card>
        <Card title="Approval History"><CardBody><Timeline a={app} /></CardBody></Card>
        <ReviewActions app={app} onDone={finishReview} />
    </div>;
};

export default ReviewApplication;
