import { useEffect, useState } from "react";
import { Info } from "lucide-react";
import { DatePicker, Input, Select } from "@mfe/components";

const PAY_FIELDS = ["Pay Band", "Grade Pay", "Level", "Cell"] as const;
type PayField = (typeof PAY_FIELDS)[number];
type Option = { value: string; label: string };

const HELP: Record<PayField, string> = {
  "Grade Pay":
    "Grade pay / academic grade pay attached to the post, e.g. AGP ₹6,000.",
  "Pay Band": "Pre-revised pay band, e.g. ₹15,600 – ₹39,100.",
  Level: "Pay level in the pay matrix, e.g. Level 10.",
  Cell: "Cell (stage) within the pay level that matches the basic pay.",
};
const PAY_BANDS: Option[] = [
  { value: "15,600-39,100", label: "₹15,600 – ₹39,100" },
  { value: "37,400-67,000", label: "₹37,400 – ₹67,000" },
];
const GRADE_PAYS: Option[] = ["6,000", "7,000", "8,000", "9,000", "10,000"].map(
  (amount) => ({ value: amount, label: `₹${amount}` }),
);
const LEVELS: Option[] = ["10", "11", "12", "13A", "14"].map((level) => ({
  value: level,
  label: `Level ${level}`,
}));

const PAY_MATRIX: Record<string, string[]> = {
  "10": [
    "57,700",
    "59,400",
    "61,200",
    "63,000",
    "64,900",
    "66,800",
    "68,800",
    "70,900",
    "73,000",
    "75,200",
    "77,500",
    "79,800",
    "82,200",
    "84,700",
    "87,200",
    "89,800",
    "92,500",
    "95,300",
    "98,200",
    "1,01,100",
    "1,04,100",
    "1,07,200",
    "1,10,400",
    "1,13,700",
    "1,17,100",
    "1,20,600",
    "1,24,200",
    "1,27,900",
    "1,31,700",
    "1,35,700",
    "1,39,800",
    "1,44,000",
    "1,48,300",
    "1,52,700",
    "1,57,300",
    "1,62,000",
    "1,66,900",
    "1,71,900",
    "1,77,100",
    "1,82,400",
  ],
  "11": [
    "68,900",
    "71,000",
    "73,100",
    "75,300",
    "77,600",
    "79,900",
    "82,300",
    "84,800",
    "87,300",
    "89,900",
    "92,600",
    "95,400",
    "98,300",
    "1,01,200",
    "1,04,200",
    "1,07,300",
    "1,10,500",
    "1,13,800",
    "1,17,200",
    "1,20,700",
    "1,24,300",
    "1,28,000",
    "1,31,800",
    "1,35,800",
    "1,39,900",
    "1,44,100",
    "1,48,400",
    "1,52,900",
    "1,57,500",
    "1,62,200",
    "1,67,100",
    "1,72,100",
    "1,77,300",
    "1,82,600",
    "1,88,100",
    "1,93,700",
    "1,99,500",
    "2,05,500",
  ],
  "12": [
    "79,800",
    "82,200",
    "84,700",
    "87,200",
    "89,800",
    "92,500",
    "95,300",
    "98,200",
    "1,01,100",
    "1,04,100",
    "1,07,200",
    "1,10,400",
    "1,13,700",
    "1,17,100",
    "1,20,600",
    "1,24,200",
    "1,27,900",
    "1,31,700",
    "1,35,700",
    "1,39,800",
    "1,44,000",
    "1,48,300",
    "1,52,700",
    "1,57,300",
    "1,62,000",
    "1,66,900",
    "1,71,900",
    "1,77,100",
    "1,82,400",
    "1,87,900",
    "1,93,500",
    "1,99,300",
    "2,05,300",
    "2,11,500",
  ],
  "13A": [
    "1,31,400",
    "1,35,300",
    "1,39,400",
    "1,43,600",
    "1,47,900",
    "1,52,300",
    "1,56,900",
    "1,61,600",
    "1,66,400",
    "1,71,400",
    "1,76,500",
    "1,81,800",
    "1,87,300",
    "1,92,900",
    "1,98,700",
    "2,04,700",
    "2,10,800",
    "2,17,100",
  ],
  "14": [
    "1,44,200",
    "1,48,500",
    "1,53,000",
    "1,57,600",
    "1,62,300",
    "1,67,200",
    "1,72,200",
    "1,77,400",
    "1,82,700",
    "1,88,200",
    "1,93,800",
    "1,99,600",
    "2,05,600",
    "2,11,800",
    "2,18,200",
  ],
};

export interface PayFixationSalaryDetailsValues {
  basicPay: string;
  gradePay: string;
  payBand: string;
  level: string;
  cell: string;
  lastIncrementDate: string;
  lastPromotionDate: string;
  lastBasicPayDate: string;
  proposedBasicPay: string;
}
interface Props {
  resetKey: number;
  submitAttempt: number;
  initialValues?: Partial<PayFixationSalaryDetailsValues>;
  onValidityChange: (valid: boolean) => void;
  onValuesChange: (values: PayFixationSalaryDetailsValues) => void;
}
const blank: PayFixationSalaryDetailsValues = {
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

export default function PayFixationSalaryDetails({
  resetKey,
  submitAttempt,
  initialValues,
  onValidityChange,
  onValuesChange,
}: Readonly<Props>) {
  const [basicPay, setBasicPay] = useState(initialValues?.basicPay ?? "");
  const [payDetails, setPayDetails] = useState<Record<PayField, string>>({
    "Grade Pay": initialValues?.gradePay ?? "",
    "Pay Band": initialValues?.payBand ?? "",
    Level: initialValues?.level ?? "",
    Cell: initialValues?.cell ?? "",
  });
  const [lastIncrementDate, setLastIncrementDate] = useState(
    initialValues?.lastIncrementDate ?? "",
  );
  const [lastPromotionDate, setLastPromotionDate] = useState(
    initialValues?.lastPromotionDate ?? "",
  );
  const [lastBasicPayDate, setLastBasicPayDate] = useState(
    initialValues?.lastBasicPayDate ?? "",
  );

  useEffect(() => {
    const values = { ...blank, ...initialValues };
    setBasicPay(values.basicPay);
    setPayDetails({
      "Grade Pay": values.gradePay,
      "Pay Band": values.payBand,
      Level: values.level,
      Cell: values.cell,
    });
    setLastIncrementDate(values.lastIncrementDate);
    setLastPromotionDate(values.lastPromotionDate);
    setLastBasicPayDate(values.lastBasicPayDate);
  }, [resetKey, initialValues]);

  const proposedBasicPay =
    PAY_MATRIX[payDetails.Level]?.[Number(payDetails.Cell) - 1] ?? "";
  const valid = Boolean(
    basicPay.trim() &&
    lastIncrementDate &&
    lastPromotionDate &&
    lastBasicPayDate &&
    payDetails["Grade Pay"] &&
    payDetails["Pay Band"] &&
    payDetails.Level &&
    payDetails.Cell,
  );
  useEffect(() => {
    onValidityChange(valid);
  }, [valid, onValidityChange]);
  useEffect(() => {
    onValuesChange({
      basicPay,
      gradePay: payDetails["Grade Pay"],
      payBand: payDetails["Pay Band"],
      level: payDetails.Level,
      cell: payDetails.Cell,
      lastIncrementDate,
      lastPromotionDate,
      lastBasicPayDate,
      proposedBasicPay,
    });
  }, [
    basicPay,
    payDetails,
    lastIncrementDate,
    lastPromotionDate,
    lastBasicPayDate,
    proposedBasicPay,
    onValuesChange,
  ]);

  const cellOptions: Option[] = (PAY_MATRIX[payDetails.Level] ?? []).map(
    (amount, index) => ({
      value: String(index + 1),
      label: `Cell ${index + 1} · ₹${amount}`,
    }),
  );
  const update = (field: PayField, value: string) =>
    setPayDetails((current) =>
      field === "Level"
        ? { ...current, Level: value, Cell: "" }
        : { ...current, [field]: value },
    );
  const errors = submitAttempt > 0;

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Input
        label="Basic Pay (₹)"
        required
        type="number"
        min={0}
        value={basicPay}
        onChange={(event) => setBasicPay(event.target.value)}
        placeholder="Enter basic pay"
        error={
          errors && !basicPay.trim() ? "Basic Pay is required." : undefined
        }
      />
      <DatePicker
        label="Last Increment"
        required
        value={lastIncrementDate}
        onChange={(event) => setLastIncrementDate(event.target.value)}
        error={
          errors && !lastIncrementDate
            ? "Last Increment is required."
            : undefined
        }
      />
      <DatePicker
        label="Last Promotion"
        required
        value={lastPromotionDate}
        onChange={(event) => setLastPromotionDate(event.target.value)}
        error={
          errors && !lastPromotionDate
            ? "Last Promotion is required."
            : undefined
        }
      />
      <DatePicker
        label="Last Basic Pay Date"
        required
        value={lastBasicPayDate}
        onChange={(event) => setLastBasicPayDate(event.target.value)}
        error={
          errors && !lastBasicPayDate
            ? "Last Basic Pay Date is required."
            : undefined
        }
      />
      {PAY_FIELDS.map((field) => (
        <label
          key={field}
          className="space-y-1.5 text-xs font-medium text-foreground"
        >
          <span className="flex items-center gap-1">
            {field} <span className="text-red-600">*</span>
            <span
              title={HELP[field]}
              className="inline-flex cursor-help rounded-full text-muted-foreground"
            >
              <Info aria-hidden="true" size={14} />
            </span>
          </span>
          <Select
            required
            error={
              errors && !payDetails[field] ? `${field} is required.` : undefined
            }
            placeholder={`Select ${field}`}
            options={
              field === "Grade Pay"
                ? GRADE_PAYS
                : field === "Pay Band"
                  ? PAY_BANDS
                  : field === "Level"
                    ? LEVELS
                    : cellOptions
            }
            value={payDetails[field]}
            disabled={field === "Cell" && !payDetails.Level}
            onChange={(value) => update(field, String(value))}
          />
        </label>
      ))}
    </div>
  );
}
