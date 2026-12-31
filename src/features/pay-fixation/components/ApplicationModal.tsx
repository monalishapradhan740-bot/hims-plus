import { useState, type ReactNode } from "react";
import { Badge, Button, Modal } from "@mfe/components";
import { Download, Eye, FileText } from "lucide-react";
import { PF_ROLES, rupee, type PayFixationApp } from "../data/sampleData";
import { IconAction, KV, KVGrid, useActiveRole } from "./parts";

const DOCS = [
  { doc: "Promotion Letter", file: "promotion_order.pdf" },
  { doc: "Service Book", file: "service_book.pdf" },
  { doc: "Physical Consent Form", file: "consent_form.pdf" },
  { doc: "Historical Pay Grade Details", file: "pay_grade_history.pdf" },
];

/** Sample download: real app would fetch the stored file from the server. */
const downloadDoc = (file: string) => {
  const url = URL.createObjectURL(
    new Blob([`Sample content of ${file}`], { type: "application/pdf" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = file;
  link.click();
  URL.revokeObjectURL(url);
};

/** Read-only details of one application, opened from a table's View action. */
export const ApplicationModal = ({
  app,
  onClose,
  actions,
  children,
  headerTitle = "Application Number",
  headerDescription,
  workflowReview = false,
}: {
  app: PayFixationApp | null;
  onClose: () => void;
  actions?: (a: PayFixationApp) => ReactNode;
  children?: (a: PayFixationApp) => ReactNode;
  headerTitle?: ReactNode;
  headerDescription?: string;
  workflowReview?: boolean;
}) => {
  const [viewing, setViewing] = useState<DocInfo | null>(null);
  const role = useActiveRole();
  const designationReviewBelow =
    workflowReview &&
    app?.staffCategory === "Non-Teaching" &&
    (role === PF_ROLES.checker || role === PF_ROLES.principal);
  return (
    <>
      <Modal
        isOpen={!!app}
        onClose={onClose}
        size="4xl"
        title={
          headerTitle === "Application Number"
            ? "Application Details"
            : headerTitle
        }
        description={headerDescription}
        footer={
          app && (
            <div className="flex justify-end gap-2">
              <Button variant="outline" label="Close" onClick={onClose} />
              {actions?.(app)}
            </div>
          )
        }
      >
        {app && (
          <div className="space-y-3">
            <section>
              <KVGrid compact>
                <KV k="Application Number" v={app.no} />
                <KV k="Staff Name" v={app.staff} />
                <KV k="Staff Code" v={app.id} />
                <KV k="College Name" v={app.college} />
                <KV k="Staff Category" v={app.staffCategory ?? "Teaching"} />

                <KV k="Submitted On" v={app.date} />
                <KV k="Date of Joining" v={app.doj} />
                <KV
                  k="Pay Band (From → To)"
                  v={`${app.payBandFrom} → ${app.payBandTo}`}
                />
                <KV k="Current Grade Pay" v={rupee(app.gradePay)} />
                <KV
                  k="Level (From → To)"
                  v={`${app.levelFrom} → ${app.levelTo}`}
                />
                {/* <KV
                  k="Cell (From → To)"
                  v={`${app.cellFrom} → ${app.cellTo}`}
                /> */}
                <KV k="Existing Basic Pay" v={rupee(app.oldPay)} />
                <KV k="Proposed Basic Pay" v={rupee(app.newPay)} />
                {!designationReviewBelow && (
                  <KV k="Current Designation" v={app.from} />
                )}
                {!designationReviewBelow && (
                  <KV k="Proposed Designation" v={app.designation ?? app.to} />
                )}
              </KVGrid>
            </section>
            {!workflowReview && app.remarks?.trim() && (
              <section className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
                <h3 className="mb-1 text-sm font-semibold text-amber-900">
                  Review Remarks
                </h3>
                <p className="m-0 text-sm text-amber-900">{app.remarks}</p>
              </section>
            )}
            <section>
              <h3 className="text-sm font-semibold mb-3">Documents</h3>
              <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
                {DOCS.map((d) => {
                  const file =
                    app.documents?.[d.doc] ??
                    (d.doc === "Physical Consent Form" ? d.file : undefined);

                  return (
                    <article
                      key={d.doc}
                      title={d.doc}
                      className="min-w-0 rounded-lg border border-gray-200 bg-white px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {file ? (
                          <>
                            <span
                              className="min-w-0 truncate text-[10px] text-gray-500"
                              title={file}
                            >
                              {file}
                            </span>

                            <span className="flex shrink-0 gap-2">
                              <IconAction
                                icon={Eye}
                                label={`View ${d.doc}`}
                                tone="gray"
                                onClick={() =>
                                  setViewing({
                                    ...d,
                                    file,
                                    required: "Yes",
                                    status: "Verified",
                                  })
                                }
                              />
                              <IconAction
                                icon={Download}
                                label={`Download ${d.doc}`}
                                tone="green"
                                onClick={() => downloadDoc(file)}
                              />
                            </span>
                          </>
                        ) : (
                          <span className="text-[10px] italic text-gray-400">
                            Not uploaded
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
            {children?.(app)}
          </div>
        )}
      </Modal>
      <DocumentModal doc={viewing} onClose={() => setViewing(null)} />
    </>
  );
};

type DocInfo = { doc: string; required: string; file: string; status: string };

/** Details of one uploaded document (wizard Documents step). */
export const DocumentModal = ({
  doc,
  onClose,
}: {
  doc: { doc: string; required: string; file: string; status: string } | null;
  onClose: () => void;
}) => (
  <Modal
    isOpen={!!doc}
    onClose={onClose}
    size="lg"
    title={doc?.doc ?? ""}
    footer={
      <div className="flex justify-end">
        <Button variant="outline" label="Close" onClick={onClose} />
      </div>
    }
  >
    {doc && (
      <div className="space-y-4">
        <KVGrid cols={3}>
          <KV k="File" v={doc.file} />
          <KV k="Required" v={doc.required} />
          <KV
            k="Status"
            v={
              doc.status === "Verified" ? (
                <Badge size="sm" variant="success">
                  Verified
                </Badge>
              ) : (
                <Badge size="sm" variant="warning">
                  Scan Pending
                </Badge>
              )
            }
          />
        </KVGrid>
        <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 text-gray-500">
          <FileText size={36} aria-hidden />
          <span>PDF preview of {doc.file}</span>
        </div>
      </div>
    )}
  </Modal>
);
