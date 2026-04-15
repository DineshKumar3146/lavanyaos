import { c as createLucideIcon, d as useParams, a as useNavigate, b as branches, j as jsxRuntimeExports, e as bills, i as inventoryItems, U as Users, R as Receipt, F as FileText, P as Package } from "./index-DDFs9Xuz.js";
import { B as Badge } from "./badge-CTzbAheo.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-1uy-ZOLE.js";
import { S as StatusBadge } from "./StatusBadge-DY0zgroh.js";
import { B as Building2 } from "./building-2-Dh4-n0nF.js";
import { M as MapPin } from "./map-pin-B6N6VB1m.js";
import { I as IndianRupee } from "./indian-rupee-xIj_iVov.js";
import { W as Wallet } from "./wallet-B-Yd6KqW.js";
import { T as TriangleAlert } from "./triangle-alert-B8DqTSQI.js";
import { R as ResponsiveContainer, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, A as Area, P as PieChart, c as Pie, b as Cell, e as Label, B as BarChart, L as Legend, a as Bar } from "./PieChart-DiLNyjd3.js";
import { C as ComposedChart, L as Line } from "./ComposedChart-Ce8dJU4w.js";
import { C as CreditCard } from "./credit-card-DUuNCt0_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
const MAROON = "#7B1C2E";
const GOLD = "#C9963A";
const BROWN = "#8B7355";
const LIGHT_GOLD = "#D4A76A";
const BRANCH_TRENDS = {
  b1: [
    { date: "Apr 1", revenue: 14200 },
    { date: "Apr 2", revenue: 17800 },
    { date: "Apr 3", revenue: 15600 },
    { date: "Apr 4", revenue: 21200 },
    { date: "Apr 5", revenue: 18900 },
    { date: "Apr 6", revenue: 24300 },
    { date: "Apr 7", revenue: 22100 },
    { date: "Apr 8", revenue: 16800 },
    { date: "Apr 9", revenue: 25600 },
    { date: "Apr 10", revenue: 19400 },
    { date: "Apr 11", revenue: 28700 },
    { date: "Apr 12", revenue: 23800 },
    { date: "Apr 13", revenue: 26200 },
    { date: "Apr 14", revenue: 31800 }
  ],
  b2: [
    { date: "Apr 1", revenue: 10400 },
    { date: "Apr 2", revenue: 13800 },
    { date: "Apr 3", revenue: 12200 },
    { date: "Apr 4", revenue: 16400 },
    { date: "Apr 5", revenue: 14800 },
    { date: "Apr 6", revenue: 18200 },
    { date: "Apr 7", revenue: 16900 },
    { date: "Apr 8", revenue: 12600 },
    { date: "Apr 9", revenue: 19800 },
    { date: "Apr 10", revenue: 15200 },
    { date: "Apr 11", revenue: 22100 },
    { date: "Apr 12", revenue: 18700 },
    { date: "Apr 13", revenue: 20300 },
    { date: "Apr 14", revenue: 25600 }
  ],
  b3: [
    { date: "Apr 1", revenue: 8200 },
    { date: "Apr 2", revenue: 11400 },
    { date: "Apr 3", revenue: 9800 },
    { date: "Apr 4", revenue: 13600 },
    { date: "Apr 5", revenue: 11200 },
    { date: "Apr 6", revenue: 15800 },
    { date: "Apr 7", revenue: 13400 },
    { date: "Apr 8", revenue: 10200 },
    { date: "Apr 9", revenue: 16400 },
    { date: "Apr 10", revenue: 12400 },
    { date: "Apr 11", revenue: 18200 },
    { date: "Apr 12", revenue: 15600 },
    { date: "Apr 13", revenue: 17200 },
    { date: "Apr 14", revenue: 21200 }
  ],
  b4: [
    { date: "Apr 1", revenue: 7800 },
    { date: "Apr 2", revenue: 10200 },
    { date: "Apr 3", revenue: 8900 },
    { date: "Apr 4", revenue: 12100 },
    { date: "Apr 5", revenue: 10600 },
    { date: "Apr 6", revenue: 14200 },
    { date: "Apr 7", revenue: 12800 },
    { date: "Apr 8", revenue: 9400 },
    { date: "Apr 9", revenue: 15200 },
    { date: "Apr 10", revenue: 11800 },
    { date: "Apr 11", revenue: 17600 },
    { date: "Apr 12", revenue: 14200 },
    { date: "Apr 13", revenue: 15900 },
    { date: "Apr 14", revenue: 19200 }
  ],
  b5: [
    { date: "Apr 1", revenue: 5400 },
    { date: "Apr 2", revenue: 7200 },
    { date: "Apr 3", revenue: 6100 },
    { date: "Apr 4", revenue: 8400 },
    { date: "Apr 5", revenue: 7200 },
    { date: "Apr 6", revenue: 9800 },
    { date: "Apr 7", revenue: 8200 },
    { date: "Apr 8", revenue: 6100 },
    { date: "Apr 9", revenue: 10200 },
    { date: "Apr 10", revenue: 7800 },
    { date: "Apr 11", revenue: 11600 },
    { date: "Apr 12", revenue: 9400 },
    { date: "Apr 13", revenue: 10800 },
    { date: "Apr 14", revenue: 13200 }
  ],
  b6: [
    { date: "Apr 1", revenue: 6200 },
    { date: "Apr 2", revenue: 8400 },
    { date: "Apr 3", revenue: 7100 },
    { date: "Apr 4", revenue: 9600 },
    { date: "Apr 5", revenue: 8400 },
    { date: "Apr 6", revenue: 11200 },
    { date: "Apr 7", revenue: 9800 },
    { date: "Apr 8", revenue: 7200 },
    { date: "Apr 9", revenue: 12400 },
    { date: "Apr 10", revenue: 9200 },
    { date: "Apr 11", revenue: 13800 },
    { date: "Apr 12", revenue: 11200 },
    { date: "Apr 13", revenue: 12600 },
    { date: "Apr 14", revenue: 15600 }
  ]
};
const BRANCH_DISPLAY = {
  b1: {
    staff: 8,
    billsToday: 143,
    revenue: 234560,
    paymentMix: { cash: 28, upi: 54, card: 14, credit: 4 }
  },
  b2: {
    staff: 7,
    billsToday: 118,
    revenue: 189340,
    paymentMix: { cash: 32, upi: 48, card: 16, credit: 4 }
  },
  b3: {
    staff: 6,
    billsToday: 98,
    revenue: 156780,
    paymentMix: { cash: 40, upi: 42, card: 14, credit: 4 }
  },
  b4: {
    staff: 7,
    billsToday: 89,
    revenue: 143220,
    paymentMix: { cash: 35, upi: 45, card: 16, credit: 4 }
  },
  b5: {
    staff: 5,
    billsToday: 62,
    revenue: 98450,
    paymentMix: { cash: 45, upi: 38, card: 13, credit: 4 }
  },
  b6: {
    staff: 6,
    billsToday: 71,
    revenue: 112890,
    paymentMix: { cash: 38, upi: 46, card: 12, credit: 4 }
  }
};
function fmt(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}
function fmtK(n) {
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)}L`;
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(0)}K`;
  return `₹${n}`;
}
function MetricCard({
  icon,
  label,
  value,
  sub,
  accent,
  alert
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `bg-card rounded-xl border shadow-subtle px-4 py-4 flex items-start gap-3 ${alert ? "border-red-200 bg-red-50/40" : "border-border"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${alert ? "bg-red-100" : accent ? "bg-accent/12" : "bg-primary/8"}`,
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider leading-none mb-1.5", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-xl font-bold font-display leading-none ${alert ? "text-red-600" : accent ? "text-accent" : "text-foreground"}`,
              children: value
            }
          ),
          sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1 truncate", children: sub })
        ] })
      ]
    }
  );
}
function SectionCard({
  title,
  subtitle,
  right,
  children,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl border border-border shadow-subtle p-5",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: title }),
            subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: subtitle })
          ] }),
          right
        ] }),
        children
      ]
    }
  );
}
function TrendTooltip({ active, payload, label }) {
  var _a;
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  const val = ((_a = payload[0]) == null ? void 0 : _a.value) ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg shadow-elevated p-3 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1 font-display", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-mono font-bold", children: fmt(val) })
  ] });
}
function BarTooltip({ active, payload, label }) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[150px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1 font-display truncate max-w-[160px]", children: label }),
    payload.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: p.color }, className: "font-medium", children: p.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
        p.value,
        " units"
      ] })
    ] }, p.name))
  ] });
}
function PaymentBadge({ mode }) {
  const map = {
    Cash: "bg-primary/10 text-primary",
    UPI: "bg-accent/10 text-accent",
    Card: "bg-blue-50 text-blue-700",
    Credit: "bg-purple-50 text-purple-700"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `text-[10px] font-semibold px-2 py-0.5 rounded-full ${map[mode] ?? "bg-muted text-muted-foreground"}`,
      children: mode
    }
  );
}
function BranchDetailPage() {
  const { branchId } = useParams({ strict: false });
  const navigate = useNavigate();
  const branch = branches.find((b) => b.id === branchId);
  const display = branchId ? BRANCH_DISPLAY[branchId] : void 0;
  const trendData = branchId ? BRANCH_TRENDS[branchId] ?? [] : [];
  if (!branch || !display) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-24 gap-4",
        "data-ocid": "branch_detail.not_found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-12 h-12 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold text-foreground", children: "Branch not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/branches" }),
              className: "gap-2 border-primary/30 text-primary hover:bg-primary/5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                "Back to Branches"
              ]
            }
          )
        ]
      }
    );
  }
  const branchBills = bills.filter((b) => b.branchId === branchId);
  const branchInventory = inventoryItems.filter((i) => i.branchId === branchId);
  const lowStockItems = branchInventory.filter(
    (i) => i.status === "low_stock" || i.status === "out_of_stock"
  );
  const recentBills = [...branchBills].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10);
  const paymentDonut = [
    { name: "Cash", value: display.paymentMix.cash, color: MAROON },
    { name: "UPI", value: display.paymentMix.upi, color: GOLD },
    { name: "Card", value: display.paymentMix.card, color: BROWN },
    { name: "Credit", value: display.paymentMix.credit, color: LIGHT_GOLD }
  ];
  const productTotals = {};
  for (const bill of branchBills) {
    for (const item of bill.items) {
      const key = item.productId;
      if (!productTotals[key]) {
        productTotals[key] = { name: item.productName, qty: 0, revenue: 0 };
      }
      productTotals[key].qty += item.qty;
      productTotals[key].revenue += item.total;
    }
  }
  const topProducts = Object.values(productTotals).sort((a, b) => b.revenue - a.revenue).slice(0, 6).map((p) => ({ ...p, shortName: p.name.split(" ").slice(0, 3).join(" ") }));
  const totalBills = branchBills.length;
  const avgBill = totalBills > 0 ? Math.round(display.revenue / display.billsToday) : 0;
  const totalRevenue = display.revenue;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "branch_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/branches" }),
          className: "flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-smooth w-fit group",
          "data-ocid": "branch_detail.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-0.5 transition-transform" }),
            "Back to Branches"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-subtle px-6 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-7 h-7 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-primary leading-tight", children: branch.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold text-[11px] px-2.5 py-1", children: branch.code }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "success", dot: true, children: "Operational" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 flex-shrink-0" }),
              branch.location
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 flex-shrink-0" }),
              branch.manager
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider", children: "Monthly Revenue" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-accent leading-tight", children: fmt(totalRevenue) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3",
        "data-ocid": "branch_detail.kpi_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-5 h-5 text-accent" }),
              label: "Total Revenue",
              value: fmtK(totalRevenue),
              sub: "April 2026",
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-5 h-5 text-primary" }),
              label: "Bills Today",
              value: String(display.billsToday),
              sub: "Active sales"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-primary" }),
              label: "Total Bills",
              value: String(totalBills),
              sub: "All time"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-5 h-5 text-accent" }),
              label: "Avg Bill Value",
              value: fmt(avgBill),
              sub: "Per transaction",
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-primary" }),
              label: "Staff Count",
              value: String(display.staff),
              sub: "Active staff"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                TriangleAlert,
                {
                  className: `w-5 h-5 ${lowStockItems.length > 0 ? "text-red-500" : "text-primary"}`
                }
              ),
              label: "Stock Alerts",
              value: String(lowStockItems.length),
              sub: lowStockItems.length > 0 ? "Need attention" : "All good",
              alert: lowStockItems.length > 0
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-[58fr_42fr] gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionCard,
        {
          title: "Daily Revenue Trend",
          subtitle: `Apr 1–14, 2026 · ${branch.name}`,
          right: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/10 text-primary border-0 text-xs font-semibold flex-shrink-0", children: [
            fmtK(Math.round(totalRevenue / 14)),
            "/day avg"
          ] }),
          ocid: "branch_detail.revenue_trend.card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            ComposedChart,
            {
              data: trendData,
              margin: { top: 6, right: 16, bottom: 0, left: 0 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "linearGradient",
                  {
                    id: `grad_${branchId}`,
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: MAROON, stopOpacity: 0.15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: MAROON, stopOpacity: 0.01 })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CartesianGrid,
                  {
                    strokeDasharray: "3 3",
                    stroke: "#ede0d0",
                    vertical: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    dataKey: "date",
                    tick: {
                      fontSize: 10,
                      fill: "#8b6a55",
                      fontFamily: "General Sans, sans-serif"
                    },
                    axisLine: false,
                    tickLine: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  YAxis,
                  {
                    tickFormatter: fmtK,
                    tick: {
                      fontSize: 10,
                      fill: "#8b6a55",
                      fontFamily: "General Sans, sans-serif"
                    },
                    axisLine: false,
                    tickLine: false,
                    width: 48
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendTooltip, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Area,
                  {
                    type: "monotone",
                    dataKey: "revenue",
                    fill: `url(#grad_${branchId})`,
                    stroke: "none"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Line,
                  {
                    type: "monotone",
                    dataKey: "revenue",
                    name: "Revenue",
                    stroke: MAROON,
                    strokeWidth: 2.5,
                    dot: { fill: MAROON, r: 3, strokeWidth: 0 },
                    activeDot: { fill: GOLD, r: 5, strokeWidth: 0 }
                  }
                )
              ]
            }
          ) })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionCard,
        {
          title: "Payment Method Mix",
          subtitle: "April 2026 · By percentage",
          ocid: "branch_detail.payment_mix.card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[190px] flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 190, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Pie,
                {
                  data: paymentDonut,
                  cx: "50%",
                  cy: "50%",
                  innerRadius: 54,
                  outerRadius: 82,
                  paddingAngle: 3,
                  dataKey: "value",
                  stroke: "none",
                  children: [
                    paymentDonut.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: e.color }, e.name)),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        content: ({ viewBox }) => {
                          if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox))
                            return null;
                          const cx = viewBox.cx ?? 0;
                          const cy = viewBox.cy ?? 0;
                          return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "text",
                              {
                                x: cx,
                                y: cy - 8,
                                textAnchor: "middle",
                                fontSize: 10,
                                fill: "#9c7a5d",
                                fontFamily: "General Sans, sans-serif",
                                children: "Total"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "text",
                              {
                                x: cx,
                                y: cy + 12,
                                textAnchor: "middle",
                                fontSize: 15,
                                fontWeight: "700",
                                fill: MAROON,
                                fontFamily: "Fraunces, serif",
                                children: fmt(totalRevenue)
                              }
                            )
                          ] });
                        },
                        position: "center"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  formatter: (value, name) => [
                    `${value}%`,
                    name
                  ],
                  contentStyle: {
                    borderRadius: "0.5rem",
                    border: "1px solid #ede0d0",
                    fontFamily: "General Sans, sans-serif",
                    fontSize: 12
                  }
                }
              )
            ] }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 w-full", children: paymentDonut.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "w-2.5 h-2.5 rounded-sm flex-shrink-0",
                        style: { backgroundColor: p.color }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: p.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-foreground font-mono", children: [
                      p.value,
                      "%"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1.5", children: fmt(Math.round(totalRevenue * p.value / 100)) })
                  ] })
                ]
              },
              p.name
            )) })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionCard,
        {
          title: "Top Products by Revenue",
          subtitle: `${branch.name} · April 2026`,
          ocid: "branch_detail.top_products.card",
          children: topProducts.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            BarChart,
            {
              data: topProducts,
              layout: "vertical",
              margin: { top: 0, right: 16, bottom: 0, left: 4 },
              barCategoryGap: "20%",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CartesianGrid,
                  {
                    strokeDasharray: "3 3",
                    stroke: "#ede0d0",
                    horizontal: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    type: "number",
                    tickFormatter: fmtK,
                    tick: {
                      fontSize: 10,
                      fill: "#8b6a55",
                      fontFamily: "General Sans, sans-serif"
                    },
                    axisLine: false,
                    tickLine: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  YAxis,
                  {
                    type: "category",
                    dataKey: "shortName",
                    tick: {
                      fontSize: 10,
                      fill: "#8b6a55",
                      fontFamily: "General Sans, sans-serif"
                    },
                    axisLine: false,
                    tickLine: false,
                    width: 110
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(BarTooltip, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Legend,
                  {
                    iconType: "square",
                    iconSize: 10,
                    wrapperStyle: {
                      fontSize: 11,
                      fontFamily: "General Sans, sans-serif",
                      paddingTop: 8
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "revenue",
                    name: "Revenue (₹)",
                    fill: MAROON,
                    radius: [0, 4, 4, 0]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "qty",
                    name: "Qty Sold",
                    fill: GOLD,
                    radius: [0, 4, 4, 0]
                  }
                )
              ]
            }
          ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center h-[260px] text-muted-foreground gap-2",
              "data-ocid": "branch_detail.top_products.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-10 h-10 opacity-30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No product data yet" })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionCard,
        {
          title: "Inventory Status",
          subtitle: `${branch.name} · Stock levels`,
          right: lowStockItems.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "destructive",
              className: "text-[10px] px-2 py-0.5 h-auto flex-shrink-0",
              children: [
                lowStockItems.length,
                " Alert",
                lowStockItems.length > 1 ? "s" : ""
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] px-2 py-0.5 h-auto flex-shrink-0", children: "All Good" }),
          ocid: "branch_detail.inventory.card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-[260px] overflow-y-auto pr-1", children: branchInventory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-10 text-muted-foreground gap-2",
              "data-ocid": "branch_detail.inventory.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-8 h-8 opacity-30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No inventory records" })
              ]
            }
          ) : branchInventory.map((item, idx) => {
            const isLow = item.status === "low_stock";
            const isOut = item.status === "out_of_stock";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-smooth ${isOut ? "bg-red-50 border-red-100" : isLow ? "bg-amber-50 border-amber-100" : "bg-muted/20 border-border/60"}`,
                "data-ocid": `branch_detail.inventory.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-2 h-2 rounded-full flex-shrink-0 ${isOut ? "bg-red-500" : isLow ? "bg-amber-500" : "bg-emerald-500"}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "flex-1 text-xs font-medium text-foreground truncate min-w-0", children: item.productName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `text-xs font-bold font-mono ${isOut ? "text-red-600" : isLow ? "text-amber-700" : "text-foreground"}`,
                        children: [
                          item.currentStock,
                          " pcs"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[10px] font-semibold px-2 py-0.5 rounded-full ${isOut ? "bg-red-100 text-red-700" : isLow ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`,
                        children: isOut ? "Out" : isLow ? "Low" : "OK"
                      }
                    )
                  ] })
                ]
              },
              item.id
            );
          }) })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionCard,
      {
        title: "Recent Bills",
        subtitle: `${branch.name} · Last ${recentBills.length} transactions`,
        right: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/10 text-accent border-0 text-xs font-semibold flex-shrink-0", children: [
          branchBills.length,
          " total bills"
        ] }),
        ocid: "branch_detail.recent_bills.card",
        children: recentBills.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-12 text-muted-foreground gap-2",
            "data-ocid": "branch_detail.recent_bills.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-10 h-10 opacity-30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No bills yet" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[10px] uppercase tracking-wider font-semibold", children: "Bill No." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[10px] uppercase tracking-wider font-semibold", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[10px] uppercase tracking-wider font-semibold", children: "Customer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[10px] uppercase tracking-wider font-semibold", children: "Items" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[10px] uppercase tracking-wider font-semibold text-right", children: "Amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[10px] uppercase tracking-wider font-semibold", children: "Payment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[10px] uppercase tracking-wider font-semibold", children: "GST" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: recentBills.map((bill, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TableRow,
            {
              className: "hover:bg-muted/20 transition-smooth",
              "data-ocid": `branch_detail.recent_bills.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-xs font-semibold text-primary", children: bill.billNumber }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs text-muted-foreground whitespace-nowrap", children: new Date(bill.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "2-digit"
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: bill.customerName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: bill.customerPhone })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-xs text-muted-foreground", children: [
                  bill.items.length,
                  " item",
                  bill.items.length > 1 ? "s" : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-accent font-mono font-display", children: fmt(bill.grandTotal) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentBadge, { mode: bill.paymentMode }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: bill.isGSTBill ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3 h-3 text-primary/60" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-primary", children: fmt(bill.totalGST) })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "—" }) })
              ]
            },
            bill.id
          )) })
        ] }) })
      }
    )
  ] });
}
export {
  BranchDetailPage as default
};
