import { c as createLucideIcon, j as jsxRuntimeExports, k as cn, r as reactExports, R as Receipt, u as useApp, U as Users } from "./index-DDFs9Xuz.js";
import { P as PageHeader } from "./PageHeader-DVJGM5Sm.js";
import { S as StatusBadge } from "./StatusBadge-DY0zgroh.js";
import { B as Badge } from "./badge-CTzbAheo.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { P as Plus } from "./plus-XDia-5Bk.js";
import { I as IndianRupee } from "./indian-rupee-xIj_iVov.js";
import { C as Clock } from "./clock-pQaG3noI.js";
import { T as TrendingUp } from "./trending-up-DxtniIWw.js";
import { E as Eye } from "./eye-C9y5plcr.js";
import { C as Calendar } from "./calendar--HycYNLc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
];
const Ellipsis = createLucideIcon("ellipsis", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
const expenseRows = [
  {
    id: "e1",
    date: "Apr 14",
    branch: "Chennai Central",
    category: "Electricity",
    description: "Monthly electricity bill",
    amount: 18400,
    approvedBy: "Karthik R.",
    status: "Approved"
  },
  {
    id: "e2",
    date: "Apr 14",
    branch: "T.Nagar",
    category: "Rent",
    description: "April store rent",
    amount: 45e3,
    approvedBy: "Priya S.",
    status: "Approved"
  },
  {
    id: "e3",
    date: "Apr 13",
    branch: "Velachery",
    category: "Maintenance",
    description: "AC repair and servicing",
    amount: 8500,
    approvedBy: "—",
    status: "Pending"
  },
  {
    id: "e4",
    date: "Apr 12",
    branch: "All Branches",
    category: "Supplies",
    description: "Packaging materials bulk",
    amount: 12300,
    approvedBy: "Mgr. Radha",
    status: "Approved"
  },
  {
    id: "e5",
    date: "Apr 10",
    branch: "Tambaram",
    category: "Miscellaneous",
    description: "Staff refreshments",
    amount: 2400,
    approvedBy: "Suresh V.",
    status: "Approved"
  },
  {
    id: "e6",
    date: "Apr 8",
    branch: "Anna Nagar",
    category: "Marketing",
    description: "Local newspaper ad",
    amount: 6e3,
    approvedBy: "—",
    status: "Pending"
  },
  {
    id: "e7",
    date: "Apr 5",
    branch: "Chennai Central",
    category: "Electricity",
    description: "Additional unit charge",
    amount: 4200,
    approvedBy: "Karthik R.",
    status: "Approved"
  }
];
const salaryRows = [
  {
    id: "s1",
    name: "Karthik R.",
    branch: "Chennai Central",
    role: "Branch Manager",
    base: 42e3,
    allowance: 5e3,
    total: 47e3,
    status: "Paid"
  },
  {
    id: "s2",
    name: "Priya S.",
    branch: "T.Nagar",
    role: "Branch Manager",
    base: 4e4,
    allowance: 4500,
    total: 44500,
    status: "Paid"
  },
  {
    id: "s3",
    name: "Anbu K.",
    branch: "Velachery",
    role: "Branch Manager",
    base: 38e3,
    allowance: 4e3,
    total: 42e3,
    status: "Pending"
  },
  {
    id: "s4",
    name: "Ramkumar M.",
    branch: "Chennai Central",
    role: "Senior Staff",
    base: 28e3,
    allowance: 2500,
    total: 30500,
    status: "Paid"
  },
  {
    id: "s5",
    name: "Sunita P.",
    branch: "T.Nagar",
    role: "Staff",
    base: 22e3,
    allowance: 2e3,
    total: 24e3,
    status: "Paid"
  },
  {
    id: "s6",
    name: "Naveen K.",
    branch: "Velachery",
    role: "Store Keeper",
    base: 19500,
    allowance: 1500,
    total: 21e3,
    status: "Pending"
  },
  {
    id: "s7",
    name: "Divya R.",
    branch: "T.Nagar",
    role: "Cashier",
    base: 18e3,
    allowance: 1500,
    total: 19500,
    status: "Paid"
  },
  {
    id: "s8",
    name: "Rathi K.",
    branch: "Tambaram",
    role: "Sales Executive",
    base: 18500,
    allowance: 1500,
    total: 2e4,
    status: "Pending"
  },
  {
    id: "s9",
    name: "Bharathi D.",
    branch: "Chennai Central",
    role: "Cashier",
    base: 19e3,
    allowance: 1800,
    total: 20800,
    status: "Paid"
  },
  {
    id: "s10",
    name: "Arun S.",
    branch: "Anna Nagar",
    role: "Cashier",
    base: 17e3,
    allowance: 1500,
    total: 18500,
    status: "Pending"
  }
];
function fmt(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}
const categoryStyles = {
  Electricity: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  Rent: "bg-purple-50 text-purple-700 ring-1 ring-purple-200",
  Maintenance: "bg-orange-50 text-orange-700 ring-1 ring-orange-200",
  Supplies: "bg-teal-50 text-teal-700 ring-1 ring-teal-200",
  Marketing: "bg-accent/10 text-accent ring-1 ring-accent/30",
  Miscellaneous: "bg-muted text-muted-foreground ring-1 ring-border"
};
function CategoryPill({ label }) {
  const cls = categoryStyles[label] ?? categoryStyles.Miscellaneous;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        cls
      ),
      children: label
    }
  );
}
function SummaryCard({ icon, label, value, sub }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5 flex items-start gap-4 shadow-subtle border border-border bg-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kpi-label mb-1", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground tracking-tight", children: value }),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5", children: sub })
    ] })
  ] });
}
function BudgetBar({ pct }) {
  const barColor = pct >= 90 ? "bg-red-500" : pct >= 75 ? "bg-amber-500" : "bg-emerald-500";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Budget used" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
        pct,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "h-full rounded-full transition-all duration-500",
          barColor
        ),
        style: { width: `${pct}%` }
      }
    ) })
  ] });
}
function ExpensesTab() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
        "data-ocid": "expenses.summary.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 18 }),
              label: "Total Expenses This Month",
              value: "₹3,42,800"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18 }),
              label: "Pending Approvals",
              value: "3",
              sub: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-amber-600 font-medium", children: "Awaiting review" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 18 }),
              label: "Budget Utilization",
              value: "78%",
              sub: /* @__PURE__ */ jsxRuntimeExports.jsx(BudgetBar, { pct: 78 })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden shadow-subtle border border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { size: 15, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold font-display text-foreground", children: "All Expenses — April 2026" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "text-xs ml-1",
            "data-ocid": "expenses.table.count",
            children: [
              expenseRows.length,
              " entries"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [
          "Date",
          "Branch",
          "Category",
          "Description",
          "Amount",
          "Approved By",
          "Status",
          "Actions"
        ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: cn(
              "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap bg-muted/20",
              col === "Amount" && "text-right"
            ),
            children: col
          },
          col
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: expenseRows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
            "data-ocid": `expenses.table.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground font-mono text-xs whitespace-nowrap", children: row.date }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-medium text-foreground whitespace-nowrap", children: row.branch }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryPill, { label: row.category }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground max-w-[220px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: row.description }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right font-semibold font-mono text-foreground whitespace-nowrap", children: fmt(row.amount) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground whitespace-nowrap text-sm", children: row.approvedBy === "—" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-muted-foreground/50 text-xs", children: "Not yet" }) : row.approvedBy }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 whitespace-nowrap", children: [
                row.status === "Approved" && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "success", dot: true, children: "Approved" }),
                row.status === "Pending" && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "warning", dot: true, children: "Pending" }),
                row.status === "Rejected" && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "danger", dot: true, children: "Rejected" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "View",
                    className: "p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 13 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "More",
                    className: "p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { size: 13 })
                  }
                )
              ] }) })
            ]
          },
          row.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3.5 bg-muted/30 border-t border-border flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Showing ",
          expenseRows.length,
          " records"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Month Total:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-base font-semibold text-accent", children: "₹3,42,800" })
        ] })
      ] })
    ] })
  ] });
}
function SalariesTab() {
  const { currentRole } = useApp();
  const isAccounting = currentRole === "accounting";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
        "data-ocid": "salaries.summary.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 18 }),
              label: "Total Salary This Month",
              value: "₹4,23,000"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18 }),
              label: "Staff Count",
              value: "39",
              sub: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Across all branches" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 18 }),
              label: "Next Payout",
              value: "April 30, 2026",
              sub: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "In 16 days" })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden shadow-subtle border border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 15, className: "text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold font-display text-foreground", children: "Salary Register — April 2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs ml-1", children: [
            salaryRows.length,
            " staff"
          ] })
        ] }),
        isAccounting && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth",
            "data-ocid": "salaries.mark_all_paid_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14 }),
              "Mark All Paid"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [
          "Staff Name",
          "Branch",
          "Role",
          "Base Salary",
          "Allowance",
          "Total",
          "Status",
          "Actions"
        ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: cn(
              "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap bg-muted/20",
              (col === "Base Salary" || col === "Allowance" || col === "Total") && "text-right"
            ),
            children: col
          },
          col
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: salaryRows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
            "data-ocid": `salaries.table.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-semibold text-foreground whitespace-nowrap", children: row.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground whitespace-nowrap", children: row.branch }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground bg-muted px-2.5 py-1 rounded-full", children: row.role }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right font-mono text-muted-foreground whitespace-nowrap", children: fmt(row.base) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 text-right font-mono text-muted-foreground whitespace-nowrap", children: [
                "+",
                fmt(row.allowance)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right font-semibold font-mono text-foreground whitespace-nowrap", children: fmt(row.total) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 whitespace-nowrap", children: row.status === "Paid" ? /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "success", dot: true, children: "Paid" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "warning", dot: true, children: "Pending" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "View",
                    className: "p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 13 })
                  }
                ),
                isAccounting && row.status === "Pending" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Mark paid",
                    className: "p-1.5 rounded-md hover:bg-emerald-50 transition-colors text-muted-foreground hover:text-emerald-700",
                    "data-ocid": `salaries.mark_paid_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 13 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "More",
                    className: "p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { size: 13 })
                  }
                )
              ] }) })
            ]
          },
          row.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3.5 bg-muted/30 border-t border-border flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Showing ",
          salaryRows.length,
          " of 39 staff"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Payroll Total:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-base font-semibold text-accent", children: "₹4,23,000" })
        ] })
      ] })
    ] })
  ] });
}
function ExpensesPage() {
  const [activeTab, setActiveTab] = reactExports.useState("expenses");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full bg-background", "data-ocid": "expenses.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pt-6 pb-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PageHeader,
        {
          title: "Expenses & Salaries",
          subtitle: "Financial Outflows — April 2026",
          action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle transition-smooth",
              "data-ocid": "expenses.add_expense_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
                "Add Expense"
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          role: "tablist",
          className: "flex items-end gap-0 mt-2 border-b border-border",
          "data-ocid": "expenses.tabs",
          children: ["expenses", "salaries"].map((tab) => {
            const labels = {
              expenses: "Expenses",
              salaries: "Salaries"
            };
            const active = activeTab === tab;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": active,
                onClick: () => setActiveTab(tab),
                "data-ocid": `expenses.tab.${tab}`,
                className: cn(
                  "relative px-5 py-3 text-sm font-semibold font-display tracking-wide transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-t-md",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                ),
                children: [
                  labels[tab],
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full transition-all duration-200",
                        active ? "bg-accent opacity-100" : "opacity-0"
                      )
                    }
                  )
                ]
              },
              tab
            );
          })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5", children: activeTab === "expenses" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ExpensesTab, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(SalariesTab, {}) })
  ] });
}
export {
  ExpensesPage as default
};
