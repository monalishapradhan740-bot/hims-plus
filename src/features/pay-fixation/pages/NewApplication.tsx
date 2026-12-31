import { useCallback, useMemo, useState, type ReactNode } from "react";
import { Button, PageHeader, showToast, useAppNavigate } from "@mfe/components";
import {
  ChevronDown,
  Eye,
  FileText,
  RefreshCw,
  Save,
  Send,
  Trash2,
} from "lucide-react";
import { APPS, CURRENT_STAFF_ID } from "../data/sampleData";
import { DocumentModal } from "../components/ApplicationModal";
import { KV, KVGrid } from "../components/parts";
import PayFixationSalaryDetails, {
  type PayFixationSalaryDetailsValues,
} from "../components/PayFixationSalaryDetails";

type DocRow = { doc: string; required: boolean; file: File | null };
const DEFAULT_DOCS: DocRow[] = [
  { doc: "Promotion Letter", required: true, file: null },
  { doc: "Service Book", required: true, file: null },
  { doc: "Physical Consent Form", required: true, file: null },
  { doc: "Historical Pay Grade Details", required: false, file: null },
];
const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <details
    open
    className="group rounded-xl border border-gray-200 bg-white shadow-sm"
  >
    <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold">
      <span>{title}</span>
      <ChevronDown
        size={18}
        className="transition-transform group-open:rotate-180"
      />
    </summary>
    <div className="border-t border-gray-100 px-5 py-4">{children}</div>
  </details>
);
const emptySalary: PayFixationSalaryDetailsValues = {
  basicPay: "",
  gradePay: "",
  payBand: "",
  level: "",
  cell: "",
  lastIncrementDate: "",
  lastPromotionDate: "",
  lastBasicPayDate: "",
  proposedBasicPay: "",
};

const NewApplication = () => {
  const navigate = useAppNavigate();
  const params = new URLSearchParams(window.location.search);
  const editNo = params.get("edit");
  const existing = APPS.find(
    (a) => a.no === editNo && a.id === CURRENT_STAFF_ID,
  );
  const initialSalary = useMemo<PayFixationSalaryDetailsValues>(
    () => ({
      basicPay: existing?.oldPay?.toString() ?? "",
      gradePay: existing?.gradePay?.toLocaleString("en-US") ?? "",
      payBand:
        existing?.payBandFrom === "PB-3"
          ? "15,600-39,100"
          : existing?.payBandFrom === "PB-4"
            ? "37,400-67,000"
            : "",
      level: existing?.levelTo ?? "",
      cell: existing?.cellTo?.toString() ?? "",
      lastIncrementDate: existing?.lastIncrement ?? "",
      lastPromotionDate: existing?.lastPromotion ?? "",
      lastBasicPayDate: existing?.lastBasicPayDate ?? "",
      proposedBasicPay: existing?.newPay?.toLocaleString("en-US") ?? "",
    }),
    [existing],
  );
  const [salarySeed, setSalarySeed] = useState(initialSalary);
  const [salary, setSalary] =
    useState<PayFixationSalaryDetailsValues>(initialSalary);
  const staffCategory = existing?.staffCategory ?? "Teaching";
  const [proposedDesignation, setProposedDesignation] = useState(
    existing?.to ?? "",
  );
  const [, setSalaryValid] = useState(Boolean(existing));
  const submitAttempt = 0;
  const [salaryResetKey, setSalaryResetKey] = useState(0);
  const [docs, setDocs] = useState<DocRow[]>(DEFAULT_DOCS);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadKey, setUploadKey] = useState(0);
  const [viewingDoc, setViewingDoc] = useState<DocRow | null>(null);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [undertakingAccepted, setUndertakingAccepted] = useState(false);
  const [detailsConfirmed, setDetailsConfirmed] = useState(false);
  const targetPay =
    Number(salary.proposedBasicPay.replaceAll(",", "")) ||
    existing?.newPay ||
    0;
  const gradePayValue =
    Number(salary.gradePay.replaceAll(",", "")) || existing?.gradePay || 0;
  const payBandValue =
    salary.payBand === "15,600-39,100"
      ? "PB-3"
      : salary.payBand === "37,400-67,000"
        ? "PB-4"
        : (existing?.payBandTo ?? "PB-3");
  const currentDesignation =
    existing?.staffCategory === staffCategory
      ? existing.from
      : staffCategory === "Teaching"
        ? "Asst. Professor L1"
        : "Junior Assistant";
  const onSalaryValuesChange = useCallback(
    (values: PayFixationSalaryDetailsValues) => setSalary(values),
    [],
  );
  const onSalaryValidityChange = useCallback(
    (valid: boolean) => setSalaryValid(valid),
    [],
  );

  const updateDoc = (name: string, file: File | null) =>
    setDocs((rows) =>
      rows.map((row) => (row.doc === name ? { ...row, file } : row)),
    );
  const reset = () => {
    setSalarySeed(emptySalary);
    setSalary(emptySalary);
    setSalaryValid(false);
    setSalaryResetKey((key) => key + 1);
    setProposedDesignation("");
    setDocs(DEFAULT_DOCS.map((d) => ({ ...d, file: null })));
    setErrors({});
    setUploadKey((key) => key + 1);
  };
  const save = (submit: boolean) => {
    if (submit) {
      setUndertakingAccepted(false);
      setDetailsConfirmed(false);
      setConfirmSubmit(true);
      return;
    }
    const app = existing;
    if (app) {
      app.status = "Draft";
      app.stage = "Staff";
      app.remarks = "";
      app.oldPay = Number(salary.basicPay) || app.oldPay;
      app.newPay = targetPay || app.newPay;
      app.levelTo = salary.level || app.levelTo;
      app.cellTo = Number(salary.cell) || app.cellTo;
      app.gradePay = gradePayValue;
      app.payBandTo = payBandValue;
      app.lastIncrement = salary.lastIncrementDate;
      app.lastPromotion = salary.lastPromotionDate;
      app.lastBasicPayDate = salary.lastBasicPayDate;
      app.staffCategory = staffCategory;
      app.from = currentDesignation;
      app.to = proposedDesignation || app.to;
      app.designation = proposedDesignation || app.designation;
      app.documents = Object.fromEntries(
        docs.filter((d) => d.file).map((d) => [d.doc, d.file!.name]),
      );
    } else
      APPS.unshift({
        no: `APP-2026-${String(APPS.length + 149).padStart(5, "0")}`,
        staff: "Anita Mohanty",
        id: CURRENT_STAFF_ID,
        college: "Rama Devi Govt. College",
        type: "Promotion",
        from:
          staffCategory === "Teaching" ? "Asst. Prof. L1" : "Junior Assistant",
        to:
          proposedDesignation ||
          (staffCategory === "Teaching"
            ? "Asst. Prof. L1"
            : "Librarian"),
        oldPay: Number(salary.basicPay) || 64900,
        newPay: targetPay || 68900,
        doj: "01-05-2017",
        payBandFrom: payBandValue,
        payBandTo: payBandValue,
        levelFrom: salary.level || "10",
        levelTo: salary.level || "11",
        cellFrom: Number(salary.cell) || 1,
        cellTo: Number(salary.cell) || 1,
        gradePay: gradePayValue,
        status: "Draft",
        stage: "Staff",
        date: new Date().toLocaleDateString("en-GB"),
        remarks: "",
        lastIncrement: salary.lastIncrementDate,
        lastPromotion: salary.lastPromotionDate,
        lastBasicPayDate: salary.lastBasicPayDate,
        staffCategory,
        documents: Object.fromEntries(
          docs.filter((d) => d.file).map((d) => [d.doc, d.file!.name]),
        ),
      });
    showToast.success("Draft saved");
    navigate("/pay-fixation/dashboard");
  };
  const submitConfirmed = () => {
    if (existing) {
      existing.status = "Submitted";
      existing.stage = "Checker";
      existing.remarks = "";
      existing.oldPay = Number(salary.basicPay);
      existing.newPay = targetPay;
      existing.levelTo = salary.level;
      existing.cellTo = Number(salary.cell);
      existing.gradePay = gradePayValue;
      existing.payBandTo = payBandValue;
      existing.lastIncrement = salary.lastIncrementDate;
      existing.lastPromotion = salary.lastPromotionDate;
      existing.lastBasicPayDate = salary.lastBasicPayDate;
      existing.staffCategory = staffCategory;
      existing.from = currentDesignation;
      existing.to = proposedDesignation || existing.to;
      existing.designation = proposedDesignation || existing.designation;
      existing.documents = Object.fromEntries(
        docs.filter((d) => d.file).map((d) => [d.doc, d.file!.name]),
      );
    } else
      APPS.unshift({
        no: `APP-2026-${String(APPS.length + 149).padStart(5, "0")}`,
        staff: "Anita Mohanty",
        id: CURRENT_STAFF_ID,
        college: "Rama Devi Govt. College",
        type: "Promotion",
        from:
          staffCategory === "Teaching" ? "Asst. Prof. L1" : "Junior Assistant",
        to:
          proposedDesignation ||
          (staffCategory === "Teaching"
            ? "Asst. Prof. L1"
            : "Librarian"),
        oldPay: Number(salary.basicPay),
        newPay: targetPay,
        doj: "01-05-2017",
        payBandFrom: payBandValue,
        payBandTo: payBandValue,
        levelFrom: salary.level,
        levelTo: salary.level,
        cellFrom: Number(salary.cell),
        cellTo: Number(salary.cell),
        gradePay: gradePayValue,
        status: "Submitted",
        stage: "Checker",
        date: new Date().toLocaleDateString("en-GB"),
        remarks: "",
        lastIncrement: salary.lastIncrementDate,
        lastPromotion: salary.lastPromotionDate,
        lastBasicPayDate: salary.lastBasicPayDate,
        staffCategory,
        documents: Object.fromEntries(
          docs.filter((d) => d.file).map((d) => [d.doc, d.file!.name]),
        ),
      });
    setConfirmSubmit(false);
    showToast.success("Submitted to Checker");
    navigate("/pay-fixation/dashboard");
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title={
          existing
            ? "Edit Pay Fixation Application"
            : "New Pay Fixation Application"
        }
      />
      <Section title="Service Details">
        <KVGrid>
          <KV k="Staff Name" v="Dr. Anita Mohanty" />
          <KV k="Staff Code" v="HED-10457" />
          <KV k="Highest Qualification" v="Ph.D. (Physics), NET" />
          <KV k="Date of Birth" v="14-08-1985" />
          <KV k="College Name" v="Rama Devi Govt. College" />
          <KV k="College Type" v="Government" />
          <KV k="Staff Category" v={staffCategory} />
          <KV k="Current Designation" v={currentDesignation} />
          {staffCategory === "Teaching" ? (
            <KV
              k="Proposed Designation"
              v={proposedDesignation || existing?.to || "Asst. Professor L2"}
            />
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Proposed Designation <span className="text-red-600">*</span>
                <select
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  value={proposedDesignation}
                  onChange={(event) => {
                    setProposedDesignation(event.target.value);
                    setErrors((current) => ({
                      ...current,
                      proposedDesignation: "",
                    }));
                  }}
                >
                  <option value="">Select Proposed Designation</option>
                  <option>Peon</option>
                  <option>Attendant</option>
                  <option>Junior Assistant</option>
                  <option>Senior Assistant</option>
                  <option>Section Officer</option>
                  <option>Accounts Officer</option>
                  <option>Librarian</option>
                  <option>Library Assistant</option>
                  <option>Laboratory Assistant</option>
                  <option>Laboratory Attendant</option>
                  <option>Store Keeper</option>
                </select>
              </label>
              {errors.proposedDesignation && (
                <span className="mt-1 block text-xs text-red-600">
                  {errors.proposedDesignation}
                </span>
              )}
            </div>
          )}
          <KV k="Total Service" v="8 years 2 months" />
          <KV k="Required Service" v="8 years" />
          <KV k="Date of Joining" v="01-05-2017" />
        </KVGrid>
      </Section>
      <Section title="Salary Details *">
        <PayFixationSalaryDetails
          resetKey={salaryResetKey}
          submitAttempt={submitAttempt}
          initialValues={salarySeed}
          onValidityChange={onSalaryValidityChange}
          onValuesChange={onSalaryValuesChange}
        />
      </Section>
      <Section title="Document Details">
        <p className="mb-3 text-xs text-gray-500">
          Upload each required document as a PDF, up to 5 MB.
        </p>
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-4">
          {docs.map((doc) => (
            <div key={doc.doc} className="min-w-0">
              <label
                htmlFor={`upload-${doc.doc}`}
                className="mb-1 block text-xs font-medium"
              >
                {doc.doc}
                {doc.required && <span className="text-red-600"> *</span>}
              </label>
              <div
                className={`flex min-h-11 items-center rounded border bg-white px-2 ${errors[`doc:${doc.doc}`] ? "border-red-400" : "border-[#d9bda1]"}`}
              >
                {doc.file ? (
                  <div className="flex w-full items-center gap-2 text-xs">
                    <FileText size={15} className="shrink-0 text-slate-500" />
                    <span
                      className="min-w-0 flex-1 truncate"
                      title={doc.file.name}
                    >
                      {doc.file.name}
                    </span>
                    <button
                      type="button"
                      disabled={confirmSubmit}
                      title={`View ${doc.doc}`}
                      onClick={() => setViewingDoc(doc)}
                      className="text-slate-600 disabled:opacity-50"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      disabled={confirmSubmit}
                      title={`Replace ${doc.doc}`}
                      onClick={() =>
                        document.getElementById(`upload-${doc.doc}`)?.click()
                      }
                      className="text-slate-600 disabled:opacity-50"
                    >
                      <RefreshCw size={15} />
                    </button>
                    <button
                      type="button"
                      disabled={confirmSubmit}
                      title={`Remove ${doc.doc}`}
                      onClick={() => updateDoc(doc.doc, null)}
                      className="text-slate-600 disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ) : null}
                <input
                  key={uploadKey}
                  id={`upload-${doc.doc}`}
                  type="file"
                  accept="application/pdf,.pdf"
                  disabled={confirmSubmit}
                  className={`${doc.file ? "hidden" : "w-full min-w-0"} text-xs file:mr-2 file:rounded file:border-0 file:bg-[#073b70] file:px-2 file:py-1 file:text-xs file:font-semibold file:text-white disabled:opacity-50`}
                  onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    if (file && file.size > 5 * 1024 * 1024) {
                      showToast.error("File must be 5 MB or smaller");
                      e.target.value = "";
                      return;
                    }
                    updateDoc(doc.doc, file);
                    setErrors((v) => ({ ...v, [`doc:${doc.doc}`]: "" }));
                  }}
                />
              </div>
              {errors[`doc:${doc.doc}`] && (
                <span className="mt-1 block text-xs text-red-600">
                  {errors[`doc:${doc.doc}`]}
                </span>
              )}
            </div>
          ))}
        </div>
      </Section>
      <div className="flex flex-wrap justify-start gap-2">
        <Button
          variant="outline"
          icon={<RefreshCw size={16} />}
          label="Reset"
          disabled={confirmSubmit}
          onClick={reset}
        />
        <Button
          variant="warning"
          icon={<Save size={16} />}
          label="Save as Draft"
          disabled={confirmSubmit}
          onClick={() => save(false)}
        />
        <Button
          variant="primary"
          icon={<Send size={16} />}
          label="Submit Application"
          disabled={confirmSubmit}
          onClick={() => save(true)}
        />
      </div>
      <DocumentModal
        doc={
          viewingDoc
            ? {
                doc: viewingDoc.doc,
                required: viewingDoc.required ? "Yes" : "No",
                file: viewingDoc.file?.name ?? "",
                status: "Uploaded",
              }
            : null
        }
        onClose={() => setViewingDoc(null)}
      />
      {confirmSubmit && (
        <div className="fixed inset-0 z-[1300] flex items-center justify-center bg-black/45 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submission-confirm-title"
            className="w-full max-w-lg overflow-hidden rounded-xl border border-[#e4d5c3] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#eadfce] px-5 py-3.5">
              <h2
                id="submission-confirm-title"
                className="m-0 text-lg font-semibold"
              >
                Confirm Application Submission
              </h2>
              <button
                type="button"
                aria-label="Close confirmation"
                onClick={() => setConfirmSubmit(false)}
                className="text-2xl leading-none text-gray-700"
              >
                ×
              </button>
            </div>
            <div className="space-y-4 px-5 py-5">
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={undertakingAccepted}
                    onChange={(e) => setUndertakingAccepted(e.target.checked)}
                    className="mt-1 h-5 w-5 accent-red-600"
                  />
                  <span>
                    I undertake that any excess payment due to incorrect
                    fixation will be refunded by me{" "}
                    <span className="text-red-600">*</span>
                  </span>
                </label>
                {!undertakingAccepted && (
                  <p className="mb-0 ml-8 mt-1.5 text-xs text-red-600">
                    Undertaking is required
                  </p>
                )}
              </div>
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={detailsConfirmed}
                    onChange={(e) => setDetailsConfirmed(e.target.checked)}
                    className="mt-1 h-5 w-5 accent-red-600"
                  />
                  <span>
                    I confirm the details above are correct.{" "}
                    <span className="text-red-600">*</span>
                  </span>
                </label>
                {!detailsConfirmed && (
                  <p className="mb-0 ml-8 mt-1.5 text-xs text-red-600">
                    Confirmation is required
                  </p>
                )}
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#eadfce] bg-[#fff8ef] px-5 py-3">
              <Button
                variant="outline"
                label="Cancel"
                onClick={() => setConfirmSubmit(false)}
              />
              <Button
                variant="primary"
                icon={<Send size={15} />}
                label="Confirm & Submit"
                disabled={!undertakingAccepted || !detailsConfirmed}
                onClick={submitConfirmed}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default NewApplication;
