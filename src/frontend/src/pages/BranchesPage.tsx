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
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Building2,
  ChevronRight,
  Clock,
  Plus,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { useApp } from "../context/AppContext";
import { inventoryItems } from "../data/sampleData";

// ---------------------------------------------------------------------------
// Branch data with extended fields required by this page
// ---------------------------------------------------------------------------
interface BranchDetail {
  id: string;
  code: string;
  name: string;
  location: string;
  manager: string;
  revenue: number;
  billsToday: number;
  staff: number;
  isOperational: boolean;
  stockAlerts: number;
  lastActivity: string;
  paymentMix: { cash: number; upi: number; card: number };
}

const branchDetails: BranchDetail[] = [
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
    paymentMix: { cash: 28, upi: 54, card: 18 },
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
    paymentMix: { cash: 32, upi: 48, card: 20 },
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
    paymentMix: { cash: 40, upi: 42, card: 18 },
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
    paymentMix: { cash: 35, upi: 45, card: 20 },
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
    paymentMix: { cash: 45, upi: 38, card: 17 },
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
    paymentMix: { cash: 38, upi: 46, card: 16 },
  },
];

const TOTAL_BRANCHES = 6;
const TOTAL_STAFF = 43;
const TODAYS_BILLS = 847;
const OPERATIONAL = 6;
const topRevenue = Math.max(...branchDetails.map((b) => b.revenue));

// ---------------------------------------------------------------------------
// KPI Strip
// ---------------------------------------------------------------------------
interface KpiBoxProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
}

function KpiBox({ icon, label, value, accent }: KpiBoxProps) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-subtle px-4 py-3.5 flex items-center gap-3 min-w-0">
      <div
        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${accent ? "bg-accent/12" : "bg-primary/8"}`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider leading-none mb-1 truncate">
          {label}
        </p>
        <p
          className={`text-lg font-bold font-display leading-none truncate ${accent ? "text-accent" : "text-foreground"}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Branch Card
// ---------------------------------------------------------------------------
function BranchCard({
  branch,
  rank,
  onViewDetails,
}: {
  branch: BranchDetail;
  rank: number;
  onViewDetails: (id: string) => void;
}) {
  const barPct = Math.round((branch.revenue / topRevenue) * 100);
  const hasAlerts = branch.stockAlerts > 0;
  const initials = branch.manager
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const avgBill =
    branch.billsToday > 0 ? Math.round(branch.revenue / branch.billsToday) : 0;

  return (
    <div
      className="bg-card rounded-xl border border-border shadow-subtle hover:shadow-elevated transition-smooth flex flex-col"
      data-ocid={`branches.branch_card.item.${rank}`}
    >
      {/* Card top */}
      <div className="px-5 pt-5 pb-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-bold text-primary text-base leading-tight truncate">
              {branch.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">
              {branch.location}
            </p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span className="badge-gold text-[10px] px-2 py-0.5">
              {branch.code}
            </span>
          </div>
        </div>

        {/* Manager + status */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-[10px] font-bold text-primary">
              {initials}
            </span>
          </div>
          <p className="text-xs text-foreground font-medium truncate flex-1">
            {branch.manager}
          </p>
          <StatusBadge variant="success" dot>
            {branch.isOperational ? "Operational" : "Inactive"}
          </StatusBadge>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-3 divide-x divide-border/60 mb-4">
          <div className="pr-3 text-center">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              Revenue
            </p>
            <p className="text-sm font-bold text-accent font-display">
              ₹{(branch.revenue / 1000).toFixed(0)}K
            </p>
          </div>
          <div className="px-3 text-center">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              Bills Today
            </p>
            <p className="text-sm font-bold text-foreground font-display">
              {branch.billsToday}
            </p>
          </div>
          <div className="pl-3 text-center">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              Staff
            </p>
            <p className="text-sm font-bold text-foreground font-display">
              {branch.staff}
            </p>
          </div>
        </div>

        {/* Revenue bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-muted-foreground">
              vs. top branch
            </span>
            <span className="text-[10px] font-semibold text-accent">
              {barPct}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-500"
              style={{ width: `${barPct}%` }}
            />
          </div>
        </div>

        {/* Avg bill */}
        <div className="text-[11px] text-muted-foreground">
          Avg. bill value:{" "}
          <span className="font-semibold text-foreground">
            ₹{avgBill.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Alert strip */}
      {hasAlerts && (
        <div className="mx-5 mb-3 flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          <AlertTriangle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
          <span className="text-xs font-semibold text-red-600">
            {branch.stockAlerts} Low Stock{" "}
            {branch.stockAlerts === 1 ? "Item" : "Items"}
          </span>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto border-t border-border/60 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="w-3 h-3 flex-shrink-0" />
          <span className="text-[11px]">{branch.lastActivity}</span>
        </div>
        <button
          type="button"
          onClick={() => onViewDetails(branch.id)}
          className="text-xs font-semibold text-accent hover:text-accent/80 flex items-center gap-0.5 transition-smooth"
          data-ocid={`branches.view_details.item.${rank}`}
        >
          View Details
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Performance Table
// ---------------------------------------------------------------------------
type SortKey = "name" | "revenue" | "billsToday" | "avgBill" | "staff";
type SortDir = "asc" | "desc";

function PerformanceTable() {
  const [sortKey, setSortKey] = useState<SortKey>("revenue");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sorted = [...branchDetails].sort((a, b) => {
    const getVal = (x: BranchDetail) => {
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

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col)
      return <ArrowUpDown className="w-3 h-3 text-muted-foreground/50" />;
    return sortDir === "asc" ? (
      <ArrowUp className="w-3 h-3 text-accent" />
    ) : (
      <ArrowDown className="w-3 h-3 text-accent" />
    );
  };

  const SortTh = ({
    col,
    children,
    right,
  }: {
    col: SortKey;
    children: React.ReactNode;
    right?: boolean;
  }) => (
    <TableHead
      className={`cursor-pointer select-none hover:text-foreground transition-smooth whitespace-nowrap ${right ? "text-right" : ""}`}
      onClick={() => handleSort(col)}
      data-ocid={`branches.table_sort.${col}`}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        <SortIcon col={col} />
      </span>
    </TableHead>
  );

  return (
    <div className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-accent" />
        <h2 className="font-display font-bold text-foreground text-sm">
          Branch Performance Comparison
        </h2>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30">
              <TableHead className="w-8 text-center text-muted-foreground/60">
                #
              </TableHead>
              <SortTh col="name">Branch</SortTh>
              <SortTh col="revenue" right>
                Revenue
              </SortTh>
              <SortTh col="billsToday" right>
                Bills Today
              </SortTh>
              <SortTh col="avgBill" right>
                Avg. Bill
              </SortTh>
              <SortTh col="staff" right>
                Staff
              </SortTh>
              <TableHead>Payment Mix</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((b, idx) => {
              const avgBill =
                b.billsToday > 0 ? Math.round(b.revenue / b.billsToday) : 0;
              return (
                <TableRow
                  key={b.id}
                  className="hover:bg-muted/20 transition-smooth"
                  data-ocid={`branches.perf_table.item.${idx + 1}`}
                >
                  <TableCell className="text-center text-xs text-muted-foreground font-medium w-8">
                    {idx + 1}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold text-foreground text-sm font-display">
                        {b.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {b.code} · {b.manager}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="text-sm font-bold text-accent font-display">
                      ₹{b.revenue.toLocaleString("en-IN")}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="text-sm font-semibold text-foreground">
                      {b.billsToday}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="text-sm text-foreground">
                      ₹{avgBill.toLocaleString("en-IN")}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="text-sm text-foreground">{b.staff}</span>
                  </TableCell>
                  <TableCell>
                    <PaymentMixBar mix={b.paymentMix} />
                  </TableCell>
                  <TableCell>
                    {b.stockAlerts > 0 ? (
                      <div className="flex items-center gap-1.5">
                        <StatusBadge variant="success" dot>
                          Active
                        </StatusBadge>
                        <Badge
                          variant="destructive"
                          className="text-[10px] px-1.5 py-0.5 h-auto"
                        >
                          {b.stockAlerts} alert
                          {b.stockAlerts > 1 ? "s" : ""}
                        </Badge>
                      </div>
                    ) : (
                      <StatusBadge variant="success" dot>
                        Operational
                      </StatusBadge>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function PaymentMixBar({
  mix,
}: {
  mix: { cash: number; upi: number; card: number };
}) {
  return (
    <div className="flex items-center gap-2 min-w-[120px]">
      <div className="flex-1 h-2 rounded-full overflow-hidden flex gap-0.5">
        <div
          className="bg-primary h-full rounded-l-full"
          style={{ width: `${mix.cash}%` }}
          title={`Cash ${mix.cash}%`}
        />
        <div
          className="bg-accent h-full"
          style={{ width: `${mix.upi}%` }}
          title={`UPI ${mix.upi}%`}
        />
        <div
          className="bg-primary/40 h-full rounded-r-full"
          style={{ width: `${mix.card}%` }}
          title={`Card ${mix.card}%`}
        />
      </div>
      <span className="text-[10px] text-muted-foreground whitespace-nowrap">
        {mix.cash}% / {mix.upi}% / {mix.card}%
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function BranchesPage() {
  const { currentRole } = useApp();
  const navigate = useNavigate();
  const isSuperAdmin = currentRole === "super_admin";

  // For branch manager view, show only their branch
  const visibleBranches =
    currentRole === "branch_manager"
      ? branchDetails.slice(0, 1)
      : branchDetails;

  const totalAlerts = branchDetails.reduce((s, b) => s + b.stockAlerts, 0);

  // Compute live low-stock count from inventory
  const liveAlerts = inventoryItems.filter(
    (i) => i.status === "low_stock" || i.status === "out_of_stock",
  ).length;

  const handleViewDetails = (id: string) => {
    navigate({ to: "/branches/$branchId", params: { branchId: id } });
  };

  return (
    <div data-ocid="branches.page" className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Branch Overview"
        subtitle="Performance across all locations"
        action={
          isSuperAdmin ? (
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle gap-1.5"
              data-ocid="branches.add_branch_button"
            >
              <Plus className="w-4 h-4" />
              Add Branch
            </Button>
          ) : undefined
        }
      />

      {/* KPI Summary Strip */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3"
        data-ocid="branches.kpi_strip"
      >
        <KpiBox
          icon={<Building2 className="w-4 h-4 text-primary" />}
          label="Total Branches"
          value={String(TOTAL_BRANCHES)}
        />
        <KpiBox
          icon={<Users className="w-4 h-4 text-primary" />}
          label="Total Staff"
          value={String(TOTAL_STAFF)}
        />
        <KpiBox
          icon={<Wallet className="w-4 h-4 text-accent" />}
          label="Monthly Revenue"
          value="₹9,34,240"
          accent
        />
        <KpiBox
          icon={<TrendingUp className="w-4 h-4 text-accent" />}
          label="Today's Bills"
          value={String(TODAYS_BILLS)}
          accent
        />
        <KpiBox
          icon={<Zap className="w-4 h-4 text-primary" />}
          label="Avg Rev / Branch"
          value="₹1,55,707"
        />
        <KpiBox
          icon={
            <span className="w-4 h-4 rounded-full bg-emerald-500 flex-shrink-0 inline-block" />
          }
          label="Operational"
          value={`${OPERATIONAL}/${TOTAL_BRANCHES}`}
        />
      </div>

      {/* Stock alert banner */}
      {totalAlerts > 0 && isSuperAdmin && (
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-5 py-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800">
            <span className="font-semibold">{liveAlerts} inventory alerts</span>{" "}
            across branches require attention.
          </p>
          <button
            type="button"
            className="ml-auto text-xs font-semibold text-amber-700 hover:text-amber-900 transition-smooth whitespace-nowrap"
          >
            View Inventory →
          </button>
        </div>
      )}

      {/* Branch Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleBranches.map((branch, idx) => (
          <BranchCard
            key={branch.id}
            branch={branch}
            rank={idx + 1}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>

      {/* Performance Table */}
      {isSuperAdmin && <PerformanceTable />}
    </div>
  );
}
