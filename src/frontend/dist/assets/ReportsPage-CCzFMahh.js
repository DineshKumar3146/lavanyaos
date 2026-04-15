import { r as reactExports, j as jsxRuntimeExports, F as FileText, R as Receipt } from "./index-DDFs9Xuz.js";
import { K as KPICard, T as TrendingDown } from "./KPICard-CWVIrcVc.js";
import { P as PageHeader } from "./PageHeader-DVJGM5Sm.js";
import { B as Badge } from "./badge-CTzbAheo.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { D as Download } from "./download-DA_OkrSQ.js";
import { I as IndianRupee } from "./indian-rupee-xIj_iVov.js";
import { C as CreditCard } from "./credit-card-DUuNCt0_.js";
import { M as MapPin } from "./map-pin-B6N6VB1m.js";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, L as Legend, a as Bar, P as PieChart, c as Pie, b as Cell, d as ReferenceLine, A as Area } from "./PieChart-DiLNyjd3.js";
import { C as ComposedChart, L as Line } from "./ComposedChart-Ce8dJU4w.js";
import { T as TrendingUp } from "./trending-up-DxtniIWw.js";
import { M as Minus } from "./minus-CoVaLnQw.js";
const PERIODS = ["This Month", "Last Month", "This Quarter", "Custom"];
const branchRevenueData = [
  { branch: "Chennai Ctrl", april: 234560, march: 198400 },
  { branch: "T.Nagar", april: 189340, march: 172e3 },
  { branch: "Velachery", april: 156780, march: 145200 },
  { branch: "Mylapore", april: 143220, march: 139800 },
  { branch: "Tambaram", april: 98450, march: 102300 },
  { branch: "Anna Nagar", april: 112890, march: 105600 }
];
const paymentData = [
  { name: "Cash", value: 42, amount: 392381, color: "#7B1C2E" },
  { name: "UPI", value: 31, amount: 289614, color: "#C9963A" },
  { name: "Card", value: 18, amount: 168163, color: "#8B7355" },
  { name: "Credit", value: 9, amount: 84082, color: "#D4A76A" }
];
const dailyTrendData = [
  { date: "Apr 1", revenue: 58500, prev: null },
  { date: "Apr 2", revenue: 67800, prev: 58500 },
  { date: "Apr 3", revenue: 62400, prev: 67800 },
  { date: "Apr 4", revenue: 78900, prev: 62400 },
  { date: "Apr 5", revenue: 71200, prev: 78900 },
  { date: "Apr 6", revenue: 89300, prev: 71200 },
  { date: "Apr 7", revenue: 82600, prev: 89300 },
  { date: "Apr 8", revenue: 64800, prev: 82600 },
  { date: "Apr 9", revenue: 91200, prev: 64800 },
  { date: "Apr 10", revenue: 76400, prev: 91200 },
  { date: "Apr 11", revenue: 98700, prev: 76400 },
  { date: "Apr 12", revenue: 87300, prev: 98700 },
  { date: "Apr 13", revenue: 92400, prev: 87300 },
  { date: "Apr 14", revenue: 112800, prev: 92400 }
];
const categoryData = [
  {
    branch: "Chennai",
    frames: 68400,
    canvas: 82300,
    posters: 41200,
    framed: 42660
  },
  {
    branch: "T.Nagar",
    frames: 54200,
    canvas: 67800,
    posters: 38900,
    framed: 28440
  },
  {
    branch: "Velachery",
    frames: 48600,
    canvas: 52100,
    posters: 28400,
    framed: 27680
  },
  {
    branch: "Mylapore",
    frames: 42300,
    canvas: 48700,
    posters: 23100,
    framed: 29120
  },
  {
    branch: "Tambaram",
    frames: 28900,
    canvas: 31200,
    posters: 18200,
    framed: 20150
  }
];
const topProducts = [
  {
    name: "Tirupati Balaji 12×18",
    units: 234,
    revenue: 105300,
    pct: 11.3,
    trend: "up"
  },
  {
    name: "Ganesha Canvas 16×20",
    units: 178,
    revenue: 121040,
    pct: 13,
    trend: "up"
  },
  {
    name: "Ram Darbar 24×36",
    units: 89,
    revenue: 106800,
    pct: 11.4,
    trend: "neutral"
  },
  {
    name: "Lakshmi Frame 12×16",
    units: 203,
    revenue: 81200,
    pct: 8.7,
    trend: "up"
  },
  {
    name: "Saraswati Canvas 20×24",
    units: 156,
    revenue: 93600,
    pct: 10,
    trend: "up"
  },
  {
    name: "Hanuman Laminate 18×24",
    units: 312,
    revenue: 62400,
    pct: 6.7,
    trend: "down"
  },
  {
    name: "Radha Krishna 14×18",
    units: 267,
    revenue: 80100,
    pct: 8.6,
    trend: "up"
  },
  {
    name: "Durga Maa 18×24",
    units: 145,
    revenue: 72500,
    pct: 7.8,
    trend: "neutral"
  },
  {
    name: "Sai Baba Canvas 16×20",
    units: 198,
    revenue: 118800,
    pct: 12.7,
    trend: "up"
  },
  {
    name: "Ayyappa Frame 12×18",
    units: 167,
    revenue: 58450,
    pct: 6.3,
    trend: "down"
  }
];
const gstData = [
  {
    hsn: "4911",
    desc: "Printed Pictures & Posters",
    rate: "12%",
    taxable: 560880,
    cgst: 33653,
    sgst: 33653,
    total: 67306
  },
  {
    hsn: "4911",
    desc: "Framed Art & Canvas Prints",
    rate: "18%",
    taxable: 373360,
    cgst: 33602,
    sgst: 33602,
    total: 67204
  }
];
function fmt(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}
function fmtK(n) {
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)}L`;
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(0)}K`;
  return `₹${n}`;
}
function BranchTooltip({ active, payload, label }) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[160px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-2 font-display", children: label }),
    payload.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: p.color }, className: "font-medium", children: p.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: fmt(p.value) })
    ] }, p.name))
  ] });
}
function TrendTooltip({ active, payload, label }) {
  var _a, _b;
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  const current = ((_a = payload.find((p) => p.name === "revenue")) == null ? void 0 : _a.value) ?? 0;
  const prevVal = ((_b = dailyTrendData.find((d) => d.date === label)) == null ? void 0 : _b.prev) ?? null;
  const delta = prevVal !== null ? current - prevVal : null;
  const isUp = delta !== null && delta >= 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[160px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1 font-display", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-mono font-bold", children: fmt(current) }),
    delta !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: `text-xs mt-1 ${isUp ? "text-emerald-600" : "text-red-500"}`,
        children: [
          isUp ? "▲" : "▼",
          " ",
          fmt(Math.abs(delta)),
          " vs prev day"
        ]
      }
    )
  ] });
}
function CategoryTooltip({ active, payload, label }) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[160px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-2 font-display", children: label }),
    payload.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: p.color }, className: "font-medium", children: p.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: fmt(p.value) })
    ] }, p.name))
  ] });
}
function DonutCenter({ cx = 0, cy = 0 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "text",
      {
        x: cx,
        y: cy - 10,
        textAnchor: "middle",
        fontSize: 11,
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
        fontSize: 17,
        fontWeight: "700",
        fill: "#7B1C2E",
        fontFamily: "Fraunces, serif",
        children: "₹9,34,240"
      }
    )
  ] });
}
function TrendIcon({ trend }) {
  if (trend === "up")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5 text-emerald-600" });
  if (trend === "down")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-3.5 h-3.5 text-red-500" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5 text-muted-foreground" });
}
function ChartCard({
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: subtitle })
          ] }),
          right
        ] }),
        children
      ]
    }
  );
}
function ReportsPage() {
  const [activePeriod, setActivePeriod] = reactExports.useState("This Month");
  const periodAction = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex rounded-lg border border-border overflow-hidden shadow-subtle", children: PERIODS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `reports.period.${p.toLowerCase().replace(/\s+/g, "_")}`,
        onClick: () => setActivePeriod(p),
        className: `px-3 py-1.5 text-xs font-semibold transition-smooth whitespace-nowrap ${activePeriod === p ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted"}`,
        children: p
      },
      p
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        size: "sm",
        variant: "outline",
        className: "gap-1.5 text-xs font-semibold border-accent/40 text-accent hover:bg-accent/10 whitespace-nowrap",
        "data-ocid": "reports.export_pdf_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
          "Export PDF"
        ]
      }
    )
  ] });
  const gstTotal = {
    taxable: gstData.reduce((s, r) => s + r.taxable, 0),
    cgst: gstData.reduce((s, r) => s + r.cgst, 0),
    sgst: gstData.reduce((s, r) => s + r.sgst, 0),
    total: gstData.reduce((s, r) => s + r.total, 0)
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-[1400px] mx-auto",
      "data-ocid": "reports.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PageHeader,
          {
            title: "Reports & Analysis",
            subtitle: "Performance Intelligence — April 2026",
            action: periodAction
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4",
            "data-ocid": "reports.kpi.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                KPICard,
                {
                  label: "Total Revenue",
                  value: "₹9,34,240",
                  trend: 14.2,
                  trendLabel: "vs March 2026",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-5 h-5 text-primary" }),
                  iconBg: "bg-primary/10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                KPICard,
                {
                  label: "Total Bills",
                  value: "847",
                  trend: 8.3,
                  trendLabel: "vs March 2026",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-accent" }),
                  iconBg: "bg-accent/10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                KPICard,
                {
                  label: "Avg Bill Value",
                  value: "₹1,103",
                  trend: 5.6,
                  trendLabel: "per transaction",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-5 h-5 text-primary" }),
                  iconBg: "bg-primary/10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                KPICard,
                {
                  label: "GST Collected",
                  value: "₹1,12,109",
                  trendLabel: "12% & 18% blended",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-accent" }),
                  iconBg: "bg-accent/10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                KPICard,
                {
                  label: "Top Branch",
                  value: "₹2,34,560",
                  trendLabel: "Chennai Central",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary" }),
                  iconBg: "bg-primary/10"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-[55fr_45fr] gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Branch Revenue Comparison",
              subtitle: "April vs March 2026 · All branches",
              ocid: "reports.branch_revenue.card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 320, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: branchRevenueData, barGap: 4, barCategoryGap: "28%", children: [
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
                    dataKey: "branch",
                    tick: {
                      fontSize: 11,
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
                    width: 52
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(BranchTooltip, {}) }),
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
                    dataKey: "april",
                    name: "April 2026",
                    fill: "#7B1C2E",
                    radius: [4, 4, 0, 0]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "march",
                    name: "March 2026",
                    fill: "#C9963A",
                    radius: [4, 4, 0, 0],
                    opacity: 0.75
                  }
                )
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Payment Method Distribution",
              subtitle: "April 2026 · By collection amount",
              ocid: "reports.payment_method.card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full sm:w-[200px] flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Pie,
                    {
                      data: paymentData,
                      cx: "50%",
                      cy: "50%",
                      innerRadius: 58,
                      outerRadius: 90,
                      paddingAngle: 3,
                      dataKey: "value",
                      stroke: "none",
                      children: [
                        paymentData.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: e.color }, e.name)),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(DonutCenter, {})
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      formatter: (_value, name) => {
                        const found = paymentData.find((d) => d.name === name);
                        return [fmt((found == null ? void 0 : found.amount) ?? 0), name];
                      },
                      contentStyle: {
                        borderRadius: "0.5rem",
                        border: "1px solid #ede0d0",
                        fontFamily: "General Sans, sans-serif",
                        fontSize: 12
                      }
                    }
                  )
                ] }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 w-full", children: paymentData.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between gap-3",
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
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-foreground font-mono", children: fmt(p.amount) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-1.5", children: [
                          "(",
                          p.value,
                          "%)"
                        ] })
                      ] })
                    ]
                  },
                  p.name
                )) })
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ChartCard,
          {
            title: "Daily Revenue Trend",
            subtitle: "April 1–14, 2026 · Daily collections vs daily average",
            right: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-0 text-xs font-semibold", children: "Avg ₹81,000/day" }),
            ocid: "reports.daily_trend.card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 300, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              ComposedChart,
              {
                data: dailyTrendData,
                margin: { top: 8, right: 40, bottom: 0, left: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "revGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: "#7B1C2E", stopOpacity: 0.14 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: "#7B1C2E", stopOpacity: 0.01 })
                  ] }) }),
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
                      width: 50
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendTooltip, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ReferenceLine,
                    {
                      y: 81e3,
                      stroke: "#C9963A",
                      strokeDasharray: "5 4",
                      strokeWidth: 1.5,
                      label: {
                        value: "Avg ₹81K",
                        position: "insideTopRight",
                        fontSize: 10,
                        fill: "#C9963A",
                        fontFamily: "General Sans, sans-serif"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Area,
                    {
                      type: "monotone",
                      dataKey: "revenue",
                      fill: "url(#revGrad)",
                      stroke: "none"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Line,
                    {
                      type: "monotone",
                      dataKey: "revenue",
                      name: "revenue",
                      stroke: "#7B1C2E",
                      strokeWidth: 2.5,
                      dot: { fill: "#7B1C2E", r: 3.5, strokeWidth: 0 },
                      activeDot: { fill: "#C9963A", r: 5, strokeWidth: 0 }
                    }
                  )
                ]
              }
            ) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Product Category Sales",
              subtitle: "By branch · Stacked by category type",
              ocid: "reports.category_sales.card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: categoryData, barCategoryGap: "30%", children: [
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
                    dataKey: "branch",
                    tick: {
                      fontSize: 11,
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
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryTooltip, {}) }),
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
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "frames", name: "Frames", stackId: "a", fill: "#7B1C2E" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "canvas",
                    name: "Canvas Prints",
                    stackId: "a",
                    fill: "#C9963A"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "posters",
                    name: "Posters",
                    stackId: "a",
                    fill: "#8B7355"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "framed",
                    name: "Framed Images",
                    stackId: "a",
                    fill: "#D4A76A",
                    radius: [4, 4, 0, 0]
                  }
                )
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Top 10 Products by Revenue",
              subtitle: "April 2026 · Ranked by total collection",
              ocid: "reports.top_products.card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: ["Product", "Units", "Revenue", "% Total", "Trend"].map(
                  (h, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: `py-2 px-2 text-muted-foreground font-semibold uppercase tracking-wide text-[10px] ${i === 0 ? "text-left" : i === 4 ? "text-center" : "text-right"}`,
                      children: h
                    },
                    h
                  )
                ) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: topProducts.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "border-b border-border/40 hover:bg-muted/30 transition-colors",
                    "data-ocid": `reports.top_products.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-sm bg-primary/10 text-primary text-[9px] font-bold flex items-center justify-center flex-shrink-0", children: i + 1 }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate max-w-[130px]", children: p.name })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-2 text-right font-mono text-muted-foreground", children: p.units }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-2 text-right font-mono font-semibold text-accent", children: fmt(p.revenue) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 px-2 text-right font-mono text-foreground", children: [
                        p.pct,
                        "%"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendIcon, { trend: p.trend }) }) })
                    ]
                  },
                  p.name
                )) })
              ] }) })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-xl border border-border shadow-subtle p-5",
            "data-ocid": "reports.gst_summary.card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: "GST Summary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "April 2026 · CGST + SGST breakdown by HSN code" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/10 text-accent border-0 text-xs font-semibold", children: [
                  "Total GST ",
                  fmt(gstTotal.total)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b-2 border-primary/20", children: [
                  "HSN Code",
                  "Description",
                  "Tax Rate",
                  "Taxable Value",
                  "CGST",
                  "SGST",
                  "Total GST"
                ].map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: `py-2.5 px-3 text-muted-foreground font-semibold uppercase tracking-wide text-[10px] ${i === 0 || i === 1 ? "text-left" : i === 2 ? "text-center" : "text-right"}`,
                    children: h
                  },
                  h
                )) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                  gstData.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border/60 hover:bg-muted/20 transition-colors",
                      "data-ocid": `reports.gst_summary.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 font-mono text-xs font-medium text-foreground", children: row.hsn }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-foreground", children: row.desc }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-maroon", children: row.rate }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono text-foreground", children: fmt(row.taxable) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono text-foreground", children: fmt(row.cgst) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono text-foreground", children: fmt(row.sgst) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono font-semibold text-accent", children: fmt(row.total) })
                      ]
                    },
                    row.desc
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary/5 border-t-2 border-primary/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        className: "py-3 px-3 font-bold text-primary font-display text-sm",
                        colSpan: 3,
                        children: "TOTAL"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono font-bold text-primary", children: fmt(gstTotal.taxable) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono font-bold text-primary", children: fmt(gstTotal.cgst) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono font-bold text-primary", children: fmt(gstTotal.sgst) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-mono font-bold text-primary text-base", children: fmt(gstTotal.total) })
                  ] })
                ] })
              ] }) })
            ]
          }
        )
      ]
    }
  );
}
export {
  ReportsPage as default
};
