import { c as createLucideIcon, b as branches, i as inventoryItems, j as jsxRuntimeExports, R as Receipt, L as Link } from "./index-DDFs9Xuz.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { K as KPICard } from "./KPICard-CWVIrcVc.js";
import { P as PageHeader } from "./PageHeader-DVJGM5Sm.js";
import { S as StatusBadge } from "./StatusBadge-DY0zgroh.js";
import { D as Download } from "./download-DA_OkrSQ.js";
import { T as TrendingUp } from "./trending-up-DxtniIWw.js";
import { T as TriangleAlert } from "./triangle-alert-B8DqTSQI.js";
import { Z as Zap } from "./zap-BQ016YWK.js";
import { g as generateCategoricalChart, A as Area, X as XAxis, Y as YAxis, f as formatAxisMap, R as ResponsiveContainer, B as BarChart, C as CartesianGrid, T as Tooltip, a as Bar, b as Cell, P as PieChart, c as Pie, L as Legend, d as ReferenceLine } from "./PieChart-DiLNyjd3.js";
import { U as UserPlus } from "./user-plus-BJayX-Rr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m7 7 10 10", key: "1fmybs" }],
  ["path", { d: "M17 7v10H7", key: "6fjiku" }]
];
const ArrowDownRight = createLucideIcon("arrow-down-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7", key: "ztvudi" }],
  ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
  ["path", { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4", key: "2ebpfo" }],
  ["path", { d: "M2 7h20", key: "1fcdvo" }],
  [
    "path",
    {
      d: "M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",
      key: "6c3vgh"
    }
  ]
];
const Store = createLucideIcon("store", __iconNode);
var AreaChart = generateCategoricalChart({
  chartName: "AreaChart",
  GraphicalChild: Area,
  axisComponents: [{
    axisType: "xAxis",
    AxisComp: XAxis
  }, {
    axisType: "yAxis",
    AxisComp: YAxis
  }],
  formatAxisMap
});
const branchRevenueData = [
  { name: "Chn Central", revenue: 234560 },
  { name: "T. Nagar", revenue: 189340 },
  { name: "Velachery", revenue: 156780 },
  { name: "Mylapore", revenue: 143220 },
  { name: "Anna Nagar", revenue: 112890 },
  { name: "Tambaram", revenue: 98450 }
];
const paymentSplitData = [
  { name: "Cash", value: 42 },
  { name: "UPI", value: 31 },
  { name: "Card", value: 18 },
  { name: "Credit", value: 9 }
];
const PAYMENT_COLORS = ["#7B1C2E", "#C9963A", "#9B8B7E", "#B5566A"];
const dailySalesData = [
  { day: "Apr 1", amount: 18500 },
  { day: "Apr 2", amount: 22300 },
  { day: "Apr 3", amount: 19800 },
  { day: "Apr 4", amount: 25600 },
  { day: "Apr 5", amount: 21e3 },
  { day: "Apr 6", amount: 28400 },
  { day: "Apr 7", amount: 24500 },
  { day: "Apr 8", amount: 19200 },
  { day: "Apr 9", amount: 26800 },
  { day: "Apr 10", amount: 23400 },
  { day: "Apr 11", amount: 31200 },
  { day: "Apr 12", amount: 27600 },
  { day: "Apr 13", amount: 29800 },
  { day: "Apr 14", amount: 34200 }
];
const dailyAvg = Math.round(
  dailySalesData.reduce((s, d) => s + d.amount, 0) / dailySalesData.length
);
const recentActivity = [
  {
    id: "a1",
    type: "bill",
    description: "Bill #HC-2026-1847 created · ₹2,450 · Cash",
    branch: "T. Nagar",
    time: "2 mins ago"
  },
  {
    id: "a2",
    type: "alert",
    description: "Low stock alert: Ganesha Canvas 16×20 · 3 units left",
    branch: "Velachery",
    time: "10 mins ago"
  },
  {
    id: "a3",
    type: "customer",
    description: "New customer registered: Meena R.",
    branch: "Chennai Central",
    time: "25 mins ago"
  },
  {
    id: "a4",
    type: "bill",
    description: "Bill #TN-2026-1844 created · ₹5,680 · UPI",
    branch: "T. Nagar",
    time: "38 mins ago"
  },
  {
    id: "a5",
    type: "alert",
    description: "Out of stock: Murugan Kavadi 20×28",
    branch: "Anna Nagar",
    time: "1 hr ago"
  },
  {
    id: "a6",
    type: "bill",
    description: "Bill #VL-2026-1841 created · ₹3,920 · Card",
    branch: "Velachery",
    time: "1 hr 20 mins ago"
  }
];
const activityBorderColor = {
  bill: "border-l-[#C9963A]",
  alert: "border-l-[#7B1C2E]",
  customer: "border-l-emerald-500"
};
const ActivityIcon = ({ type }) => {
  if (type === "bill")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-3.5 h-3.5 text-accent flex-shrink-0" });
  if (type === "alert")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5 text-primary flex-shrink-0" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-3.5 h-3.5 text-emerald-600 flex-shrink-0" });
};
const branchTableData = [
  {
    name: "Chennai Central",
    code: "HC-001",
    revenue: 234560,
    billsToday: 23,
    staff: 6,
    status: "Operational"
  },
  {
    name: "T. Nagar",
    code: "TN-001",
    revenue: 189340,
    billsToday: 18,
    staff: 5,
    status: "Operational"
  },
  {
    name: "Velachery",
    code: "VL-001",
    revenue: 156780,
    billsToday: 14,
    staff: 5,
    status: "Alert"
  },
  {
    name: "Mylapore",
    code: "ML-001",
    revenue: 143220,
    billsToday: 12,
    staff: 4,
    status: "Operational"
  },
  {
    name: "Anna Nagar",
    code: "AN-001",
    revenue: 112890,
    billsToday: 10,
    staff: 4,
    status: "Alert"
  },
  {
    name: "Tambaram",
    code: "TB-001",
    revenue: 98450,
    billsToday: 8,
    staff: 3,
    status: "Operational"
  }
];
const rupeeFormatter = (v) => `₹${v.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
function BarTooltip({
  active,
  payload,
  label
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg px-3 py-2 shadow-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-0.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-accent", children: rupeeFormatter(payload[0].value) })
  ] });
}
function LineTooltip({
  active,
  payload,
  label
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg px-3 py-2 shadow-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: rupeeFormatter(payload[0].value) })
  ] });
}
function PieLegend() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-3 mt-3", children: paymentSplitData.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "w-2.5 h-2.5 rounded-sm flex-shrink-0",
        style: { backgroundColor: PAYMENT_COLORS[idx] }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
      entry.name,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
        entry.value,
        "%"
      ] })
    ] })
  ] }, entry.name)) });
}
function DashboardPage() {
  const totalRevenue = branches.reduce((s, b) => s + b.revenue, 0);
  const criticalAlerts = inventoryItems.filter(
    (i) => i.status === "out_of_stock"
  ).length;
  const totalAlerts = inventoryItems.filter(
    (i) => i.status !== "in_stock"
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "dashboard.page", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Command Center",
        subtitle: "All Branch Overview — April 2026",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "bg-accent hover:bg-accent/90 text-foreground font-semibold shadow-elevated border-0 gap-2",
            "data-ocid": "dashboard.export_report_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
              "Export Report"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
        "data-ocid": "dashboard.kpi_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KPICard,
            {
              label: "Total Revenue",
              value: "₹9,34,240",
              trend: 14.2,
              trendLabel: "vs last month",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5 text-accent" }),
              iconBg: "bg-accent/10"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KPICard,
            {
              label: "Total Bills Today",
              value: "847",
              trend: 8.3,
              trendLabel: "vs yesterday",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-5 h-5 text-primary" }),
              iconBg: "bg-primary/10"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KPICard,
            {
              label: "Active Branches",
              value: "6 / 6",
              trendLabel: "All operational",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "w-5 h-5 text-emerald-600" }),
              iconBg: "bg-emerald-50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl p-5 border border-border shadow-subtle hover:shadow-elevated transition-smooth flex flex-col gap-4",
              "data-ocid": "dashboard.kpi_stock_alerts",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-lg flex items-center justify-center bg-red-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 text-destructive" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-red-50 text-red-600", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3" }),
                    criticalAlerts,
                    " critical"
                  ] }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kpi-value", children: totalAlerts }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kpi-label mt-1", children: "Pending Stock Alerts" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    criticalAlerts,
                    " items out of stock"
                  ] })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-5 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "xl:col-span-3 bg-card rounded-xl border border-border shadow-subtle p-5",
          "data-ocid": "dashboard.branch_revenue_chart",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Revenue by Branch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "April 2026 — all 6 locations" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 300, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              BarChart,
              {
                data: branchRevenueData,
                margin: { top: 4, right: 8, left: 0, bottom: 4 },
                barSize: 32,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CartesianGrid,
                    {
                      strokeDasharray: "3 3",
                      stroke: "oklch(0.88 0.02 70)",
                      vertical: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "name",
                      tick: { fontSize: 11, fill: "oklch(0.45 0.01 0)" },
                      tickLine: false,
                      axisLine: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    YAxis,
                    {
                      tickFormatter: (v) => `₹${(v / 1e3).toFixed(0)}K`,
                      tick: { fontSize: 11, fill: "oklch(0.45 0.01 0)" },
                      tickLine: false,
                      axisLine: false,
                      width: 52
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      content: /* @__PURE__ */ jsxRuntimeExports.jsx(BarTooltip, {}),
                      cursor: { fill: "oklch(0.92 0.04 70 / 0.5)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "revenue", radius: [4, 4, 0, 0], children: branchRevenueData.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Cell,
                    {
                      fill: idx === 0 ? "#7B1C2E" : "#C9963A",
                      fillOpacity: idx === 0 ? 1 : 0.85
                    },
                    entry.name
                  )) })
                ]
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "xl:col-span-2 bg-card rounded-xl border border-border shadow-subtle p-5 flex flex-col",
          "data-ocid": "dashboard.payment_split_chart",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Payment Method Split" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "April 2026 · 847 total bills" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Pie,
                  {
                    data: paymentSplitData,
                    cx: "50%",
                    cy: "50%",
                    innerRadius: 60,
                    outerRadius: 90,
                    paddingAngle: 3,
                    dataKey: "value",
                    children: paymentSplitData.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: PAYMENT_COLORS[idx] }, entry.name))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    formatter: (v) => [`${v}%`, "Share"],
                    contentStyle: {
                      background: "oklch(1.0 0 0)",
                      border: "1px solid oklch(0.88 0.02 70)",
                      borderRadius: "0.5rem",
                      fontSize: 12
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(PieLegend, {}) })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center -mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: "847" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Bills" })
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border shadow-subtle p-5",
        "data-ocid": "dashboard.daily_sales_chart",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Daily Sales Trend — Last 14 Days" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Apr 1–14, 2026 · Daily collection across all branches" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-shrink-0 ml-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                "Avg:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: rupeeFormatter(dailyAvg) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            AreaChart,
            {
              data: dailySalesData,
              margin: { top: 8, right: 8, left: 0, bottom: 4 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "goldGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: "#C9963A", stopOpacity: 0.22 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: "#C9963A", stopOpacity: 0.02 })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CartesianGrid,
                  {
                    strokeDasharray: "3 3",
                    stroke: "oklch(0.88 0.02 70)",
                    vertical: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    dataKey: "day",
                    tick: { fontSize: 11, fill: "oklch(0.45 0.01 0)" },
                    tickLine: false,
                    axisLine: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  YAxis,
                  {
                    tickFormatter: (v) => `₹${(v / 1e3).toFixed(0)}K`,
                    tick: { fontSize: 11, fill: "oklch(0.45 0.01 0)" },
                    tickLine: false,
                    axisLine: false,
                    width: 52
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    content: /* @__PURE__ */ jsxRuntimeExports.jsx(LineTooltip, {}),
                    cursor: {
                      stroke: "#C9963A",
                      strokeWidth: 1,
                      strokeDasharray: "4 4"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ReferenceLine,
                  {
                    y: dailyAvg,
                    stroke: "#C9963A",
                    strokeDasharray: "5 4",
                    strokeOpacity: 0.6,
                    label: {
                      value: "Avg",
                      position: "right",
                      fontSize: 10,
                      fill: "#C9963A"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Area,
                  {
                    type: "monotone",
                    dataKey: "amount",
                    stroke: "#C9963A",
                    strokeWidth: 2.5,
                    fill: "url(#goldGrad)",
                    dot: false,
                    activeDot: {
                      r: 5,
                      fill: "#C9963A",
                      strokeWidth: 2,
                      stroke: "#fff"
                    }
                  }
                )
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-5 pb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border shadow-subtle",
          "data-ocid": "dashboard.recent_activity",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 pt-5 pb-3 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Recent Activity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/bills",
                  className: "text-xs text-accent hover:underline",
                  "data-ocid": "dashboard.activity.view_all_link",
                  children: "View All"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/50", children: recentActivity.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-start gap-3 px-5 py-3.5 border-l-[3px] ${activityBorderColor[item.type]} hover:bg-muted/30 transition-smooth`,
                "data-ocid": `dashboard.activity.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityIcon, { type: item.type }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug", children: item.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-maroon text-[10px] px-2 py-0.5", children: item.branch }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: item.time })
                    ] })
                  ] })
                ]
              },
              item.id
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border shadow-subtle overflow-hidden",
          "data-ocid": "dashboard.branch_status_table",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 pt-5 pb-3 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Branch Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/branches",
                  className: "text-xs text-accent hover:underline",
                  "data-ocid": "dashboard.branch_status.view_all_link",
                  children: "Manage"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 text-xs font-semibold text-muted-foreground", children: "Branch" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Revenue" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Bills" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground", children: "Staff" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Status" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: branchTableData.map((branch, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/50 hover:bg-muted/30 transition-smooth group",
                  "data-ocid": `dashboard.branch_status.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground group-hover:text-primary transition-smooth", children: branch.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono", children: branch.code })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-accent", children: [
                      "₹",
                      (branch.revenue / 1e3).toFixed(1),
                      "K"
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: branch.billsToday }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: branch.staff }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatusBadge,
                      {
                        dot: true,
                        variant: branch.status === "Operational" ? "success" : "danger",
                        children: branch.status
                      }
                    ) })
                  ]
                },
                branch.code
              )) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 bg-muted/20 border-t border-border flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Total monthly revenue" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-foreground", children: [
                  "₹",
                  (totalRevenue / 1e3).toFixed(1),
                  "K"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-600", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }),
                  "+14.2%"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownRight, { className: "hidden" })
              ] })
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  DashboardPage as default
};
