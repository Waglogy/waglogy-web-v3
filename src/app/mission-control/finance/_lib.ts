export type AccountType = "asset" | "liability" | "equity" | "income" | "expense";

export interface Account {
  _id: string;
  code: string;
  name: string;
  type: AccountType;
  normalBalance: "debit" | "credit";
  category?: string;
  isPaymentAccount: boolean;
  description?: string;
  isActive: boolean;
  isSystem: boolean;
}

export interface JournalLine {
  account: string;
  code: string;
  name: string;
  type: AccountType;
  debit: number;
  credit: number;
}

export interface JournalEntry {
  _id: string;
  entryNo: string;
  date: string;
  description: string;
  reference?: string;
  party?: { name?: string; type?: string };
  source: "payment" | "manual" | "opening";
  direction?: "in" | "out";
  method?: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  status: "posted" | "void";
  createdAt: string;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function fmtINR(n: number): string {
  return inr.format(n || 0);
}

export const ACCOUNT_TYPES: AccountType[] = ["asset", "liability", "equity", "income", "expense"];
