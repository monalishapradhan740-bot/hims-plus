/** Sample data for the Pay Fixation prototype. Replace with API responses later. */

export type AppStatus =
  | "Draft"
  | "Submitted"
  | "Forwarded"
  | "Returned"
  | "Approved"
  | "Rejected";
export type Stage = "Staff" | "Checker" | "Principal" | "Department" | "Closed";

export interface PayFixationApp {
  no: string;
  staff: string;
  id: string;
  college: string;
  type: string;
  from: string;
  to: string;
  oldPay: number;
  newPay: number;
  /** Date of joining the service. */
  doj: string;
  payBandFrom: string;
  payBandTo: string;
  levelFrom: string;
  levelTo: string;
  cellFrom: number;
  cellTo: number;
  /** Grade pay (₹) of the current post. */
  gradePay: number;
  status: AppStatus;
  stage: Stage;
  date: string;
  remarks?: string;
  effectiveDate?: string;
  designation?: string;
  additionalDocument?: string;
  staffCategory?: "Teaching" | "Non-Teaching";
  documents?: Record<string, string>;
  lastIncrement?: string;
  lastPromotion?: string;
  lastBasicPayDate?: string;
  checkerRemarks?: string;
  principalRemarks?: string;
  departmentRemarks?: string;
  principalDocument?: string;
  departmentDocument?: string;
}

import demoApplications from "./mockApplications.json";
export const APPS: PayFixationApp[] = demoApplications as PayFixationApp[];

/** The logged-in staff member in this prototype. */
export const CURRENT_STAFF_ID = "HED-10457";
/** Demo Checker account is assigned to this single college. */
export const CHECKER_ASSIGNED_COLLEGE = "Rama Devi Govt. College";

export const rupee = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Pay Fixation roles (shown in the header role switcher). */
export const PF_ROLES = {
  staff: "Staff",
  checker: "Checker",
  principal: "Principal",
  dept: "Department / RDE",
} as const;

/** Which inbox stage each approver role works on. */
export const ROLE_STAGE: Record<string, Stage> = {
  [PF_ROLES.checker]: "Checker",
  [PF_ROLES.principal]: "Principal",
  [PF_ROLES.dept]: "Department",
};

export const PAY_MATRIX: Record<string, number[]> = {
  "10": [57700, 59400, 61200, 63000, 64900, 66800, 68800, 70900],
  "11": [68900, 71000, 73100, 75300, 77600, 79900, 82300, 84800],
  "12": [79800, 82200, 84700, 87200, 89800, 92500, 95300, 98200],
  "13A": [131400, 135300, 139400, 143600, 147900, 152300, 156900, 161600],
  "14": [144200, 148500, 153000, 157600, 162300, 167200, 172200, 177400],
};

export const DOC_REQUIREMENTS = [
  {
    document: "Promotion Letter",
    stage: "Staff",
    mandatory: "Yes",
    maxSize: "5 MB",
  },
  {
    document: "Service Book",
    stage: "Staff",
    mandatory: "Yes",
    maxSize: "10 MB",
  },
  {
    document: "Physical Consent Form",
    stage: "Staff",
    mandatory: "Yes",
    maxSize: "2 MB",
  },
  {
    document: "Historical Pay Grade Details",
    stage: "Staff",
    mandatory: "No",
    maxSize: "5 MB",
  },

  {
    document: "Principal Forwarding Letter",
    stage: "Principal",
    mandatory: "Yes",
    maxSize: "2 MB",
  },
];

/** Service history used for the eligibility check (qualifying service). */
export type ServiceRow = {
  designation: string;
  from: string;
  to: string;
  qualifying: boolean;
  service: string;
};
export const SERVICE: ServiceRow[] = [
  {
    designation: "Asst. Professor L1",
    from: "01-05-2017",
    to: "30-06-2025",
    qualifying: true,
    service: "8 y 2 m",
  },
  {
    designation: "Study leave (EOL)",
    from: "01-03-2020",
    to: "31-03-2020",
    qualifying: false,
    service: "—",
  },
];

/** Arrear inputs for the logged-in staff member's promotion (effective 01-07-2025). */
export const ARREAR = {
  effective: "01-07-2025",
  oldBasic: 64900,
  newBasic: 68900,
  daPercent: 55,
};
export const ARREAR_MONTHS = [
  "Jul-2025",
  "Aug-2025",
  "Sep-2025",
  "Oct-2025",
  "Nov-2025",
  "Dec-2025",
];

/** Colleges a checker can be assigned to. */
export const COLLEGES = [
  "Rama Devi Govt. College",
  "BJB Autonomous College",
  "SCS College, Puri",
];

/** Checkers (the Administrator assigns them to colleges). */
export const CHECKERS = [
  { id: "CHK-01", name: "Sri Bikash Behera", designation: "Senior Assistant" },
  { id: "CHK-02", name: "Smt. Lipika Rath", designation: "Accounts Officer" },
  { id: "CHK-03", name: "Sri Manas Panda", designation: "Head Clerk" },
];

export interface CheckerAssignment {
  id: string;
  college: string;
  checker: string;
  remark: string;
  assignedOn: string;
  status: "Active" | "Inactive";
}

export const CHECKER_ASSIGNMENTS: CheckerAssignment[] = [
  {
    id: "ASG-001",
    college: "Rama Devi Govt. College",
    checker: "Sri Bikash Behera",
    remark: "Promotion cases",
    assignedOn: "02-12-2026",
    status: "Active",
  },
  {
    id: "ASG-002",
    college: "BJB Autonomous College",
    checker: "Smt. Lipika Rath",
    remark: "MACP cases",
    assignedOn: "05-12-2026",
    status: "Active",
  },
  {
    id: "ASG-003",
    college: "SCS College, Puri",
    checker: "Sri Manas Panda",
    remark: "Returned case re-check",
    assignedOn: "28-11-2026",
    status: "Inactive",
  },
];

export const ORDERS = [
  {
    orderNo: "PF/2025/0871",
    staff: "Anita Mohanty",
    pay: "₹64,900 · L10 C5",
    effective: "01-07-2025",
    orderDate: "20-07-2025",
    payroll: "Sent",
  },
];

export const PROCESSED = [
  {
    no: "APP-2026-00122",
    staff: "Anita Mohanty",
    action: "Forwarded",
    date: "16-07-2025",
    status: "Approved" as AppStatus,
  },
  {
    no: "APP-2026-00119",
    staff: "Pradeep Sahoo",
    action: "Returned",
    date: "29-11-2026",
    status: "Returned" as AppStatus,
  },
];
