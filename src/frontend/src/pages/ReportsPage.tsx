import { KPICard } from "@/components/KPICard";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CreditCard,
  Download,
  FileText,
  IndianRupee,
  MapPin,
  Minus,
  Receipt,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ── Types ────────────────────────────────────────────────────────────────────
const PERIODS = ["This Month", "Last Month", "This Quarter", "Custom"] as const;
type Period = (typeof PERIODS)[number];

// ── Static Data ───────────────────────────────────────────────────────────────
const branchRevenueData = [
  { branch: "Chennai Ctrl", april: 234560, march: 198400 },
  { branch: "T.Nagar", april: 189340, march: 172000 },
  { branch: "Velachery", april: 156780, march: 145200 },
  { branch: "Mylapore", april: 143220, march: 139800 },
  { branch: "Tambaram", april: 98450, march: 102300 },
  { branch: "Anna Nagar", april: 112890, march: 105600 },
];

const paymentData = [
  { name: "Cash", value: 42, amount: 392381, color: "#7B1C2E" },
  { name: "UPI", value: 31, amount: 289614, color: "#C9963A" },
  { name: "Card", value: 18, amount: 168163, color: "#8B7355" },
  { name: "Credit", value: 9, amount: 84082, color: "#D4A76A" },
];

const dailyTrendData = [
  { date: "Apr 1", revenue: 58500, prev: null as number | null },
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
  { date: "Apr 14", revenue: 112800, prev: 92400 },
];

const categoryData = [
  {
    branch: "Chennai",
    frames: 68400,
    canvas: 82300,
    posters: 41200,
    framed: 42660,
  },
  {
    branch: "T.Nagar",
    frames: 54200,
    canvas: 67800,
    posters: 38900,
    framed: 28440,
  },
  {
    branch: "Velachery",
    frames: 48600,
    canvas: 52100,
    posters: 28400,
    framed: 27680,
  },
  {
    branch: "Mylapore",
    frames: 42300,
    canvas: 48700,
    posters: 23100,
    framed: 29120,
  },
  {
    branch: "Tambaram",
    frames: 28900,
    canvas: 31200,
    posters: 18200,
    framed: 20150,
  },
];

const topProducts = [
  {
    name: "Tirupati Balaji 12×18",
    units: 234,
    revenue: 105300,
    pct: 11.3,
    trend: "up",
  },
  {
    name: "Ganesha Canvas 16×20",
    units: 178,
    revenue: 121040,
    pct: 13.0,
    trend: "up",
  },
  {
    name: "Ram Darbar 24×36",
    units: 89,
    revenue: 106800,
    pct: 11.4,
    trend: "neutral",
  },
  {
    name: "Lakshmi Frame 12×16",
    units: 203,
    revenue: 81200,
    pct: 8.7,
    trend: "up",
  },
  {
    name: "Saraswati Canvas 20×24",
    units: 156,
    revenue: 93600,
    pct: 10.0,
    trend: "up",
  },
  {
    name: "Hanuman Laminate 18×24",
    units: 312,
    revenue: 62400,
    pct: 6.7,
    trend: "down",
  },
  {
    name: "Radha Krishna 14×18",
    units: 267,
    revenue: 80100,
    pct: 8.6,
    trend: "up",
  },
  {
    name: "Durga Maa 18×24",
    units: 145,
    revenue: 72500,
    pct: 7.8,
    trend: "neutral",
  },
  {
    name: "Sai Baba Canvas 16×20",
    units: 198,
    revenue: 118800,
    pct: 12.7,
    trend: "up",
  },
  {
    name: "Ayyappa Frame 12×18",
    units: 167,
    revenue: 58450,
    pct: 6.3,
    trend: "down",
  },
];

const gstData = [
  {
    hsn: "4911",
    desc: "Printed Pictures & Posters",
    rate: "12%",
    taxable: 560880,
    cgst: 33653,
    sgst: 33653,
    total: 67306,
  },
  {
    hsn: "4911",
    desc: "Framed Art & Canvas Prints",
    rate: "18%",
    taxable: 373360,
    cgst: 33602,
    sgst: 33602,
    total: 67204,
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}
function fmtK(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
}

// ── Custom Tooltips ───────────────────────────────────────────────────────────
interface TooltipPayload {
  name: string;
  value: number;
  color: string;
}
interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

function BranchTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[160px]">
      <p className="font-semibold text-foreground mb-2 font-display">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.color }} className="font-medium">
            {p.name}
          </span>
          <span className="font-mono text-foreground">{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

function TrendTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  const current = payload.find((p) => p.name === "revenue")?.value ?? 0;
  const prevVal = dailyTrendData.find((d) => d.date === label)?.prev ?? null;
  const delta = prevVal !== null ? current - prevVal : null;
  const isUp = delta !== null && delta >= 0;
  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[160px]">
      <p className="font-semibold text-foreground mb-1 font-display">{label}</p>
      <p className="text-accent font-mono font-bold">{fmt(current)}</p>
      {delta !== null && (
        <p
          className={`text-xs mt-1 ${isUp ? "text-emerald-600" : "text-red-500"}`}
        >
          {isUp ? "▲" : "▼"} {fmt(Math.abs(delta))} vs prev day
        </p>
      )}
    </div>
  );
}

function CategoryTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[160px]">
      <p className="font-semibold text-foreground mb-2 font-display">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.color }} className="font-medium">
            {p.name}
          </span>
          <span className="font-mono text-foreground">{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

// ── Donut Center Text ─────────────────────────────────────────────────────────
function DonutCenter({ cx = 0, cy = 0 }: { cx?: number; cy?: number }) {
  return (
    <>
      <text
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        fontSize={11}
        fill="#9c7a5d"
        fontFamily="General Sans, sans-serif"
      >
        Total
      </text>
      <text
        x={cx}
        y={cy + 12}
        textAnchor="middle"
        fontSize={17}
        fontWeight="700"
        fill="#7B1C2E"
        fontFamily="Fraunces, serif"
      >
        ₹9,34,240
      </text>
    </>
  );
}

// ── Trend Icon ────────────────────────────────────────────────────────────────
function TrendIcon({ trend }: { trend: string }) {
  if (trend === "up")
    return <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />;
  if (trend === "down")
    return <TrendingDown className="w-3.5 h-3.5 text-red-500" />;
  return <Minus className="w-3.5 h-3.5 text-muted-foreground" />;
}

// ── Section Card Shell ────────────────────────────────────────────────────────
function ChartCard({
  title,
  subtitle,
  right,
  children,
  ocid,
}: {
  title: string;
  subtitle: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  ocid: string;
}) {
  return (
    <div
      className="bg-card rounded-xl border border-border shadow-subtle p-5"
      data-ocid={ocid}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="font-display font-semibold text-base text-foreground">
            {title}
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ReportsPage() {
  const [activePeriod, setActivePeriod] = useState<Period>("This Month");

  const periodAction = (
    <div className="flex items-center gap-2">
      <div className="flex rounded-lg border border-border overflow-hidden shadow-subtle">
        {PERIODS.map((p) => (
          <button
            type="button"
            key={p}
            data-ocid={`reports.period.${p.toLowerCase().replace(/\s+/g, "_")}`}
            onClick={() => setActivePeriod(p)}
            className={`px-3 py-1.5 text-xs font-semibold transition-smooth whitespace-nowrap ${
              activePeriod === p
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <Button
        size="sm"
        variant="outline"
        className="gap-1.5 text-xs font-semibold border-accent/40 text-accent hover:bg-accent/10 whitespace-nowrap"
        data-ocid="reports.export_pdf_button"
      >
        <Download className="w-3.5 h-3.5" />
        Export PDF
      </Button>
    </div>
  );

  const gstTotal = {
    taxable: gstData.reduce((s, r) => s + r.taxable, 0),
    cgst: gstData.reduce((s, r) => s + r.cgst, 0),
    sgst: gstData.reduce((s, r) => s + r.sgst, 0),
    total: gstData.reduce((s, r) => s + r.total, 0),
  };

  return (
    <div
      className="p-6 space-y-6 max-w-[1400px] mx-auto"
      data-ocid="reports.page"
    >
      {/* Header */}
      <PageHeader
        title="Reports & Analysis"
        subtitle="Performance Intelligence — April 2026"
        action={periodAction}
      />

      {/* KPI Row */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4"
        data-ocid="reports.kpi.section"
      >
        <KPICard
          label="Total Revenue"
          value="₹9,34,240"
          trend={14.2}
          trendLabel="vs March 2026"
          icon={<IndianRupee className="w-5 h-5 text-primary" />}
          iconBg="bg-primary/10"
        />
        <KPICard
          label="Total Bills"
          value="847"
          trend={8.3}
          trendLabel="vs March 2026"
          icon={<FileText className="w-5 h-5 text-accent" />}
          iconBg="bg-accent/10"
        />
        <KPICard
          label="Avg Bill Value"
          value="₹1,103"
          trend={5.6}
          trendLabel="per transaction"
          icon={<Receipt className="w-5 h-5 text-primary" />}
          iconBg="bg-primary/10"
        />
        <KPICard
          label="GST Collected"
          value="₹1,12,109"
          trendLabel="12% & 18% blended"
          icon={<CreditCard className="w-5 h-5 text-accent" />}
          iconBg="bg-accent/10"
        />
        <KPICard
          label="Top Branch"
          value="₹2,34,560"
          trendLabel="Chennai Central"
          icon={<MapPin className="w-5 h-5 text-primary" />}
          iconBg="bg-primary/10"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-[55fr_45fr] gap-5">
        {/* Grouped Bar — Branch Revenue */}
        <ChartCard
          title="Branch Revenue Comparison"
          subtitle="April vs March 2026 · All branches"
          ocid="reports.branch_revenue.card"
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={branchRevenueData} barGap={4} barCategoryGap="28%">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#ede0d0"
                vertical={false}
              />
              <XAxis
                dataKey="branch"
                tick={{
                  fontSize: 11,
                  fill: "#8b6a55",
                  fontFamily: "General Sans, sans-serif",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={fmtK}
                tick={{
                  fontSize: 10,
                  fill: "#8b6a55",
                  fontFamily: "General Sans, sans-serif",
                }}
                axisLine={false}
                tickLine={false}
                width={52}
              />
              <Tooltip content={<BranchTooltip />} />
              <Legend
                iconType="square"
                iconSize={10}
                wrapperStyle={{
                  fontSize: 11,
                  fontFamily: "General Sans, sans-serif",
                  paddingTop: 8,
                }}
              />
              <Bar
                dataKey="april"
                name="April 2026"
                fill="#7B1C2E"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="march"
                name="March 2026"
                fill="#C9963A"
                radius={[4, 4, 0, 0]}
                opacity={0.75}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Donut — Payment Distribution */}
        <ChartCard
          title="Payment Method Distribution"
          subtitle="April 2026 · By collection amount"
          ocid="reports.payment_method.card"
        >
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full sm:w-[200px] flex-shrink-0">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={paymentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {paymentData.map((e) => (
                      <Cell key={e.name} fill={e.color} />
                    ))}
                    <DonutCenter />
                  </Pie>
                  <Tooltip
                    formatter={(_value: number, name: string) => {
                      const found = paymentData.find((d) => d.name === name);
                      return [fmt(found?.amount ?? 0), name];
                    }}
                    contentStyle={{
                      borderRadius: "0.5rem",
                      border: "1px solid #ede0d0",
                      fontFamily: "General Sans, sans-serif",
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-3 w-full">
              {paymentData.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: p.color }}
                    />
                    <span className="text-xs text-muted-foreground font-medium">
                      {p.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-foreground font-mono">
                      {fmt(p.amount)}
                    </span>
                    <span className="text-xs text-muted-foreground ml-1.5">
                      ({p.value}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Daily Trend — Full Width */}
      <ChartCard
        title="Daily Revenue Trend"
        subtitle="April 1–14, 2026 · Daily collections vs daily average"
        right={
          <Badge className="bg-primary/10 text-primary border-0 text-xs font-semibold">
            Avg ₹81,000/day
          </Badge>
        }
        ocid="reports.daily_trend.card"
      >
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart
            data={dailyTrendData}
            margin={{ top: 8, right: 40, bottom: 0, left: 0 }}
          >
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7B1C2E" stopOpacity={0.14} />
                <stop offset="95%" stopColor="#7B1C2E" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#ede0d0"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{
                fontSize: 10,
                fill: "#8b6a55",
                fontFamily: "General Sans, sans-serif",
              }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={fmtK}
              tick={{
                fontSize: 10,
                fill: "#8b6a55",
                fontFamily: "General Sans, sans-serif",
              }}
              axisLine={false}
              tickLine={false}
              width={50}
            />
            <Tooltip content={<TrendTooltip />} />
            <ReferenceLine
              y={81000}
              stroke="#C9963A"
              strokeDasharray="5 4"
              strokeWidth={1.5}
              label={{
                value: "Avg ₹81K",
                position: "insideTopRight",
                fontSize: 10,
                fill: "#C9963A",
                fontFamily: "General Sans, sans-serif",
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              fill="url(#revGrad)"
              stroke="none"
            />
            <Line
              type="monotone"
              dataKey="revenue"
              name="revenue"
              stroke="#7B1C2E"
              strokeWidth={2.5}
              dot={{ fill: "#7B1C2E", r: 3.5, strokeWidth: 0 }}
              activeDot={{ fill: "#C9963A", r: 5, strokeWidth: 0 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Stacked Bar — Category Sales */}
        <ChartCard
          title="Product Category Sales"
          subtitle="By branch · Stacked by category type"
          ocid="reports.category_sales.card"
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryData} barCategoryGap="30%">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#ede0d0"
                vertical={false}
              />
              <XAxis
                dataKey="branch"
                tick={{
                  fontSize: 11,
                  fill: "#8b6a55",
                  fontFamily: "General Sans, sans-serif",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={fmtK}
                tick={{
                  fontSize: 10,
                  fill: "#8b6a55",
                  fontFamily: "General Sans, sans-serif",
                }}
                axisLine={false}
                tickLine={false}
                width={48}
              />
              <Tooltip content={<CategoryTooltip />} />
              <Legend
                iconType="square"
                iconSize={10}
                wrapperStyle={{
                  fontSize: 11,
                  fontFamily: "General Sans, sans-serif",
                  paddingTop: 8,
                }}
              />
              <Bar dataKey="frames" name="Frames" stackId="a" fill="#7B1C2E" />
              <Bar
                dataKey="canvas"
                name="Canvas Prints"
                stackId="a"
                fill="#C9963A"
              />
              <Bar
                dataKey="posters"
                name="Posters"
                stackId="a"
                fill="#8B7355"
              />
              <Bar
                dataKey="framed"
                name="Framed Images"
                stackId="a"
                fill="#D4A76A"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Table — Top 10 Products */}
        <ChartCard
          title="Top 10 Products by Revenue"
          subtitle="April 2026 · Ranked by total collection"
          ocid="reports.top_products.card"
        >
          <div className="overflow-x-auto -mx-1">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  {["Product", "Units", "Revenue", "% Total", "Trend"].map(
                    (h, i) => (
                      <th
                        key={h}
                        className={`py-2 px-2 text-muted-foreground font-semibold uppercase tracking-wide text-[10px] ${i === 0 ? "text-left" : i === 4 ? "text-center" : "text-right"}`}
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p, i) => (
                  <tr
                    key={p.name}
                    className="border-b border-border/40 hover:bg-muted/30 transition-colors"
                    data-ocid={`reports.top_products.item.${i + 1}`}
                  >
                    <td className="py-2 px-2">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-sm bg-primary/10 text-primary text-[9px] font-bold flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="font-medium text-foreground truncate max-w-[130px]">
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-muted-foreground">
                      {p.units}
                    </td>
                    <td className="py-2 px-2 text-right font-mono font-semibold text-accent">
                      {fmt(p.revenue)}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-foreground">
                      {p.pct}%
                    </td>
                    <td className="py-2 px-2">
                      <div className="flex justify-center">
                        <TrendIcon trend={p.trend} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </div>

      {/* GST Summary Table */}
      <div
        className="bg-card rounded-xl border border-border shadow-subtle p-5"
        data-ocid="reports.gst_summary.card"
      >
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="font-display font-semibold text-base text-foreground">
              GST Summary
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              April 2026 · CGST + SGST breakdown by HSN code
            </p>
          </div>
          <Badge className="bg-accent/10 text-accent border-0 text-xs font-semibold">
            Total GST {fmt(gstTotal.total)}
          </Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-primary/20">
                {[
                  "HSN Code",
                  "Description",
                  "Tax Rate",
                  "Taxable Value",
                  "CGST",
                  "SGST",
                  "Total GST",
                ].map((h, i) => (
                  <th
                    key={h}
                    className={`py-2.5 px-3 text-muted-foreground font-semibold uppercase tracking-wide text-[10px] ${
                      i === 0 || i === 1
                        ? "text-left"
                        : i === 2
                          ? "text-center"
                          : "text-right"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {gstData.map((row, i) => (
                <tr
                  key={row.desc}
                  className="border-b border-border/60 hover:bg-muted/20 transition-colors"
                  data-ocid={`reports.gst_summary.item.${i + 1}`}
                >
                  <td className="py-3 px-3 font-mono text-xs font-medium text-foreground">
                    {row.hsn}
                  </td>
                  <td className="py-3 px-3 text-foreground">{row.desc}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="badge-maroon">{row.rate}</span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-foreground">
                    {fmt(row.taxable)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-foreground">
                    {fmt(row.cgst)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-foreground">
                    {fmt(row.sgst)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-semibold text-accent">
                    {fmt(row.total)}
                  </td>
                </tr>
              ))}
              <tr className="bg-primary/5 border-t-2 border-primary/20">
                <td
                  className="py-3 px-3 font-bold text-primary font-display text-sm"
                  colSpan={3}
                >
                  TOTAL
                </td>
                <td className="py-3 px-3 text-right font-mono font-bold text-primary">
                  {fmt(gstTotal.taxable)}
                </td>
                <td className="py-3 px-3 text-right font-mono font-bold text-primary">
                  {fmt(gstTotal.cgst)}
                </td>
                <td className="py-3 px-3 text-right font-mono font-bold text-primary">
                  {fmt(gstTotal.sgst)}
                </td>
                <td className="py-3 px-3 text-right font-mono font-bold text-primary text-base">
                  {fmt(gstTotal.total)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
