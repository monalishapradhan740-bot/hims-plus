import { useState } from "react";
import { Button, TextArea, showToast } from "@mfe/components";
import {
  CheckCircle2,
  Download,
  Eye,
  FileText,
  RefreshCw,
  Send,
  Trash2,
  Undo2,
} from "lucide-react";
import {
  PF_ROLES,
  type AppStatus,
  type PayFixationApp,
} from "../data/sampleData";
import { useActiveRole } from "./parts";
import { DocumentModal } from "./ApplicationModal";

type Action = {
  label: string;
  variant: "warning" | "primary" | "success";
  msg: string;
  needsRemarks?: boolean;
};

const statusOf = (a: Action): AppStatus =>
  a.variant === "warning"
    ? "Returned"
    : a.variant === "success"
      ? "Approved"
      : "Forwarded";

/** Remarks box and the reviewer's decision buttons, shown inside the application modal. */
export const ReviewActions = ({
  onDone,
  app,
}: {
  onDone: (status: AppStatus, remarks: string) => void;
  app?: PayFixationApp;
}) => {
  const role = useActiveRole();
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");
  const [designation, setDesignation] = useState(
    app?.designation ?? app?.to ?? "",
  );
  const [additionalDocument, setAdditionalDocument] = useState<File | null>(
    null,
  );
  const [uploadKey, setUploadKey] = useState(0);
  const [viewingDoc, setViewingDoc] = useState<{
    doc: string;
    required: string;
    file: string;
    status: string;
  } | null>(null);
  const referenceDocs =
    app?.staffCategory === "Non-Teaching"
      ? {
          formula: "Non_Teaching_Basic_Pay_Formula.pdf",
          matrix: "Non_Teaching_Pay_Matrix.pdf",
          label: "Non-Teaching",
        }
      : {
          formula: "Teaching_Basic_Pay_Formula.pdf",
          matrix: "Teaching_Pay_Matrix.pdf",
          label: "Teaching",
        };
  const previousRemarks =
    role === PF_ROLES.principal
      ? [{ label: "Checker Remarks", value: app?.checkerRemarks }]
      : role === PF_ROLES.dept
        ? [
            { label: "Checker Remarks", value: app?.checkerRemarks },
            { label: "Principal Remarks", value: app?.principalRemarks },
          ]
        : [];
  const previousDocuments =
    role === PF_ROLES.principal
      ? [{ label: "Checker Document", file: app?.additionalDocument }]
      : role === PF_ROLES.dept
        ? [
            { label: "Checker Document", file: app?.additionalDocument },
            { label: "Principal Document", file: app?.principalDocument },
          ]
        : [];
  const uploadLabel =
    role === PF_ROLES.principal
      ? "Principal Upload Document"
      : "Department Upload Document";
  const saveUploadedDocument = (file: File | null) => {
    setAdditionalDocument(file);
    setError("");
    if (!app) return;
    if (role === PF_ROLES.checker) app.additionalDocument = file?.name;
    if (role === PF_ROLES.principal) app.principalDocument = file?.name;
    if (role === PF_ROLES.dept) app.departmentDocument = file?.name;
  };
  const handleUpload = (file: File | null) => {
    if (file && file.size > 5 * 1024 * 1024) {
      setError("Document must be 5 MB or smaller");
      showToast.error("File must be 5 MB or smaller");
      return;
    }
    saveUploadedDocument(file);
    setUploadKey((key) => key + 1);
  };
  const renderUploadField = (label: string) => (
    <div className="min-w-0">
      <label
        htmlFor="review-upload-document"
        className="mb-1 block text-xs font-medium text-gray-700"
      >
        {label}
      </label>
      <div className="flex min-h-11 items-center rounded border border-[#d9bda1] bg-white px-2">
        {additionalDocument ? (
          <div className="flex w-full items-center gap-2 text-sm">
            <FileText size={15} className="shrink-0 text-slate-500" />
            <span
              className="min-w-0 flex-1 truncate"
              title={additionalDocument.name}
            >
              {additionalDocument.name}
            </span>
            <button
              type="button"
              title="View uploaded document"
              aria-label="View uploaded document"
              className="text-slate-600"
              onClick={() =>
                setViewingDoc({
                  doc: label,
                  required: "No",
                  file: additionalDocument.name,
                  status: "Uploaded",
                })
              }
            >
              <Eye size={16} />
            </button>
            <button
              type="button"
              title="Replace uploaded document"
              aria-label="Replace uploaded document"
              className="text-slate-600"
              onClick={() =>
                document.getElementById("review-upload-document")?.click()
              }
            >
              <RefreshCw size={15} />
            </button>
            <button
              type="button"
              title="Remove uploaded document"
              aria-label="Remove uploaded document"
              className="text-slate-600"
              onClick={() => {
                saveUploadedDocument(null);
                setUploadKey((key) => key + 1);
              }}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ) : (
          <input
            key={uploadKey}
            id="review-upload-document"
            type="file"
            accept="application/pdf,.pdf"
            className="w-full min-w-0 text-sm file:mr-2 file:rounded file:border-0 file:bg-[#073b70] file:px-3 file:py-1 file:font-semibold file:text-white"
            onChange={(event) => handleUpload(event.target.files?.[0] ?? null)}
          />
        )}
        {additionalDocument && (
          <input
            key={`replace-${uploadKey}`}
            id="review-upload-document"
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(event) => handleUpload(event.target.files?.[0] ?? null)}
          />
        )}
      </div>
      {error && (
        <span className="mt-1 block text-xs text-red-600">{error}</span>
      )}
    </div>
  );

  const actions: Action[] =
    role === PF_ROLES.principal
      ? [
          {
            label: "Return to Checker",
            variant: "warning",
            msg: "Returned to Checker",
            needsRemarks: true,
          },
          {
            label: "Recommend & Forward",
            variant: "primary",
            msg: "Forwarded",
          },
          ...(app?.staffCategory === "Non-Teaching"
            ? []
            : [
                {
                  label: "Approve (Final)",
                  variant: "success" as const,
                  msg: "Approved",
                },
              ]),
        ]
      : role === PF_ROLES.dept
        ? [
            {
              label: "Return to Principal",
              variant: "warning",
              msg: "Returned to Principal",
              needsRemarks: true,
            },
            {
              label: "Final Approve & Generate Order",
              variant: "success",
              msg: "Approved and order generated",
            },
          ]
        : [
            {
              label: "Return to Staff",
              variant: "warning",
              msg: "Returned to Staff",
              needsRemarks: true,
            },
            {
              label: "Verify & Forward to Principal",
              variant: "primary",
              msg: "Forwarded to Principal",
            },
          ];

  const run = (a: Action) => {
    if (a.needsRemarks && !remarks.trim()) {
      setError("Remarks are required to return this application");
      return;
    }
    showToast.success(a.msg);
    setRemarks("");
    setError("");
    onDone(statusOf(a), remarks.trim());
  };

  const downloadPrevious = (file: string) => {
    const url = URL.createObjectURL(
      new Blob([`Sample content of ${file}`], { type: "application/pdf" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = file;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section>
        {(role === PF_ROLES.checker || role === PF_ROLES.principal) &&
          app?.staffCategory === "Non-Teaching" && (
            <div className="grid gap-3 rounded-lg border border-gray-200 bg-white p-3 sm:grid-cols-2">
              <div>
                <div className="text-xs font-medium text-gray-500">
                  Current Designation
                </div>
                <div className="mt-1 text-sm font-semibold text-gray-900">
                  {app.from}
                </div>
              </div>
              <label className="block text-xs font-medium text-gray-600">
                Proposed Designation
                <select
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-2.5 py-2 text-sm font-medium text-gray-900"
                  value={designation}
                  onChange={(e) => {
                    setDesignation(e.target.value);
                    app.designation = e.target.value;
                  }}
                >
                  <option value="">Select Proposed Designation</option>
                  <option>Peon</option>
                  <option>Attendant</option>
                  <option>Librarian</option>
                  <option>Library Assistant</option>
                  <option>Laboratory Assistant</option>
                  <option>Laboratory Attendant</option>
                  <option>Store Keeper</option>
                </select>
              </label>
            </div>
          )}
        {role === PF_ROLES.checker && (
          <div>
            <h3 className="mb-2 mt-1 text-sm font-semibold text-gray-800">
              Upload Document
            </h3>
            <div className="grid items-end gap-2 lg:grid-cols-3">
              {renderUploadField("Upload Document (Optional, Maximum 5 MB)")}
              {[
                {
                  file: referenceDocs.formula,
                  title: `${referenceDocs.label} Basic Pay Formula`,
                },
                {
                  file: referenceDocs.matrix,
                  title: `${referenceDocs.label} Pay Matrix`,
                },
              ].map((doc) => (
                <div
                  key={doc.file}
                  className="flex min-w-0 min-h-[42px] items-center justify-between gap-2 rounded-md border border-gray-200 bg-white px-2.5 py-2"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-gray-800">
                      {doc.title}
                    </span>
                    <span
                      className="block truncate text-[10px] text-gray-500"
                      title={doc.file}
                    >
                      {doc.file}
                    </span>
                  </span>
                  <a
                    href={`/pay-fixation/${doc.file}`}
                    download
                    title={`Download ${doc.title} (${doc.file})`}
                    aria-label={`Download ${doc.title}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-green-200 text-green-700 hover:bg-green-50"
                  >
                    <Download size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className=" border-gray-200 pt-3">
          {(role === PF_ROLES.principal || role === PF_ROLES.dept) && (
            <div className="space-y-2 rounded-lg border border-gray-200 bg-white p-3">
              {role === PF_ROLES.principal ? (
                <>
                  <div>
                    <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-gray-500">
                      Reference PDFs
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {[
                        {
                          file: referenceDocs.formula,
                          title: `${referenceDocs.label} Basic Pay Formula`,
                        },
                        {
                          file: referenceDocs.matrix,
                          title: `${referenceDocs.label} Pay Matrix`,
                        },
                      ].map((doc) => (
                        <div
                          key={doc.file}
                          className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-gray-200 bg-white px-2.5 py-2"
                        >
                          <span className="min-w-0">
                            <span className="block truncate text-xs font-medium text-gray-800">
                              {doc.title}
                            </span>
                            <span
                              className="block truncate text-[10px] text-gray-500"
                              title={doc.file}
                            >
                              {doc.file}
                            </span>
                          </span>
                          <a
                            href={`/pay-fixation/${doc.file}`}
                            download
                            title={`Download ${doc.title} (${doc.file})`}
                            aria-label={`Download ${doc.title}`}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-green-200 text-green-700 hover:bg-green-50"
                          >
                            <Download size={14} />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-2 md:grid-cols-2">
                    {previousRemarks.map(
                      (item) =>
                        item.value?.trim() && (
                          <div
                            key={item.label}
                            className="min-w-0 rounded-md border border-gray-200 px-2.5 py-2"
                          >
                            <div className="text-[11px] font-medium text-gray-500">
                              {item.label}
                            </div>
                            <p className="mb-0 mt-1 whitespace-pre-wrap break-words text-xs text-gray-800">
                              {item.value}
                            </p>
                          </div>
                        ),
                    )}
                    {previousDocuments
                      .filter((item) => item.file)
                      .map((item) => (
                        <div
                          key={item.label}
                          className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-gray-200 px-2.5 py-2"
                        >
                          <span className="min-w-0">
                            <span className="block text-[11px] text-gray-500">
                              {item.label}
                            </span>
                            <span className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-gray-800">
                              <FileText size={14} className="shrink-0" />
                              <span className="truncate" title={item.file}>
                                {item.file}
                              </span>
                            </span>
                          </span>
                          <span className="flex shrink-0 gap-1.5">
                            <button
                              type="button"
                              title={`View ${item.label}`}
                              aria-label={`View ${item.label}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-gray-300 text-gray-700"
                              onClick={() =>
                                setViewingDoc({
                                  doc: item.label,
                                  required: "No",
                                  file: item.file!,
                                  status: "Uploaded",
                                })
                              }
                            >
                              <Eye size={15} />
                            </button>
                            <button
                              type="button"
                              title={`Download ${item.label}`}
                              aria-label={`Download ${item.label}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-green-200 text-green-700"
                              onClick={() => downloadPrevious(item.file!)}
                            >
                              <Download size={15} />
                            </button>
                          </span>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    {previousRemarks.map((item) => {
                      const documentItem = previousDocuments.find((document) =>
                        document.label.startsWith(item.label.split(" ")[0]),
                      );
                      if (!item.value?.trim() && !documentItem?.file)
                        return null;
                      return (
                        <div
                          key={item.label}
                          className="grid min-w-0 gap-2 rounded-md border border-gray-200 p-2 sm:grid-cols-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-gray-500">
                              {item.label}
                            </div>
                            <p className="mb-0 mt-1 whitespace-pre-wrap break-words text-sm text-gray-800">
                              {item.value?.trim() || "No remarks added"}
                            </p>
                          </div>
                          {documentItem?.file && (
                            <div className="flex min-w-0 items-center justify-between gap-2 rounded border border-gray-100 px-2 py-1.5">
                              <span className="min-w-0">
                                <span className="block text-[11px] text-gray-500">
                                  {documentItem.label}
                                </span>
                                <span className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-gray-800">
                                  <FileText size={14} className="shrink-0" />
                                  <span
                                    className="truncate"
                                    title={documentItem.file}
                                  >
                                    {documentItem.file}
                                  </span>
                                </span>
                              </span>
                              <span className="flex shrink-0 gap-1.5">
                                <button
                                  type="button"
                                  title={`View ${documentItem.label}`}
                                  aria-label={`View ${documentItem.label}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-gray-300 text-gray-700"
                                  onClick={() =>
                                    setViewingDoc({
                                      doc: documentItem.label,
                                      required: "No",
                                      file: documentItem.file!,
                                      status: "Uploaded",
                                    })
                                  }
                                >
                                  <Eye size={15} />
                                </button>
                                <button
                                  type="button"
                                  title={`Download ${documentItem.label}`}
                                  aria-label={`Download ${documentItem.label}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-green-200 text-green-700"
                                  onClick={() =>
                                    downloadPrevious(documentItem.file!)
                                  }
                                >
                                  <Download size={15} />
                                </button>
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
              {role === PF_ROLES.principal || role === PF_ROLES.dept ? (
            <div className="grid items-end gap-3 lg:grid-cols-6">
                  <div className="min-w-0 lg:col-span-3">
                  {renderUploadField(
                    role === PF_ROLES.principal
                      ? "Principal Additional Document (optional PDF, max 5 MB)"
                      : "Department Upload Document (optional PDF, max 5 MB)",
                  )}
                  </div>
                  <div className="min-w-0 lg:col-span-3">
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      {role === PF_ROLES.principal
                        ? "Your Remarks"
                        : "Department Remarks"}{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <TextArea
                      rows={2}
                      value={remarks}
                      onChange={(e) => {
                        setRemarks(e.target.value);
                        if (error) setError("");
                      }}
                      error={error || undefined}
                    />
                  </div>
                </div>
              ) : (
                renderUploadField(`${uploadLabel} (optional PDF, max 5 MB)`)
              )}
            </div>
          )}
          {role === PF_ROLES.checker && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Your Remarks <span className="text-red-600">*</span>
              </label>
              <TextArea
                rows={2}
                value={remarks}
                onChange={(e) => {
                  setRemarks(e.target.value);
                  if (error) setError("");
                }}
                error={error || undefined}
              />
            </div>
          )}
          <div className="mt-3 flex flex-wrap justify-end gap-2 border-t border-gray-200 pt-3">
            {actions.map((a) => (
              <Button
                key={a.label}
                variant={a.variant}
                label={a.label}
                icon={
                  a.label.startsWith("Return") ? (
                    <Undo2 size={16} />
                  ) : a.label.includes("Forward") ? (
                    <Send size={16} />
                  ) : a.label.includes("Approve") ? (
                    <CheckCircle2 size={16} />
                  ) : undefined
                }
                onClick={() => run(a)}
              />
            ))}
          </div>
        </div>
      </section>
      <DocumentModal doc={viewingDoc} onClose={() => setViewingDoc(null)} />
    </>
  );
};

/** Read-only reviewer remarks and uploaded files shown from an Approved tab. */
export const ReviewHistory = ({ app }: { app: PayFixationApp }) => {
  const role = useActiveRole();
  const [viewingDoc, setViewingDoc] = useState<{
    doc: string;
    required: string;
    file: string;
    status: string;
  } | null>(null);
  const allReviews = [
    {
      label: "Checker",
      remarks: app.checkerRemarks,
      file: app.additionalDocument,
    },
    {
      label: "Principal",
      remarks: app.principalRemarks,
      file: app.principalDocument,
    },
    {
      label: "Department / RDE",
      remarks: app.departmentRemarks,
      file: app.departmentDocument,
    },
  ];
  const reviewLimit =
    role === PF_ROLES.checker ? 1 : role === PF_ROLES.principal ? 2 : 3;
  const reviews = allReviews
    .slice(0, reviewLimit)
    .filter((item) => item.remarks?.trim() || item.file);
  const downloadFile = (file: string) => {
    const url = URL.createObjectURL(
      new Blob([`Sample content of ${file}`], { type: "application/pdf" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = file;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section className="mt-3 space-y-3 rounded-xl border border-gray-200 bg-gray-50/50 p-3 sm:p-4">
        <h3 className="m-0 text-sm font-semibold text-gray-800">
          Review History
        </h3>
        {reviews.length ? (
          <div className="grid gap-2 md:grid-cols-2">
            {reviews.map((item) => (
              <article
                key={item.label}
                className="grid min-w-0 gap-2 rounded-lg border border-gray-200 bg-white p-3 md:grid-cols-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-gray-500">
                    {item.label} Remarks
                  </div>
                  {item.remarks?.trim() ? (
                    <p className="mb-0 mt-1 whitespace-pre-wrap break-words text-sm text-gray-800">
                      {item.remarks}
                    </p>
                  ) : (
                    <p className="mb-0 mt-1 text-xs text-gray-400">
                      No remarks added
                    </p>
                  )}
                </div>
                {item.file && (
                  <div className="flex min-w-0 items-center justify-between gap-2 rounded border border-gray-100 px-2 py-1.5">
                    <span className="flex min-w-0 items-center gap-1.5 text-xs text-gray-700">
                      <FileText size={14} className="shrink-0" />
                      <span className="truncate" title={item.file}>
                        {item.file}
                      </span>
                    </span>
                    <span className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        title={`View ${item.label} document`}
                        aria-label={`View ${item.label} document`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-gray-300 text-gray-700"
                        onClick={() =>
                          setViewingDoc({
                            doc: `${item.label} Document`,
                            required: "No",
                            file: item.file!,
                            status: "Uploaded",
                          })
                        }
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        type="button"
                        title={`Download ${item.label} document`}
                        aria-label={`Download ${item.label} document`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-green-200 text-green-700"
                        onClick={() => downloadFile(item.file!)}
                      >
                        <Download size={15} />
                      </button>
                    </span>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="m-0 text-sm text-gray-500">
            No review remarks or documents recorded.
          </p>
        )}
      </section>
      <DocumentModal doc={viewingDoc} onClose={() => setViewingDoc(null)} />
    </>
  );
};
