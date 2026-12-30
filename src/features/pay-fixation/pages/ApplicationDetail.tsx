import { useParams } from "react-router-dom";
import { Button, Card, CardBody, PageHeader, useAppNavigate } from "@mfe/components";
import { ArrowLeft, Download } from "lucide-react";
import { APPS } from "../data/sampleData";
import { AppPayCards, StatusBadge, Timeline } from "../components/parts";

const ApplicationDetail = () => {
    const { no } = useParams();
    const navigate = useAppNavigate();
    const a = APPS.find((x) => x.no === no) ?? APPS[0];

    return (
        <div className="space-y-4">
            <Button size="sm" variant="outline" icon={<ArrowLeft size={14} />} label="Back" onClick={() => navigate("/pay-fixation/dashboard")} />
            <PageHeader title={a.no} description={`${a.type} · ${a.from} → ${a.to}`} actions={<StatusBadge status={a.status} />} />
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
                <div className="space-y-4">
                    <AppPayCards a={a} />
                    {a.status === "Approved" && (
                        <Card><CardBody>
                            <div className="flex justify-between items-center">
                                <div><b>Fixation Order PF/2025/0871</b><div className="text-gray-500 text-sm">Issued 20-07-2025</div></div>
                                <Button variant="primary" icon={<Download size={16} />} label="Download Order" />
                            </div>
                        </CardBody></Card>
                    )}
                </div>
                <Card title="Progress"><Timeline a={a} /></Card>
            </div>
        </div>
    );
};

export default ApplicationDetail;
