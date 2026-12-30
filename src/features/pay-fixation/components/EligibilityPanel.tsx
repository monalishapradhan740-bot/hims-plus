/** Step 2 of the New Application wizard: staff profile, eligibility rules and the check button. */
import { Badge, Card, showToast } from "@mfe/components";
import { Info } from "lucide-react";
import { KV, KVGrid } from "./parts";

const PAY_FIELDS = [
  {
    name: "basicPay",
    label: "Basic Pay",
    type: "number",
    info: "Current basic pay drawn (₹) before fixation, as per the latest pay slip.",
  },
  {
    name: "gradePay",
    label: "Grade Pay",
    type: "text",
    info: "Grade pay / academic grade pay attached to the post, e.g. AGP ₹6,000.",
  },
  
  {
    name: "level",
    label: "Level",
    type: "text",
    info: "Pay level in the pay matrix, e.g. Level 10.",
  },
  {
    name: "cell",
    label: "Cell",
    type: "number",
    info: "Cell (stage) within the pay level that matches the basic pay.",
  },
];

const PayDetailsCard = () => (
  <Card title="Pay Details">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {PAY_FIELDS.map((f) => (
        <div key={f.name}>
          <label
            htmlFor={`pf-${f.name}`}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1"
          >
            {f.label}
            <span className="relative group inline-flex">
              <button
                type="button"
                aria-label={`About ${f.label}`}
                className="text-gray-400 hover:text-blue-700 focus:text-blue-700 focus:outline-none"
              >
                <Info size={14} />
              </button>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-1/2 bottom-full mb-2 -translate-x-1/2 w-60 rounded-md bg-gray-900 px-3 py-2 text-xs font-normal text-white shadow-lg opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 z-20"
              >
                {f.info}
              </span>
            </span>
          </label>
          <input
            id={`pf-${f.name}`}
            name={f.name}
            type={f.type}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
      ))}
    </div>
  </Card>
);

const ELIGIBILITY_RULES = [
  {
    rule: "Rule 11",
    text: "Minimum 8 years of qualifying service in the current level",
    detail: "8 years 2 months completed",
    pass: true,
  },
  {
    rule: "Rule 11(ii)",
    text: "Extraordinary leave (EOL) / study leave without pay is excluded from qualifying service",
    detail: "1 month EOL excluded",
    pass: true,
  },
  {
    rule: "Rule 8",
    text: "Promotion order issued by the competent authority and joined on the post",
    detail: "HE-PR/2348, joined 01-07-2025",
    pass: true,
  },
  {
    rule: "Rule 13",
    text: "No disciplinary proceeding or penalty pending on the date of promotion",
    detail: "No proceedings on record",
    pass: true,
  },
  {
    rule: "Rule 10",
    text: "Annual increment not withheld in the last 12 months",
    detail: "Increment drawn 01-07-2024",
    pass: true,
  },
  {
    rule: "Rule 11(iii)",
    text: "Option for fixation exercised within one month of promotion",
    detail: "Option dated 15-07-2025",
    pass: true,
  },
  {
    rule: "Rule 9",
    text: "Satisfactory APAR / performance appraisal for the last 3 years",
    detail: "APAR 2022–25: Very Good",
    pass: true,
  },
];

/** Runs every rule; shows a toast and returns whether the staff member is eligible. */
export const checkEligibility = () => {
  const ok = ELIGIBILITY_RULES.every((r) => r.pass);
  if (ok) showToast.success("Staff is eligible for pay fixation");
  else showToast.error("Staff is not eligible for pay fixation");
  return ok;
};

export const EligibilityPanel = ({ checked }: { checked: boolean | null }) => {
  return (
    <div className="space-y-4">
      <Card
        title="Step 2 · Staff Profile & Eligibility"
        actions={
          checked === null ? (
            <Badge variant="warning">Not Checked</Badge>
          ) : (
            <Badge variant={checked ? "success" : "danger"}>
              {checked ? "Eligible" : "Not Eligible"}
            </Badge>
          )
        }
      >
        <KVGrid>
          <KV k="Required Service" v="8 years" />
          <KV k="Qualifying Service" v="8 years 2 months" />
          <KV k="Date of Joining" v="01-05-2017" />
          <KV k="Last Increment" v="01-07-2024" />
        </KVGrid>
      </Card>
      <PayDetailsCard />
      <Card title="Eligibility Rules">
        <ol className="list-none m-0 p-0 divide-y divide-gray-100">
          {ELIGIBILITY_RULES.map((r, i) => (
            <li key={r.rule + i} className="flex items-start gap-3 py-3">
              <span className="w-6 h-6 shrink-0 rounded-full bg-gray-100 text-gray-600 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800">
                  {r.text}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {r.rule} · {r.detail}
                </div>
              </div>
              {checked !== null && (
                <Badge size="sm" variant={r.pass ? "success" : "danger"}>
                  {r.pass ? "Met" : "Not Met"}
                </Badge>
              )}
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
};
