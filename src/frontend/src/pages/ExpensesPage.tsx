import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  IndianRupee,
  MoreHorizontal,
  Plus,
  Receipt,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";

// ─── Local Data ─────────────────────────────────────────────────────────────

interface ExpenseRow {
  id: string;
  date: string;
  branch: string;
  category: string;
  description: string;
  amount: number;
  approvedBy: string;
  status: "Approved" | "Pending" | "Rejected";
}

interface SalaryRow {
  id: string;
  name: string;
  branch: string;
  role: string;
  base: number;
  allowance: number;
  total: number;
  status: "Paid" | "Pending";
}

const expenseRows: ExpenseRow[] = [
  {
    id: "e1",
    date: "Apr 14",
    branch: "Chennai Central",
    category: "Electricity",
    description: "Monthly electricity bill",
    amount: 18400,
    approvedBy: "Karthik R.",
    status: "Approved",
  },
  {
    id: "e2",
    date: "Apr 14",
    branch: "T.Nagar",
    category: "Rent",
    description: "April store rent",
    amount: 45000,
    approvedBy: "Priya S.",
    status: "Approved",
  },
  {
    id: "e3",
    date: "Apr 13",
    branch: "Velachery",
    category: "Maintenance",
    description: "AC repair and servicing",
    amount: 8500,
    approvedBy: "—",
    status: "Pending",
  },
  {
    id: "e4",
    date: "Apr 12",
    branch: "All Branches",
    category: "Supplies",
    description: "Packaging materials bulk",
    amount: 12300,
    approvedBy: "Mgr. Radha",
    status: "Approved",
  },
  {
    id: "e5",
    date: "Apr 10",
    branch: "Tambaram",
    category: "Miscellaneous",
    description: "Staff refreshments",
    amount: 2400,
    approvedBy: "Suresh V.",
    status: "Approved",
  },
  {
    id: "e6",
    date: "Apr 8",
    branch: "Anna Nagar",
    category: "Marketing",
    description: "Local newspaper ad",
    amount: 6000,
    approvedBy: "—",
    status: "Pending",
  },
  {
    id: "e7",
    date: "Apr 5",
    branch: "Chennai Central",
    category: "Electricity",
    description: "Additional unit charge",
    amount: 4200,
    approvedBy: "Karthik R.",
    status: "Approved",
  },
];

const salaryRows: SalaryRow[] = [
  {
    id: "s1",
    name: "Karthik R.",
    branch: "Chennai Central",
    role: "Branch Manager",
    base: 42000,
    allowance: 5000,
    total: 47000,
    status: "Paid",
  },
  {
    id: "s2",
    name: "Priya S.",
    branch: "T.Nagar",
    role: "Branch Manager",
    base: 40000,
    allowance: 4500,
    total: 44500,
    status: "Paid",
  },
  {
    id: "s3",
    name: "Anbu K.",
    branch: "Velachery",
    role: "Branch Manager",
    base: 38000,
    allowance: 4000,
    total: 42000,
    status: "Pending",
  },
  {
    id: "s4",
    name: "Ramkumar M.",
    branch: "Chennai Central",
    role: "Senior Staff",
    base: 28000,
    allowance: 2500,
    total: 30500,
    status: "Paid",
  },
  {
    id: "s5",
    name: "Sunita P.",
    branch: "T.Nagar",
    role: "Staff",
    base: 22000,
    allowance: 2000,
    total: 24000,
    status: "Paid",
  },
  {
    id: "s6",
    name: "Naveen K.",
    branch: "Velachery",
    role: "Store Keeper",
    base: 19500,
    allowance: 1500,
    total: 21000,
    status: "Pending",
  },
  {
    id: "s7",
    name: "Divya R.",
    branch: "T.Nagar",
    role: "Cashier",
    base: 18000,
    allowance: 1500,
    total: 19500,
    status: "Paid",
  },
  {
    id: "s8",
    name: "Rathi K.",
    branch: "Tambaram",
    role: "Sales Executive",
    base: 18500,
    allowance: 1500,
    total: 20000,
    status: "Pending",
  },
  {
    id: "s9",
    name: "Bharathi D.",
    branch: "Chennai Central",
    role: "Cashier",
    base: 19000,
    allowance: 1800,
    total: 20800,
    status: "Paid",
  },
  {
    id: "s10",
    name: "Arun S.",
    branch: "Anna Nagar",
    role: "Cashier",
    base: 17000,
    allowance: 1500,
    total: 18500,
    status: "Pending",
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

const categoryStyles: Record<string, string> = {
  Electricity: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  Rent: "bg-purple-50 text-purple-700 ring-1 ring-purple-200",
  Maintenance: "bg-orange-50 text-orange-700 ring-1 ring-orange-200",
  Supplies: "bg-teal-50 text-teal-700 ring-1 ring-teal-200",
  Marketing: "bg-accent/10 text-accent ring-1 ring-accent/30",
  Miscellaneous: "bg-muted text-muted-foreground ring-1 ring-border",
};

function CategoryPill({ label }: { label: string }) {
  const cls = categoryStyles[label] ?? categoryStyles.Miscellaneous;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        cls,
      )}
    >
      {label}
    </span>
  );
}

// ─── Summary Card ────────────────────────────────────────────────────────────

interface SummaryCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: React.ReactNode;
}

function SummaryCard({ icon, label, value, sub }: SummaryCardProps) {
  return (
    <Card className="p-5 flex items-start gap-4 shadow-subtle border border-border bg-card">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="kpi-label mb-1">{label}</p>
        <p className="text-2xl font-bold font-display text-foreground tracking-tight">
          {value}
        </p>
        {sub && <div className="mt-1.5">{sub}</div>}
      </div>
    </Card>
  );
}

// ─── Budget Progress Bar ─────────────────────────────────────────────────────

function BudgetBar({ pct }: { pct: number }) {
  const barColor =
    pct >= 90 ? "bg-red-500" : pct >= 75 ? "bg-amber-500" : "bg-emerald-500";
  return (
    <div className="mt-1 space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">Budget used</span>
        <span className="font-semibold text-foreground">{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            barColor,
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ─── Expenses Tab ────────────────────────────────────────────────────────────

function ExpensesTab() {
  return (
    <div className="space-y-5">
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        data-ocid="expenses.summary.section"
      >
        <SummaryCard
          icon={<IndianRupee size={18} />}
          label="Total Expenses This Month"
          value="₹3,42,800"
        />
        <SummaryCard
          icon={<Clock size={18} />}
          label="Pending Approvals"
          value="3"
          sub={
            <span className="text-xs text-amber-600 font-medium">
              Awaiting review
            </span>
          }
        />
        <SummaryCard
          icon={<TrendingUp size={18} />}
          label="Budget Utilization"
          value="78%"
          sub={<BudgetBar pct={78} />}
        />
      </div>

      <Card className="overflow-hidden shadow-subtle border border-border bg-card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2">
            <Receipt size={15} className="text-primary" />
            <span className="text-sm font-semibold font-display text-foreground">
              All Expenses — April 2026
            </span>
            <Badge
              variant="secondary"
              className="text-xs ml-1"
              data-ocid="expenses.table.count"
            >
              {expenseRows.length} entries
            </Badge>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {[
                  "Date",
                  "Branch",
                  "Category",
                  "Description",
                  "Amount",
                  "Approved By",
                  "Status",
                  "Actions",
                ].map((col) => (
                  <th
                    key={col}
                    className={cn(
                      "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap bg-muted/20",
                      col === "Amount" && "text-right",
                    )}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {expenseRows.map((row, idx) => (
                <tr
                  key={row.id}
                  className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                  data-ocid={`expenses.table.item.${idx + 1}`}
                >
                  <td className="px-4 py-3.5 text-muted-foreground font-mono text-xs whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-foreground whitespace-nowrap">
                    {row.branch}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <CategoryPill label={row.category} />
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground max-w-[220px]">
                    <span className="line-clamp-1">{row.description}</span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold font-mono text-foreground whitespace-nowrap">
                    {fmt(row.amount)}
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap text-sm">
                    {row.approvedBy === "—" ? (
                      <span className="italic text-muted-foreground/50 text-xs">
                        Not yet
                      </span>
                    ) : (
                      row.approvedBy
                    )}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {row.status === "Approved" && (
                      <StatusBadge variant="success" dot>
                        Approved
                      </StatusBadge>
                    )}
                    {row.status === "Pending" && (
                      <StatusBadge variant="warning" dot>
                        Pending
                      </StatusBadge>
                    )}
                    {row.status === "Rejected" && (
                      <StatusBadge variant="danger" dot>
                        Rejected
                      </StatusBadge>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="View"
                        className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        type="button"
                        aria-label="More"
                        className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      >
                        <MoreHorizontal size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 bg-muted/30 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Showing {expenseRows.length} records
          </span>
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-xs text-muted-foreground">Month Total:</span>
            <span className="font-display text-base font-semibold text-accent">
              ₹3,42,800
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── Salaries Tab ────────────────────────────────────────────────────────────

function SalariesTab() {
  const { currentRole } = useApp();
  const isAccounting = currentRole === "accounting";

  return (
    <div className="space-y-5">
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        data-ocid="salaries.summary.section"
      >
        <SummaryCard
          icon={<IndianRupee size={18} />}
          label="Total Salary This Month"
          value="₹4,23,000"
        />
        <SummaryCard
          icon={<Users size={18} />}
          label="Staff Count"
          value="39"
          sub={
            <span className="text-xs text-muted-foreground">
              Across all branches
            </span>
          }
        />
        <SummaryCard
          icon={<Calendar size={18} />}
          label="Next Payout"
          value="April 30, 2026"
          sub={
            <span className="text-xs text-muted-foreground font-medium">
              In 16 days
            </span>
          }
        />
      </div>

      <Card className="overflow-hidden shadow-subtle border border-border bg-card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2">
            <Users size={15} className="text-primary" />
            <span className="text-sm font-semibold font-display text-foreground">
              Salary Register — April 2026
            </span>
            <Badge variant="secondary" className="text-xs ml-1">
              {salaryRows.length} staff
            </Badge>
          </div>
          {isAccounting && (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              data-ocid="salaries.mark_all_paid_button"
            >
              <CheckCircle2 size={14} />
              Mark All Paid
            </Button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {[
                  "Staff Name",
                  "Branch",
                  "Role",
                  "Base Salary",
                  "Allowance",
                  "Total",
                  "Status",
                  "Actions",
                ].map((col) => (
                  <th
                    key={col}
                    className={cn(
                      "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap bg-muted/20",
                      (col === "Base Salary" ||
                        col === "Allowance" ||
                        col === "Total") &&
                        "text-right",
                    )}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {salaryRows.map((row, idx) => (
                <tr
                  key={row.id}
                  className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                  data-ocid={`salaries.table.item.${idx + 1}`}
                >
                  <td className="px-4 py-3.5 font-semibold text-foreground whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">
                    {row.branch}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className="text-xs font-medium text-foreground bg-muted px-2.5 py-1 rounded-full">
                      {row.role}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-muted-foreground whitespace-nowrap">
                    {fmt(row.base)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-muted-foreground whitespace-nowrap">
                    +{fmt(row.allowance)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold font-mono text-foreground whitespace-nowrap">
                    {fmt(row.total)}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {row.status === "Paid" ? (
                      <StatusBadge variant="success" dot>
                        Paid
                      </StatusBadge>
                    ) : (
                      <StatusBadge variant="warning" dot>
                        Pending
                      </StatusBadge>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="View"
                        className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      >
                        <Eye size={13} />
                      </button>
                      {isAccounting && row.status === "Pending" && (
                        <button
                          type="button"
                          aria-label="Mark paid"
                          className="p-1.5 rounded-md hover:bg-emerald-50 transition-colors text-muted-foreground hover:text-emerald-700"
                          data-ocid={`salaries.mark_paid_button.${idx + 1}`}
                        >
                          <CheckCircle2 size={13} />
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label="More"
                        className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      >
                        <MoreHorizontal size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 bg-muted/30 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Showing {salaryRows.length} of 39 staff
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">
              Payroll Total:
            </span>
            <span className="font-display text-base font-semibold text-accent">
              ₹4,23,000
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

type ActiveTab = "expenses" | "salaries";

export default function ExpensesPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("expenses");

  return (
    <div className="min-h-full bg-background" data-ocid="expenses.page">
      {/* Header area */}
      <div className="px-6 pt-6 pb-0">
        <PageHeader
          title="Expenses & Salaries"
          subtitle="Financial Outflows — April 2026"
          action={
            <Button
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle transition-smooth"
              data-ocid="expenses.add_expense_button"
            >
              <Plus size={16} />
              Add Expense
            </Button>
          }
        />

        {/* Tab bar */}
        <div
          role="tablist"
          className="flex items-end gap-0 mt-2 border-b border-border"
          data-ocid="expenses.tabs"
        >
          {(["expenses", "salaries"] as ActiveTab[]).map((tab) => {
            const labels: Record<ActiveTab, string> = {
              expenses: "Expenses",
              salaries: "Salaries",
            };
            const active = activeTab === tab;
            return (
              <button
                type="button"
                key={tab}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                data-ocid={`expenses.tab.${tab}`}
                className={cn(
                  "relative px-5 py-3 text-sm font-semibold font-display tracking-wide transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-t-md",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {labels[tab]}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full transition-all duration-200",
                    active ? "bg-accent opacity-100" : "opacity-0",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content */}
      <div className="px-6 py-5">
        {activeTab === "expenses" ? <ExpensesTab /> : <SalariesTab />}
      </div>
    </div>
  );
}
