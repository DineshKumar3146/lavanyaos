import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CreditCard,
  FileText,
  IndianRupee,
  MapPin,
  Package,
  Receipt,
  Users,
  Wallet,
} from "lucide-react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Label,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { StatusBadge } from "../components/StatusBadge";
import { bills, branches, inventoryItems } from "../data/sampleData";

// ── Color palette ──────────────────────────────────────────────────────────────
const MAROON = "#7B1C2E";
const GOLD = "#C9963A";
const BROWN = "#8B7355";
const LIGHT_GOLD = "#D4A76A";

// ── Per-branch static trend data (realistic variation) ─────────────────────────
const BRANCH_TRENDS: Record<string, { date: string; revenue: number }[]> = {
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
    { date: "Apr 14", revenue: 31800 },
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
    { date: "Apr 14", revenue: 25600 },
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
    { date: "Apr 14", revenue: 21200 },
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
    { date: "Apr 14", revenue: 19200 },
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
    { date: "Apr 14", revenue: 13200 },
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
    { date: "Apr 14", revenue: 15600 },
  ],
};

// Extended branch display data
const BRANCH_DISPLAY: Record<
  string,
  {
    staff: number;
    billsToday: number;
    revenue: number;
    paymentMix: { cash: number; upi: number; card: number; credit: number };
  }
> = {
  b1: {
    staff: 8,
    billsToday: 143,
    revenue: 234560,
    paymentMix: { cash: 28, upi: 54, card: 14, credit: 4 },
  },
  b2: {
    staff: 7,
    billsToday: 118,
    revenue: 189340,
    paymentMix: { cash: 32, upi: 48, card: 16, credit: 4 },
  },
  b3: {
    staff: 6,
    billsToday: 98,
    revenue: 156780,
    paymentMix: { cash: 40, upi: 42, card: 14, credit: 4 },
  },
  b4: {
    staff: 7,
    billsToday: 89,
    revenue: 143220,
    paymentMix: { cash: 35, upi: 45, card: 16, credit: 4 },
  },
  b5: {
    staff: 5,
    billsToday: 62,
    revenue: 98450,
    paymentMix: { cash: 45, upi: 38, card: 13, credit: 4 },
  },
  b6: {
    staff: 6,
    billsToday: 71,
    revenue: 112890,
    paymentMix: { cash: 38, upi: 46, card: 12, credit: 4 },
  },
};

// ── Helpers ────────────────────────────────────────────────────────────────────
function fmt(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}
function fmtK(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
}

// ── Metric Card ────────────────────────────────────────────────────────────────
interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
  alert?: boolean;
}
function MetricCard({
  icon,
  label,
  value,
  sub,
  accent,
  alert,
}: MetricCardProps) {
  return (
    <div
      className={`bg-card rounded-xl border shadow-subtle px-4 py-4 flex items-start gap-3 ${alert ? "border-red-200 bg-red-50/40" : "border-border"}`}
    >
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
          alert ? "bg-red-100" : accent ? "bg-accent/12" : "bg-primary/8"
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider leading-none mb-1.5">
          {label}
        </p>
        <p
          className={`text-xl font-bold font-display leading-none ${
            alert ? "text-red-600" : accent ? "text-accent" : "text-foreground"
          }`}
        >
          {value}
        </p>
        {sub && (
          <p className="text-[11px] text-muted-foreground mt-1 truncate">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Section Card ───────────────────────────────────────────────────────────────
function SectionCard({
  title,
  subtitle,
  right,
  children,
  ocid,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  ocid: string;
}) {
  return (
    <div
      className="bg-card rounded-xl border border-border shadow-subtle p-5"
      data-ocid={ocid}
    >
      <div className="flex items-start justify-between mb-4 gap-3">
        <div className="min-w-0">
          <h2 className="font-display font-semibold text-base text-foreground">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

// ── Custom Tooltips ────────────────────────────────────────────────────────────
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

function TrendTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value ?? 0;
  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-sm">
      <p className="font-semibold text-foreground mb-1 font-display">{label}</p>
      <p className="text-accent font-mono font-bold">{fmt(val)}</p>
    </div>
  );
}

function BarTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-sm min-w-[150px]">
      <p className="font-semibold text-foreground mb-1 font-display truncate max-w-[160px]">
        {label}
      </p>
      {payload.map((p) => (
        <div key={p.name} className="flex justify-between gap-4 text-xs">
          <span style={{ color: p.color }} className="font-medium">
            {p.name}
          </span>
          <span className="font-mono text-foreground">{p.value} units</span>
        </div>
      ))}
    </div>
  );
}

// ── Payment badge color ────────────────────────────────────────────────────────
function PaymentBadge({ mode }: { mode: string }) {
  const map: Record<string, string> = {
    Cash: "bg-primary/10 text-primary",
    UPI: "bg-accent/10 text-accent",
    Card: "bg-blue-50 text-blue-700",
    Credit: "bg-purple-50 text-purple-700",
  };
  return (
    <span
      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${map[mode] ?? "bg-muted text-muted-foreground"}`}
    >
      {mode}
    </span>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function BranchDetailPage() {
  const { branchId } = useParams({ strict: false }) as { branchId: string };
  const navigate = useNavigate();

  // Find branch from sampleData
  const branch = branches.find((b) => b.id === branchId);
  const display = branchId ? BRANCH_DISPLAY[branchId] : undefined;
  const trendData = branchId ? (BRANCH_TRENDS[branchId] ?? []) : [];

  if (!branch || !display) {
    return (
      <div
        className="flex flex-col items-center justify-center py-24 gap-4"
        data-ocid="branch_detail.not_found"
      >
        <Building2 className="w-12 h-12 text-muted-foreground/40" />
        <p className="text-lg font-display font-semibold text-foreground">
          Branch not found
        </p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/branches" })}
          className="gap-2 border-primary/30 text-primary hover:bg-primary/5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Branches
        </Button>
      </div>
    );
  }

  // Filtered data
  const branchBills = bills.filter((b) => b.branchId === branchId);
  const branchInventory = inventoryItems.filter((i) => i.branchId === branchId);
  const lowStockItems = branchInventory.filter(
    (i) => i.status === "low_stock" || i.status === "out_of_stock",
  );
  const recentBills = [...branchBills]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 10);

  // Payment donut data
  const paymentDonut = [
    { name: "Cash", value: display.paymentMix.cash, color: MAROON },
    { name: "UPI", value: display.paymentMix.upi, color: GOLD },
    { name: "Card", value: display.paymentMix.card, color: BROWN },
    { name: "Credit", value: display.paymentMix.credit, color: LIGHT_GOLD },
  ];

  // Top products by units sold from bills
  const productTotals: Record<
    string,
    { name: string; qty: number; revenue: number }
  > = {};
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
  const topProducts = Object.values(productTotals)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 6)
    .map((p) => ({ ...p, shortName: p.name.split(" ").slice(0, 3).join(" ") }));

  // KPI computations
  const totalBills = branchBills.length;
  const avgBill =
    totalBills > 0 ? Math.round(display.revenue / display.billsToday) : 0;
  const totalRevenue = display.revenue;

  return (
    <div className="space-y-6" data-ocid="branch_detail.page">
      {/* Back nav + header ──────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={() => navigate({ to: "/branches" })}
          className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-smooth w-fit group"
          data-ocid="branch_detail.back_button"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Branches
        </button>

        <div className="bg-card rounded-xl border border-border shadow-subtle px-6 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Branch icon */}
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-7 h-7 text-primary" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="font-display font-bold text-2xl text-primary leading-tight">
                  {branch.name}
                </h1>
                <span className="badge-gold text-[11px] px-2.5 py-1">
                  {branch.code}
                </span>
                <StatusBadge variant="success" dot>
                  Operational
                </StatusBadge>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  {branch.location}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 flex-shrink-0" />
                  {branch.manager}
                </span>
              </div>
            </div>

            <div className="flex-shrink-0 text-right">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Monthly Revenue
              </p>
              <p className="text-2xl font-bold font-display text-accent leading-tight">
                {fmt(totalRevenue)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Metrics Row ────────────────────────────────────────────────────── */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3"
        data-ocid="branch_detail.kpi_section"
      >
        <MetricCard
          icon={<IndianRupee className="w-5 h-5 text-accent" />}
          label="Total Revenue"
          value={fmtK(totalRevenue)}
          sub="April 2026"
          accent
        />
        <MetricCard
          icon={<Receipt className="w-5 h-5 text-primary" />}
          label="Bills Today"
          value={String(display.billsToday)}
          sub="Active sales"
        />
        <MetricCard
          icon={<FileText className="w-5 h-5 text-primary" />}
          label="Total Bills"
          value={String(totalBills)}
          sub="All time"
        />
        <MetricCard
          icon={<Wallet className="w-5 h-5 text-accent" />}
          label="Avg Bill Value"
          value={fmt(avgBill)}
          sub="Per transaction"
          accent
        />
        <MetricCard
          icon={<Users className="w-5 h-5 text-primary" />}
          label="Staff Count"
          value={String(display.staff)}
          sub="Active staff"
        />
        <MetricCard
          icon={
            <AlertTriangle
              className={`w-5 h-5 ${lowStockItems.length > 0 ? "text-red-500" : "text-primary"}`}
            />
          }
          label="Stock Alerts"
          value={String(lowStockItems.length)}
          sub={lowStockItems.length > 0 ? "Need attention" : "All good"}
          alert={lowStockItems.length > 0}
        />
      </div>

      {/* Charts Row 1: Revenue Trend + Payment Mix ──────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-[58fr_42fr] gap-5">
        {/* Area chart — Daily trend */}
        <SectionCard
          title="Daily Revenue Trend"
          subtitle={`Apr 1–14, 2026 · ${branch.name}`}
          right={
            <Badge className="bg-primary/10 text-primary border-0 text-xs font-semibold flex-shrink-0">
              {fmtK(Math.round(totalRevenue / 14))}/day avg
            </Badge>
          }
          ocid="branch_detail.revenue_trend.card"
        >
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart
              data={trendData}
              margin={{ top: 6, right: 16, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient
                  id={`grad_${branchId}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor={MAROON} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={MAROON} stopOpacity={0.01} />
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
                width={48}
              />
              <Tooltip content={<TrendTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                fill={`url(#grad_${branchId})`}
                stroke="none"
              />
              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke={MAROON}
                strokeWidth={2.5}
                dot={{ fill: MAROON, r: 3, strokeWidth: 0 }}
                activeDot={{ fill: GOLD, r: 5, strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* Donut — Payment methods */}
        <SectionCard
          title="Payment Method Mix"
          subtitle="April 2026 · By percentage"
          ocid="branch_detail.payment_mix.card"
        >
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-[190px] flex-shrink-0">
              <ResponsiveContainer width="100%" height={190}>
                <PieChart>
                  <Pie
                    data={paymentDonut}
                    cx="50%"
                    cy="50%"
                    innerRadius={54}
                    outerRadius={82}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {paymentDonut.map((e) => (
                      <Cell key={e.name} fill={e.color} />
                    ))}
                    <Label
                      content={({ viewBox }) => {
                        if (
                          !viewBox ||
                          !("cx" in viewBox) ||
                          !("cy" in viewBox)
                        )
                          return null;
                        const cx = viewBox.cx ?? 0;
                        const cy = viewBox.cy ?? 0;
                        return (
                          <>
                            <text
                              x={cx}
                              y={cy - 8}
                              textAnchor="middle"
                              fontSize={10}
                              fill="#9c7a5d"
                              fontFamily="General Sans, sans-serif"
                            >
                              Total
                            </text>
                            <text
                              x={cx}
                              y={cy + 12}
                              textAnchor="middle"
                              fontSize={15}
                              fontWeight="700"
                              fill={MAROON}
                              fontFamily="Fraunces, serif"
                            >
                              {fmt(totalRevenue)}
                            </text>
                          </>
                        );
                      }}
                      position="center"
                    />
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      `${value}%`,
                      name,
                    ]}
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
              {paymentDonut.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between gap-2"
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
                      {p.value}%
                    </span>
                    <span className="text-xs text-muted-foreground ml-1.5">
                      {fmt(Math.round((totalRevenue * p.value) / 100))}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Charts Row 2: Top Products + Inventory ────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Bar chart — top products */}
        <SectionCard
          title="Top Products by Revenue"
          subtitle={`${branch.name} · April 2026`}
          ocid="branch_detail.top_products.card"
        >
          {topProducts.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={topProducts}
                layout="vertical"
                margin={{ top: 0, right: 16, bottom: 0, left: 4 }}
                barCategoryGap="20%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#ede0d0"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tickFormatter={fmtK}
                  tick={{
                    fontSize: 10,
                    fill: "#8b6a55",
                    fontFamily: "General Sans, sans-serif",
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  tick={{
                    fontSize: 10,
                    fill: "#8b6a55",
                    fontFamily: "General Sans, sans-serif",
                  }}
                  axisLine={false}
                  tickLine={false}
                  width={110}
                />
                <Tooltip content={<BarTooltip />} />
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
                  dataKey="revenue"
                  name="Revenue (₹)"
                  fill={MAROON}
                  radius={[0, 4, 4, 0]}
                />
                <Bar
                  dataKey="qty"
                  name="Qty Sold"
                  fill={GOLD}
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div
              className="flex flex-col items-center justify-center h-[260px] text-muted-foreground gap-2"
              data-ocid="branch_detail.top_products.empty_state"
            >
              <Package className="w-10 h-10 opacity-30" />
              <p className="text-sm font-medium">No product data yet</p>
            </div>
          )}
        </SectionCard>

        {/* Inventory status */}
        <SectionCard
          title="Inventory Status"
          subtitle={`${branch.name} · Stock levels`}
          right={
            lowStockItems.length > 0 ? (
              <Badge
                variant="destructive"
                className="text-[10px] px-2 py-0.5 h-auto flex-shrink-0"
              >
                {lowStockItems.length} Alert
                {lowStockItems.length > 1 ? "s" : ""}
              </Badge>
            ) : (
              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] px-2 py-0.5 h-auto flex-shrink-0">
                All Good
              </Badge>
            )
          }
          ocid="branch_detail.inventory.card"
        >
          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {branchInventory.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-10 text-muted-foreground gap-2"
                data-ocid="branch_detail.inventory.empty_state"
              >
                <Package className="w-8 h-8 opacity-30" />
                <p className="text-sm font-medium">No inventory records</p>
              </div>
            ) : (
              branchInventory.map((item, idx) => {
                const isLow = item.status === "low_stock";
                const isOut = item.status === "out_of_stock";
                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-smooth ${
                      isOut
                        ? "bg-red-50 border-red-100"
                        : isLow
                          ? "bg-amber-50 border-amber-100"
                          : "bg-muted/20 border-border/60"
                    }`}
                    data-ocid={`branch_detail.inventory.item.${idx + 1}`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        isOut
                          ? "bg-red-500"
                          : isLow
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                      }`}
                    />
                    <p className="flex-1 text-xs font-medium text-foreground truncate min-w-0">
                      {item.productName}
                    </p>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className={`text-xs font-bold font-mono ${isOut ? "text-red-600" : isLow ? "text-amber-700" : "text-foreground"}`}
                      >
                        {item.currentStock} pcs
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          isOut
                            ? "bg-red-100 text-red-700"
                            : isLow
                              ? "bg-amber-100 text-amber-700"
                              : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {isOut ? "Out" : isLow ? "Low" : "OK"}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </SectionCard>
      </div>

      {/* Recent Bills Table ──────────────────────────────────────────────────── */}
      <SectionCard
        title="Recent Bills"
        subtitle={`${branch.name} · Last ${recentBills.length} transactions`}
        right={
          <Badge className="bg-accent/10 text-accent border-0 text-xs font-semibold flex-shrink-0">
            {branchBills.length} total bills
          </Badge>
        }
        ocid="branch_detail.recent_bills.card"
      >
        {recentBills.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-2"
            data-ocid="branch_detail.recent_bills.empty_state"
          >
            <FileText className="w-10 h-10 opacity-30" />
            <p className="text-sm font-medium">No bills yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-1">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="text-[10px] uppercase tracking-wider font-semibold">
                    Bill No.
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider font-semibold">
                    Date
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider font-semibold">
                    Customer
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider font-semibold">
                    Items
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider font-semibold text-right">
                    Amount
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider font-semibold">
                    Payment
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider font-semibold">
                    GST
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentBills.map((bill, idx) => (
                  <TableRow
                    key={bill.id}
                    className="hover:bg-muted/20 transition-smooth"
                    data-ocid={`branch_detail.recent_bills.item.${idx + 1}`}
                  >
                    <TableCell className="font-mono text-xs font-semibold text-primary">
                      {bill.billNumber}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(bill.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "2-digit",
                      })}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          {bill.customerName}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {bill.customerPhone}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {bill.items.length} item{bill.items.length > 1 ? "s" : ""}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-sm font-bold text-accent font-mono font-display">
                        {fmt(bill.grandTotal)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <PaymentBadge mode={bill.paymentMode} />
                    </TableCell>
                    <TableCell>
                      {bill.isGSTBill ? (
                        <div className="flex items-center gap-1">
                          <CreditCard className="w-3 h-3 text-primary/60" />
                          <span className="text-[10px] font-semibold text-primary">
                            {fmt(bill.totalGST)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-muted-foreground">
                          —
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </SectionCard>
    </div>
  );
}
