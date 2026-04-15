import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Receipt,
  Store,
  TrendingUp,
  UserPlus,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KPICard } from "../components/KPICard";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { branches, inventoryItems } from "../data/sampleData";

// ─── Chart data ──────────────────────────────────────────────────────────────

const branchRevenueData = [
  { name: "Chn Central", revenue: 234560 },
  { name: "T. Nagar", revenue: 189340 },
  { name: "Velachery", revenue: 156780 },
  { name: "Mylapore", revenue: 143220 },
  { name: "Anna Nagar", revenue: 112890 },
  { name: "Tambaram", revenue: 98450 },
];

const paymentSplitData = [
  { name: "Cash", value: 42 },
  { name: "UPI", value: 31 },
  { name: "Card", value: 18 },
  { name: "Credit", value: 9 },
];

const PAYMENT_COLORS = ["#7B1C2E", "#C9963A", "#9B8B7E", "#B5566A"];

const dailySalesData = [
  { day: "Apr 1", amount: 18500 },
  { day: "Apr 2", amount: 22300 },
  { day: "Apr 3", amount: 19800 },
  { day: "Apr 4", amount: 25600 },
  { day: "Apr 5", amount: 21000 },
  { day: "Apr 6", amount: 28400 },
  { day: "Apr 7", amount: 24500 },
  { day: "Apr 8", amount: 19200 },
  { day: "Apr 9", amount: 26800 },
  { day: "Apr 10", amount: 23400 },
  { day: "Apr 11", amount: 31200 },
  { day: "Apr 12", amount: 27600 },
  { day: "Apr 13", amount: 29800 },
  { day: "Apr 14", amount: 34200 },
];

const dailyAvg = Math.round(
  dailySalesData.reduce((s, d) => s + d.amount, 0) / dailySalesData.length,
);

// ─── Activity feed ───────────────────────────────────────────────────────────

type ActivityType = "bill" | "alert" | "customer";

interface Activity {
  id: string;
  type: ActivityType;
  description: string;
  branch: string;
  time: string;
}

const recentActivity: Activity[] = [
  {
    id: "a1",
    type: "bill",
    description: "Bill #HC-2026-1847 created · ₹2,450 · Cash",
    branch: "T. Nagar",
    time: "2 mins ago",
  },
  {
    id: "a2",
    type: "alert",
    description: "Low stock alert: Ganesha Canvas 16×20 · 3 units left",
    branch: "Velachery",
    time: "10 mins ago",
  },
  {
    id: "a3",
    type: "customer",
    description: "New customer registered: Meena R.",
    branch: "Chennai Central",
    time: "25 mins ago",
  },
  {
    id: "a4",
    type: "bill",
    description: "Bill #TN-2026-1844 created · ₹5,680 · UPI",
    branch: "T. Nagar",
    time: "38 mins ago",
  },
  {
    id: "a5",
    type: "alert",
    description: "Out of stock: Murugan Kavadi 20×28",
    branch: "Anna Nagar",
    time: "1 hr ago",
  },
  {
    id: "a6",
    type: "bill",
    description: "Bill #VL-2026-1841 created · ₹3,920 · Card",
    branch: "Velachery",
    time: "1 hr 20 mins ago",
  },
];

const activityBorderColor: Record<ActivityType, string> = {
  bill: "border-l-[#C9963A]",
  alert: "border-l-[#7B1C2E]",
  customer: "border-l-emerald-500",
};

const ActivityIcon = ({ type }: { type: ActivityType }) => {
  if (type === "bill")
    return <Receipt className="w-3.5 h-3.5 text-accent flex-shrink-0" />;
  if (type === "alert")
    return <AlertTriangle className="w-3.5 h-3.5 text-primary flex-shrink-0" />;
  return <UserPlus className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />;
};

// ─── Branch table ─────────────────────────────────────────────────────────────

const branchTableData = [
  {
    name: "Chennai Central",
    code: "HC-001",
    revenue: 234560,
    billsToday: 23,
    staff: 6,
    status: "Operational" as const,
  },
  {
    name: "T. Nagar",
    code: "TN-001",
    revenue: 189340,
    billsToday: 18,
    staff: 5,
    status: "Operational" as const,
  },
  {
    name: "Velachery",
    code: "VL-001",
    revenue: 156780,
    billsToday: 14,
    staff: 5,
    status: "Alert" as const,
  },
  {
    name: "Mylapore",
    code: "ML-001",
    revenue: 143220,
    billsToday: 12,
    staff: 4,
    status: "Operational" as const,
  },
  {
    name: "Anna Nagar",
    code: "AN-001",
    revenue: 112890,
    billsToday: 10,
    staff: 4,
    status: "Alert" as const,
  },
  {
    name: "Tambaram",
    code: "TB-001",
    revenue: 98450,
    billsToday: 8,
    staff: 3,
    status: "Operational" as const,
  },
];

// ─── Tooltip formatters ──────────────────────────────────────────────────────

const rupeeFormatter = (v: number) =>
  `₹${v.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

function BarTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-elevated">
      <p className="text-xs font-semibold text-foreground mb-0.5">{label}</p>
      <p className="text-sm font-bold text-accent">
        {rupeeFormatter(payload[0].value)}
      </p>
    </div>
  );
}

function LineTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-elevated">
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className="text-sm font-bold text-foreground">
        {rupeeFormatter(payload[0].value)}
      </p>
    </div>
  );
}

// ─── Custom legend for Pie ───────────────────────────────────────────────────

function PieLegend() {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-3">
      {paymentSplitData.map((entry, idx) => (
        <div key={entry.name} className="flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
            style={{ backgroundColor: PAYMENT_COLORS[idx] }}
          />
          <span className="text-xs text-muted-foreground">
            {entry.name}{" "}
            <span className="font-semibold text-foreground">
              {entry.value}%
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const totalRevenue = branches.reduce((s, b) => s + b.revenue, 0);
  const criticalAlerts = inventoryItems.filter(
    (i) => i.status === "out_of_stock",
  ).length;
  const totalAlerts = inventoryItems.filter(
    (i) => i.status !== "in_stock",
  ).length;

  return (
    <div data-ocid="dashboard.page" className="space-y-6">
      {/* ── Page Header ── */}
      <PageHeader
        title="Command Center"
        subtitle="All Branch Overview — April 2026"
        action={
          <Button
            className="bg-accent hover:bg-accent/90 text-foreground font-semibold shadow-elevated border-0 gap-2"
            data-ocid="dashboard.export_report_button"
          >
            <Download className="w-3.5 h-3.5" />
            Export Report
          </Button>
        }
      />

      {/* ── KPI Row ── */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        data-ocid="dashboard.kpi_section"
      >
        <KPICard
          label="Total Revenue"
          value="₹9,34,240"
          trend={14.2}
          trendLabel="vs last month"
          icon={<TrendingUp className="w-5 h-5 text-accent" />}
          iconBg="bg-accent/10"
        />
        <KPICard
          label="Total Bills Today"
          value="847"
          trend={8.3}
          trendLabel="vs yesterday"
          icon={<Receipt className="w-5 h-5 text-primary" />}
          iconBg="bg-primary/10"
        />
        <KPICard
          label="Active Branches"
          value="6 / 6"
          trendLabel="All operational"
          icon={<Store className="w-5 h-5 text-emerald-600" />}
          iconBg="bg-emerald-50"
        />
        <div
          className="bg-card rounded-xl p-5 border border-border shadow-subtle hover:shadow-elevated transition-smooth flex flex-col gap-4"
          data-ocid="dashboard.kpi_stock_alerts"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-red-50">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-red-50 text-red-600">
                <Zap className="w-3 h-3" />
                {criticalAlerts} critical
              </span>
            </div>
          </div>
          <div>
            <p className="kpi-value">{totalAlerts}</p>
            <p className="kpi-label mt-1">Pending Stock Alerts</p>
            <p className="text-xs text-muted-foreground mt-1">
              {criticalAlerts} items out of stock
            </p>
          </div>
        </div>
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Bar Chart — Branch Revenue */}
        <div
          className="xl:col-span-3 bg-card rounded-xl border border-border shadow-subtle p-5"
          data-ocid="dashboard.branch_revenue_chart"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-base text-foreground">
                Revenue by Branch
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                April 2026 — all 6 locations
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={branchRevenueData}
              margin={{ top: 4, right: 8, left: 0, bottom: 4 }}
              barSize={32}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.88 0.02 70)"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "oklch(0.45 0.01 0)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}K`}
                tick={{ fontSize: 11, fill: "oklch(0.45 0.01 0)" }}
                tickLine={false}
                axisLine={false}
                width={52}
              />
              <Tooltip
                content={<BarTooltip />}
                cursor={{ fill: "oklch(0.92 0.04 70 / 0.5)" }}
              />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                {branchRevenueData.map((entry, idx) => (
                  <Cell
                    key={entry.name}
                    fill={idx === 0 ? "#7B1C2E" : "#C9963A"}
                    fillOpacity={idx === 0 ? 1 : 0.85}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut — Payment Split */}
        <div
          className="xl:col-span-2 bg-card rounded-xl border border-border shadow-subtle p-5 flex flex-col"
          data-ocid="dashboard.payment_split_chart"
        >
          <div className="mb-4">
            <h3 className="font-display font-semibold text-base text-foreground">
              Payment Method Split
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              April 2026 · 847 total bills
            </p>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={paymentSplitData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {paymentSplitData.map((entry, idx) => (
                    <Cell key={entry.name} fill={PAYMENT_COLORS[idx]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [`${v}%`, "Share"]}
                  contentStyle={{
                    background: "oklch(1.0 0 0)",
                    border: "1px solid oklch(0.88 0.02 70)",
                    borderRadius: "0.5rem",
                    fontSize: 12,
                  }}
                />
                <Legend content={<PieLegend />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="text-center -mt-2">
              <p className="text-2xl font-bold font-display text-foreground">
                847
              </p>
              <p className="text-xs text-muted-foreground">Total Bills</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Line Chart — Daily Sales ── */}
      <div
        className="bg-card rounded-xl border border-border shadow-subtle p-5"
        data-ocid="dashboard.daily_sales_chart"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-display font-semibold text-base text-foreground">
              Daily Sales Trend — Last 14 Days
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Apr 1–14, 2026 · Daily collection across all branches
            </p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0 ml-4">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-xs text-muted-foreground">
              Avg:{" "}
              <span className="font-semibold text-foreground">
                {rupeeFormatter(dailyAvg)}
              </span>
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart
            data={dailySalesData}
            margin={{ top: 8, right: 8, left: 0, bottom: 4 }}
          >
            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C9963A" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#C9963A" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.88 0.02 70)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 11, fill: "oklch(0.45 0.01 0)" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}K`}
              tick={{ fontSize: 11, fill: "oklch(0.45 0.01 0)" }}
              tickLine={false}
              axisLine={false}
              width={52}
            />
            <Tooltip
              content={<LineTooltip />}
              cursor={{
                stroke: "#C9963A",
                strokeWidth: 1,
                strokeDasharray: "4 4",
              }}
            />
            <ReferenceLine
              y={dailyAvg}
              stroke="#C9963A"
              strokeDasharray="5 4"
              strokeOpacity={0.6}
              label={{
                value: "Avg",
                position: "right",
                fontSize: 10,
                fill: "#C9963A",
              }}
            />
            <Area
              type="monotone"
              dataKey="amount"
              stroke="#C9963A"
              strokeWidth={2.5}
              fill="url(#goldGrad)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#C9963A",
                strokeWidth: 2,
                stroke: "#fff",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ── Bottom Row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 pb-2">
        {/* Recent Activity */}
        <div
          className="bg-card rounded-xl border border-border shadow-subtle"
          data-ocid="dashboard.recent_activity"
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-border">
            <h3 className="font-display font-semibold text-base text-foreground">
              Recent Activity
            </h3>
            <Link
              to="/bills"
              className="text-xs text-accent hover:underline"
              data-ocid="dashboard.activity.view_all_link"
            >
              View All
            </Link>
          </div>
          <div className="divide-y divide-border/50">
            {recentActivity.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-start gap-3 px-5 py-3.5 border-l-[3px] ${activityBorderColor[item.type]} hover:bg-muted/30 transition-smooth`}
                data-ocid={`dashboard.activity.item.${idx + 1}`}
              >
                <div className="mt-0.5">
                  <ActivityIcon type={item.type} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground leading-snug">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="badge-maroon text-[10px] px-2 py-0.5">
                      {item.branch}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {item.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Branch Status Table */}
        <div
          className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden"
          data-ocid="dashboard.branch_status_table"
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-border">
            <h3 className="font-display font-semibold text-base text-foreground">
              Branch Status
            </h3>
            <Link
              to="/branches"
              className="text-xs text-accent hover:underline"
              data-ocid="dashboard.branch_status.view_all_link"
            >
              Manage
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-5 py-2.5 text-xs font-semibold text-muted-foreground">
                    Branch
                  </th>
                  <th className="text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Revenue
                  </th>
                  <th className="text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Bills
                  </th>
                  <th className="text-right px-3 py-2.5 text-xs font-semibold text-muted-foreground">
                    Staff
                  </th>
                  <th className="text-center px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {branchTableData.map((branch, idx) => (
                  <tr
                    key={branch.code}
                    className="border-b border-border/50 hover:bg-muted/30 transition-smooth group"
                    data-ocid={`dashboard.branch_status.item.${idx + 1}`}
                  >
                    <td className="px-5 py-3">
                      <div>
                        <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-smooth">
                          {branch.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground font-mono">
                          {branch.code}
                        </p>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-sm font-bold text-accent">
                        ₹{(branch.revenue / 1000).toFixed(1)}K
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-sm font-medium text-foreground">
                        {branch.billsToday}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-sm text-muted-foreground">
                        {branch.staff}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <StatusBadge
                        dot
                        variant={
                          branch.status === "Operational" ? "success" : "danger"
                        }
                      >
                        {branch.status}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Revenue vs last month mini-summary */}
          <div className="px-5 py-3 bg-muted/20 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Total monthly revenue
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-foreground">
                ₹{(totalRevenue / 1000).toFixed(1)}K
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-600">
                <ArrowUpRight className="w-3.5 h-3.5" />
                +14.2%
              </span>
              <ArrowDownRight className="hidden" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
