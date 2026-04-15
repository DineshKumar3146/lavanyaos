import { c as createLucideIcon, u as useApp, a as useNavigate, i as inventoryItems, j as jsxRuntimeExports, U as Users, r as reactExports } from "./index-DDFs9Xuz.js";
import { B as Badge } from "./badge-CTzbAheo.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-1uy-ZOLE.js";
import { P as PageHeader } from "./PageHeader-DVJGM5Sm.js";
import { S as StatusBadge } from "./StatusBadge-DY0zgroh.js";
import { P as Plus } from "./plus-XDia-5Bk.js";
import { B as Building2 } from "./building-2-Dh4-n0nF.js";
import { W as Wallet } from "./wallet-B-Yd6KqW.js";
import { T as TrendingUp } from "./trending-up-DxtniIWw.js";
import { Z as Zap } from "./zap-BQ016YWK.js";
import { T as TriangleAlert } from "./triangle-alert-B8DqTSQI.js";
import { C as Clock } from "./clock-pQaG3noI.js";
import { C as ChevronRight } from "./chevron-right-CNkg0XHh.js";
import { A as ArrowDown } from "./arrow-down-DEshlWkG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
];
const ArrowUp = createLucideIcon("arrow-up", __iconNode);
const branchDetails = [
  {
    id: "b1",
    code: "HC-001",
    name: "Chennai Central",
    location: "Central Station, Chennai",
    manager: "Karthik R.",
    revenue: 234560,
    billsToday: 143,
    staff: 8,
    isOperational: true,
    stockAlerts: 0,
    lastActivity: "Today, 11:42 AM",
    paymentMix: { cash: 28, upi: 54, card: 18 }
  },
  {
    id: "b2",
    code: "TN-001",
    name: "T. Nagar",
    location: "Usman Road, T. Nagar",
    manager: "Priya S.",
    revenue: 189340,
    billsToday: 118,
    staff: 7,
    isOperational: true,
    stockAlerts: 0,
    lastActivity: "Today, 11:39 AM",
    paymentMix: { cash: 32, upi: 48, card: 20 }
  },
  {
    id: "b3",
    code: "VL-001",
    name: "Velachery",
    location: "Grand Mall, Velachery",
    manager: "Anbu K.",
    revenue: 156780,
    billsToday: 98,
    staff: 6,
    isOperational: true,
    stockAlerts: 2,
    lastActivity: "Today, 11:28 AM",
    paymentMix: { cash: 40, upi: 42, card: 18 }
  },
  {
    id: "b4",
    code: "ML-001",
    name: "Mylapore",
    location: "Kapaleeshwarar Street",
    manager: "Radha M.",
    revenue: 143220,
    billsToday: 89,
    staff: 7,
    isOperational: true,
    stockAlerts: 0,
    lastActivity: "Today, 11:18 AM",
    paymentMix: { cash: 35, upi: 45, card: 20 }
  },
  {
    id: "b5",
    code: "TB-001",
    name: "Tambaram",
    location: "GST Road, Tambaram",
    manager: "Suresh V.",
    revenue: 98450,
    billsToday: 62,
    staff: 5,
    isOperational: true,
    stockAlerts: 0,
    lastActivity: "Today, 10:54 AM",
    paymentMix: { cash: 45, upi: 38, card: 17 }
  },
  {
    id: "b6",
    code: "AN-001",
    name: "Anna Nagar",
    location: "2nd Avenue, Anna Nagar",
    manager: "Deepa N.",
    revenue: 112890,
    billsToday: 71,
    staff: 6,
    isOperational: true,
    stockAlerts: 1,
    lastActivity: "Today, 11:05 AM",
    paymentMix: { cash: 38, upi: 46, card: 16 }
  }
];
const TOTAL_BRANCHES = 6;
const TOTAL_STAFF = 43;
const TODAYS_BILLS = 847;
const OPERATIONAL = 6;
const topRevenue = Math.max(...branchDetails.map((b) => b.revenue));
function KpiBox({ icon, label, value, accent }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-subtle px-4 py-3.5 flex items-center gap-3 min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${accent ? "bg-accent/12" : "bg-primary/8"}`,
        children: icon
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider leading-none mb-1 truncate", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `text-lg font-bold font-display leading-none truncate ${accent ? "text-accent" : "text-foreground"}`,
          children: value
        }
      )
    ] })
  ] });
}
function BranchCard({
  branch,
  rank,
  onViewDetails
}) {
  const barPct = Math.round(branch.revenue / topRevenue * 100);
  const hasAlerts = branch.stockAlerts > 0;
  const initials = branch.manager.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const avgBill = branch.billsToday > 0 ? Math.round(branch.revenue / branch.billsToday) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl border border-border shadow-subtle hover:shadow-elevated transition-smooth flex flex-col",
      "data-ocid": `branches.branch_card.item.${rank}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-5 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-primary text-base leading-tight truncate", children: branch.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: branch.location })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold text-[10px] px-2 py-0.5", children: branch.code }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-primary", children: initials }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground font-medium truncate flex-1", children: branch.manager }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "success", dot: true, children: branch.isOperational ? "Operational" : "Inactive" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 divide-x divide-border/60 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pr-3 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1", children: "Revenue" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-accent font-display", children: [
                "₹",
                (branch.revenue / 1e3).toFixed(0),
                "K"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1", children: "Bills Today" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground font-display", children: branch.billsToday })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pl-3 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1", children: "Staff" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground font-display", children: branch.staff })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "vs. top branch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-semibold text-accent", children: [
                barPct,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full bg-accent transition-all duration-500",
                style: { width: `${barPct}%` }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-muted-foreground", children: [
            "Avg. bill value:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
              "₹",
              avgBill.toLocaleString("en-IN")
            ] })
          ] })
        ] }),
        hasAlerts && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-5 mb-3 flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5 text-red-500 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-red-600", children: [
            branch.stockAlerts,
            " Low Stock",
            " ",
            branch.stockAlerts === 1 ? "Item" : "Items"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto border-t border-border/60 px-5 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px]", children: branch.lastActivity })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => onViewDetails(branch.id),
              className: "text-xs font-semibold text-accent hover:text-accent/80 flex items-center gap-0.5 transition-smooth",
              "data-ocid": `branches.view_details.item.${rank}`,
              children: [
                "View Details",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function PerformanceTable() {
  const [sortKey, setSortKey] = reactExports.useState("revenue");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => d === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };
  const sorted = [...branchDetails].sort((a, b) => {
    const getVal = (x) => {
      if (sortKey === "name") return x.name;
      if (sortKey === "avgBill")
        return x.billsToday > 0 ? x.revenue / x.billsToday : 0;
      return x[sortKey];
    };
    const av = getVal(a);
    const bv = getVal(b);
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return sortDir === "asc" ? cmp : -cmp;
  });
  const SortIcon = ({ col }) => {
    if (sortKey !== col)
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "w-3 h-3 text-muted-foreground/50" });
    return sortDir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "w-3 h-3 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3 h-3 text-accent" });
  };
  const SortTh = ({
    col,
    children,
    right
  }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    TableHead,
    {
      className: `cursor-pointer select-none hover:text-foreground transition-smooth whitespace-nowrap ${right ? "text-right" : ""}`,
      onClick: () => handleSort(col),
      "data-ocid": `branches.table_sort.${col}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col })
      ] })
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-subtle overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-accent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "Branch Performance Comparison" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-8 text-center text-muted-foreground/60", children: "#" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { col: "name", children: "Branch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { col: "revenue", right: true, children: "Revenue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { col: "billsToday", right: true, children: "Bills Today" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { col: "avgBill", right: true, children: "Avg. Bill" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SortTh, { col: "staff", right: true, children: "Staff" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Payment Mix" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: sorted.map((b, idx) => {
        const avgBill = b.billsToday > 0 ? Math.round(b.revenue / b.billsToday) : 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            className: "hover:bg-muted/20 transition-smooth",
            "data-ocid": `branches.perf_table.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-center text-xs text-muted-foreground font-medium w-8", children: idx + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm font-display", children: b.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                  b.code,
                  " · ",
                  b.manager
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-accent font-display", children: [
                "₹",
                b.revenue.toLocaleString("en-IN")
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: b.billsToday }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground", children: [
                "₹",
                avgBill.toLocaleString("en-IN")
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: b.staff }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentMixBar, { mix: b.paymentMix }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: b.stockAlerts > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "success", dot: true, children: "Active" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "destructive",
                    className: "text-[10px] px-1.5 py-0.5 h-auto",
                    children: [
                      b.stockAlerts,
                      " alert",
                      b.stockAlerts > 1 ? "s" : ""
                    ]
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "success", dot: true, children: "Operational" }) })
            ]
          },
          b.id
        );
      }) })
    ] }) })
  ] });
}
function PaymentMixBar({
  mix
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-[120px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 h-2 rounded-full overflow-hidden flex gap-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-primary h-full rounded-l-full",
          style: { width: `${mix.cash}%` },
          title: `Cash ${mix.cash}%`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-accent h-full",
          style: { width: `${mix.upi}%` },
          title: `UPI ${mix.upi}%`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-primary/40 h-full rounded-r-full",
          style: { width: `${mix.card}%` },
          title: `Card ${mix.card}%`
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground whitespace-nowrap", children: [
      mix.cash,
      "% / ",
      mix.upi,
      "% / ",
      mix.card,
      "%"
    ] })
  ] });
}
function BranchesPage() {
  const { currentRole } = useApp();
  const navigate = useNavigate();
  const isSuperAdmin = currentRole === "super_admin";
  const visibleBranches = currentRole === "branch_manager" ? branchDetails.slice(0, 1) : branchDetails;
  const totalAlerts = branchDetails.reduce((s, b) => s + b.stockAlerts, 0);
  const liveAlerts = inventoryItems.filter(
    (i) => i.status === "low_stock" || i.status === "out_of_stock"
  ).length;
  const handleViewDetails = (id) => {
    navigate({ to: "/branches/$branchId", params: { branchId: id } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "branches.page", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Branch Overview",
        subtitle: "Performance across all locations",
        action: isSuperAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle gap-1.5",
            "data-ocid": "branches.add_branch_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add Branch"
            ]
          }
        ) : void 0
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3",
        "data-ocid": "branches.kpi_strip",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiBox,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-primary" }),
              label: "Total Branches",
              value: String(TOTAL_BRANCHES)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiBox,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 text-primary" }),
              label: "Total Staff",
              value: String(TOTAL_STAFF)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiBox,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-accent" }),
              label: "Monthly Revenue",
              value: "₹9,34,240",
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiBox,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-accent" }),
              label: "Today's Bills",
              value: String(TODAYS_BILLS),
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiBox,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-primary" }),
              label: "Avg Rev / Branch",
              value: "₹1,55,707"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiBox,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full bg-emerald-500 flex-shrink-0 inline-block" }),
              label: "Operational",
              value: `${OPERATIONAL}/${TOTAL_BRANCHES}`
            }
          )
        ]
      }
    ),
    totalAlerts > 0 && isSuperAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-5 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-amber-600 flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-amber-800", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
          liveAlerts,
          " inventory alerts"
        ] }),
        " ",
        "across branches require attention."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "ml-auto text-xs font-semibold text-amber-700 hover:text-amber-900 transition-smooth whitespace-nowrap",
          children: "View Inventory →"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: visibleBranches.map((branch, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      BranchCard,
      {
        branch,
        rank: idx + 1,
        onViewDetails: handleViewDetails
      },
      branch.id
    )) }),
    isSuperAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(PerformanceTable, {})
  ] });
}
export {
  BranchesPage as default
};
