import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  MapPin,
  Package,
  Phone,
  Search,
  ShoppingCart,
  Tag,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { branches, sampleOrders } from "../data/sampleData";
import type {
  OnlineOrder,
  OnlineOrderStatus,
  OnlinePaymentMode,
} from "../types";

// ─── helpers ──────────────────────────────────────────────────────────────────

function formatINR(n: number) {
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ─── Status config ─────────────────────────────────────────────────────────────

type StatusVariant =
  | "gold"
  | "info"
  | "warning"
  | "success"
  | "danger"
  | "neutral";

const statusConfig: Record<
  OnlineOrderStatus,
  { label: string; variant: StatusVariant; dot?: boolean }
> = {
  pending: { label: "Pending", variant: "gold", dot: true },
  confirmed: { label: "Confirmed", variant: "gold", dot: true },
  processing: { label: "Processing", variant: "info", dot: true },
  shipped: { label: "Shipped", variant: "warning", dot: true },
  delivered: { label: "Delivered", variant: "success", dot: true },
  cancelled: { label: "Cancelled", variant: "danger", dot: true },
};

const paymentModeConfig: Record<
  OnlinePaymentMode,
  { label: string; variant: StatusVariant }
> = {
  UPI: { label: "UPI", variant: "info" },
  Card: { label: "Card", variant: "gold" },
  NetBanking: { label: "Net Banking", variant: "neutral" },
  COD: { label: "COD", variant: "warning" },
};

const allStatuses: OnlineOrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

// ─── Summary card ──────────────────────────────────────────────────────────────

interface SummaryCardProps {
  label: string;
  value: number | string;
  sub?: string;
  accent?: boolean;
  icon: React.ReactNode;
}

function SummaryCard({ label, value, sub, accent, icon }: SummaryCardProps) {
  return (
    <div className="flex-1 min-w-[150px] bg-card rounded-xl border border-border shadow-subtle px-4 py-4 flex items-center gap-4">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: accent ? "#C9963A22" : "#7B1C2E11" }}
      >
        <span style={{ color: accent ? "#C9963A" : "#7B1C2E" }}>{icon}</span>
      </div>
      <div>
        <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
          {label}
        </div>
        <div
          className={cn(
            "text-xl font-bold font-display tracking-tight",
            accent ? "text-accent" : "text-foreground",
          )}
        >
          {value}
        </div>
        {sub && <div className="text-[11px] text-muted-foreground">{sub}</div>}
      </div>
    </div>
  );
}

// ─── Pagination ─────────────────────────────────────────────────────────────────

const PAGE_SIZE = 8;

interface PaginationProps {
  total: number;
  page: number;
  onPage: (p: number) => void;
}

function Pagination({ total, page, onPage }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const getPages = () => {
    if (pages <= 5) return Array.from({ length: pages }, (_, i) => i + 1);
    if (page <= 3) return [1, 2, 3, "…", pages];
    if (page >= pages - 2) return [1, "…", pages - 2, pages - 1, pages];
    return [1, "…", page - 1, page, page + 1, "…", pages];
  };

  return (
    <div
      className="flex items-center justify-between px-5 py-3.5 border-t border-border"
      data-ocid="orders.pagination"
    >
      <span className="text-xs text-muted-foreground">
        Showing{" "}
        <strong className="text-foreground">
          {Math.min((page - 1) * PAGE_SIZE + 1, total)}–
          {Math.min(page * PAGE_SIZE, total)}
        </strong>{" "}
        of <strong className="text-foreground">{total}</strong> orders
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          data-ocid="orders.pagination_prev"
          className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {getPages().map((p, i) =>
          p === "…" ? (
            <span
              key={`ellipsis-${String(i)}`}
              className="w-7 h-7 flex items-center justify-center text-xs text-muted-foreground"
            >
              …
            </span>
          ) : (
            <button
              type="button"
              key={p}
              onClick={() => onPage(p as number)}
              data-ocid={`orders.page.${p}`}
              className={cn(
                "w-7 h-7 rounded text-xs font-medium transition-colors",
                page === p
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {p}
            </button>
          ),
        )}
        <button
          type="button"
          onClick={() => onPage(page + 1)}
          disabled={page === pages}
          data-ocid="orders.pagination_next"
          className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Order Detail Panel ────────────────────────────────────────────────────────

interface OrderDetailPanelProps {
  order: OnlineOrder;
  onClose: () => void;
  onStatusChange: (id: string, status: OnlineOrderStatus) => void;
}

function OrderDetailPanel({
  order,
  onClose,
  onStatusChange,
}: OrderDetailPanelProps) {
  const sc = statusConfig[order.status];
  const itemsTotal = order.items.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex m-0 max-w-none max-h-none w-full h-full bg-transparent p-0 border-0"
      aria-label="Order details"
      data-ocid="orders.dialog"
    >
      {/* Backdrop */}
      <button
        type="button"
        className="flex-1 bg-black/40 cursor-default"
        onClick={onClose}
        aria-label="Close order details"
        tabIndex={-1}
      />

      {/* Panel */}
      <aside
        className="w-[480px] flex-shrink-0 h-full overflow-y-auto flex flex-col shadow-2xl"
        style={{ backgroundColor: "#FDF6EC" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 z-10"
          style={{ backgroundColor: "#7B1C2E" }}
        >
          <div>
            <h2
              className="font-display font-bold text-base"
              style={{ color: "#FDF6EC" }}
            >
              {order.orderNumber}
            </h2>
            <p
              className="text-xs mt-0.5"
              style={{ color: "rgba(253,246,236,0.65)" }}
            >
              {formatDate(order.orderDate)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="orders.close_button"
            aria-label="Close"
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
            style={{ color: "#FDF6EC" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 px-6 py-5 space-y-5">
          {/* Status + tracking */}
          <div className="flex items-center justify-between bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <StatusBadge variant={sc.variant} dot={sc.dot}>
                {sc.label}
              </StatusBadge>
              {order.trackingId && (
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Tag className="w-3 h-3" />
                  <span className="font-mono">{order.trackingId}</span>
                </div>
              )}
            </div>
            {/* Status update */}
            <select
              value={order.status}
              onChange={(e) =>
                onStatusChange(order.id, e.target.value as OnlineOrderStatus)
              }
              data-ocid="orders.status_update.select"
              aria-label="Update order status"
              className="h-8 rounded-md border border-input bg-background text-xs px-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {allStatuses.map((s) => (
                <option key={s} value={s}>
                  {statusConfig[s].label}
                </option>
              ))}
            </select>
          </div>

          {/* Branch */}
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Branch
            </p>
            <p className="text-sm font-semibold text-foreground">
              {order.branchName}
            </p>
          </div>

          {/* Customer info */}
          <div className="bg-card rounded-xl border border-border p-4 space-y-3">
            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              Customer
            </p>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">
                {order.customerName}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                {order.customerPhone}
              </div>
              {order.customerEmail && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-3.5 h-3.5 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                    @
                  </span>
                  {order.customerEmail}
                </div>
              )}
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span>{order.deliveryAddress}</span>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
              <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                Ordered Items
              </p>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60 bg-muted/30">
                  <th className="text-left px-4 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Item
                  </th>
                  <th className="text-center px-3 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Qty
                  </th>
                  <th className="text-right px-3 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Price
                  </th>
                  <th className="text-right px-4 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, i) => (
                  <tr
                    key={String(i)}
                    className={cn(
                      "border-b border-border/40",
                      i % 2 === 0 ? "bg-card" : "bg-background/60",
                    )}
                  >
                    <td className="px-4 py-2.5 text-xs text-foreground font-medium">
                      {item.name}
                    </td>
                    <td className="px-3 py-2.5 text-center text-xs text-muted-foreground">
                      {item.qty}
                    </td>
                    <td className="px-3 py-2.5 text-right text-xs text-muted-foreground tabular-nums">
                      {formatINR(item.price)}
                    </td>
                    <td className="px-4 py-2.5 text-right text-xs font-semibold text-foreground tabular-nums">
                      {formatINR(item.qty * item.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="bg-card rounded-xl border border-border p-4 space-y-2">
            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-3">
              Order Total
            </p>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span className="tabular-nums font-medium text-foreground">
                {formatINR(itemsTotal)}
              </span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>GST</span>
              <span className="tabular-nums font-medium text-foreground">
                {formatINR(order.gst)}
              </span>
            </div>
            <div
              className="flex justify-between pt-2 border-t border-border font-bold"
              style={{ color: "#7B1C2E" }}
            >
              <span className="font-display text-sm">Grand Total</span>
              <span
                className="tabular-nums text-base"
                style={{ color: "#C9963A" }}
              >
                {formatINR(order.grandTotal)}
              </span>
            </div>

            {/* Payment */}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs text-muted-foreground">
                Payment Mode
              </span>
              <StatusBadge
                variant={paymentModeConfig[order.paymentMode].variant}
              >
                {paymentModeConfig[order.paymentMode].label}
              </StatusBadge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Payment Status
              </span>
              <StatusBadge
                variant={
                  order.paymentStatus === "paid"
                    ? "success"
                    : order.paymentStatus === "cod"
                      ? "warning"
                      : "danger"
                }
                dot
              >
                {order.paymentStatus === "paid"
                  ? "Paid"
                  : order.paymentStatus === "cod"
                    ? "COD"
                    : "Pending"}
              </StatusBadge>
            </div>
          </div>
        </div>
      </aside>
    </dialog>
  );
}

// ─── Order row ─────────────────────────────────────────────────────────────────

interface OrderRowProps {
  order: OnlineOrder;
  index: number;
  isEven: boolean;
  onView: () => void;
}

function OrderRow({ order, index, isEven, onView }: OrderRowProps) {
  const sc = statusConfig[order.status];
  const pm = paymentModeConfig[order.paymentMode];

  return (
    <tr
      data-ocid={`orders.order.item.${index + 1}`}
      className={cn(
        "group border-b border-border/40 transition-colors cursor-pointer",
        isEven ? "bg-card" : "bg-background/60",
        "hover:bg-primary/[0.03]",
      )}
      onClick={onView}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onView()}
      tabIndex={0}
    >
      {/* Order # */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-primary/8 flex items-center justify-center flex-shrink-0">
            <ShoppingCart className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="font-mono text-[11px] font-semibold text-muted-foreground tracking-wide">
            {order.orderNumber}
          </span>
        </div>
      </td>

      {/* Customer */}
      <td className="px-3 py-3.5">
        <span className="text-sm font-medium text-foreground block truncate max-w-[140px]">
          {order.customerName}
        </span>
        <span className="text-[11px] text-muted-foreground">
          {order.customerPhone}
        </span>
      </td>

      {/* Branch */}
      <td className="px-3 py-3.5">
        <span className="text-xs font-medium text-foreground">
          {order.branchName}
        </span>
      </td>

      {/* Items */}
      <td className="px-3 py-3.5 text-xs text-muted-foreground">
        {order.items.reduce((s, i) => s + i.qty, 0)} item
        {order.items.reduce((s, i) => s + i.qty, 0) !== 1 ? "s" : ""}
      </td>

      {/* Amount */}
      <td className="px-3 py-3.5 text-right">
        <span className="font-mono font-bold text-sm text-accent tabular-nums">
          {formatINR(order.grandTotal)}
        </span>
      </td>

      {/* Payment */}
      <td className="px-3 py-3.5">
        <StatusBadge variant={pm.variant}>{pm.label}</StatusBadge>
      </td>

      {/* Status */}
      <td className="px-3 py-3.5">
        <StatusBadge variant={sc.variant} dot={sc.dot}>
          {sc.label}
        </StatusBadge>
      </td>

      {/* Date */}
      <td className="px-3 py-3.5 text-xs text-muted-foreground">
        {formatDate(order.orderDate)}
      </td>

      {/* Actions */}
      <td className="px-5 py-3.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onView();
          }}
          data-ocid={`orders.view_button.${index + 1}`}
          title="View order details"
          className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>
      </td>
    </tr>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function OrdersPage() {
  const [orders, setOrders] = useState<OnlineOrder[]>(sampleOrders);
  const [search, setSearch] = useState("");
  const [filterBranch, setFilterBranch] = useState("all");
  const [filterStatus, setFilterStatus] = useState<"all" | OnlineOrderStatus>(
    "all",
  );
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<OnlineOrder | null>(null);

  const [applied, setApplied] = useState({
    search: "",
    branch: "all",
    status: "all" as "all" | OnlineOrderStatus,
    dateFrom: "",
    dateTo: "",
  });

  const branchNames = useMemo(() => branches.map((b) => b.name), []);

  const filtered = useMemo(() => {
    const q = applied.search.toLowerCase();
    return orders.filter((o) => {
      if (
        q &&
        !o.orderNumber.toLowerCase().includes(q) &&
        !o.customerName.toLowerCase().includes(q)
      )
        return false;
      if (applied.branch !== "all" && o.branchName !== applied.branch)
        return false;
      if (applied.status !== "all" && o.status !== applied.status) return false;
      if (applied.dateFrom && o.orderDate < applied.dateFrom) return false;
      if (applied.dateTo && o.orderDate > applied.dateTo) return false;
      return true;
    });
  }, [applied, orders]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleApply() {
    setApplied({
      search,
      branch: filterBranch,
      status: filterStatus,
      dateFrom,
      dateTo,
    });
    setPage(1);
  }

  function handleReset() {
    setSearch("");
    setFilterBranch("all");
    setFilterStatus("all");
    setDateFrom("");
    setDateTo("");
    setApplied({
      search: "",
      branch: "all",
      status: "all",
      dateFrom: "",
      dateTo: "",
    });
    setPage(1);
  }

  function handleStatusChange(id: string, status: OnlineOrderStatus) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    if (selectedOrder?.id === id) {
      setSelectedOrder((prev) => (prev ? { ...prev, status } : prev));
    }
  }

  function handleExportCSV() {
    const header = [
      "Order #",
      "Customer",
      "Phone",
      "Branch",
      "Items",
      "Amount",
      "Payment",
      "Status",
      "Date",
    ];
    const rows = filtered.map((o) => [
      o.orderNumber,
      o.customerName,
      o.customerPhone,
      o.branchName,
      o.items.reduce((s, i) => s + i.qty, 0),
      o.grandTotal,
      o.paymentMode,
      o.status,
      o.orderDate,
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "orders-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  // Summary counts
  const totalOrders = orders.length;
  const pendingCount = orders.filter(
    (o) => o.status === "pending" || o.status === "confirmed",
  ).length;
  const shippedCount = orders.filter((o) => o.status === "shipped").length;
  const deliveredCount = orders.filter((o) => o.status === "delivered").length;

  const hasActiveFilters =
    applied.search ||
    applied.branch !== "all" ||
    applied.status !== "all" ||
    applied.dateFrom ||
    applied.dateTo;

  return (
    <div data-ocid="orders.page" className="space-y-5">
      {/* Page Header */}
      <PageHeader
        title="Online Orders"
        subtitle="Track and manage all online orders across branches"
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            data-ocid="orders.export_button"
            className="gap-2 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60 font-semibold"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        }
      />

      {/* Summary Cards */}
      <div className="flex flex-wrap gap-3" data-ocid="orders.summary.section">
        <SummaryCard
          label="Total Orders"
          value={totalOrders}
          sub="all time"
          icon={<ShoppingCart className="w-5 h-5" />}
        />
        <SummaryCard
          label="Pending / Confirmed"
          value={pendingCount}
          sub="awaiting fulfillment"
          accent
          icon={<Package className="w-5 h-5" />}
        />
        <SummaryCard
          label="Shipped"
          value={shippedCount}
          sub="in transit"
          icon={<MapPin className="w-5 h-5" />}
        />
        <SummaryCard
          label="Delivered"
          value={deliveredCount}
          sub="completed"
          accent
          icon={<ShoppingCart className="w-5 h-5" />}
        />
      </div>

      {/* Filter Bar */}
      <div className="bg-card border border-border rounded-xl shadow-subtle p-4 space-y-3">
        <div className="flex flex-wrap gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search by order # or customer name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleApply()}
              className="pl-9 text-sm"
              data-ocid="orders.search_input"
            />
          </div>

          {/* Date From */}
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label
              htmlFor="orders-date-from"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              From
            </label>
            <Input
              id="orders-date-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="text-sm h-9"
              data-ocid="orders.date_from.input"
            />
          </div>

          {/* Date To */}
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label
              htmlFor="orders-date-to"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              To
            </label>
            <Input
              id="orders-date-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="text-sm h-9"
              data-ocid="orders.date_to.input"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          {/* Branch filter */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="orders-branch-filter"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              Branch
            </label>
            <select
              id="orders-branch-filter"
              value={filterBranch}
              onChange={(e) => setFilterBranch(e.target.value)}
              data-ocid="orders.branch_filter.select"
              aria-label="Filter by branch"
              className="h-9 rounded-md border border-input bg-background text-sm px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[160px]"
            >
              <option value="all">All Branches</option>
              {branchNames.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="orders-status-filter"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              Status
            </label>
            <select
              id="orders-status-filter"
              value={filterStatus}
              onChange={(e) =>
                setFilterStatus(e.target.value as "all" | OnlineOrderStatus)
              }
              data-ocid="orders.status_filter.select"
              aria-label="Filter by status"
              className="h-9 rounded-md border border-input bg-background text-sm px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]"
            >
              <option value="all">All Statuses</option>
              {allStatuses.map((s) => (
                <option key={s} value={s}>
                  {statusConfig[s].label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1" />

          {/* Reset */}
          {(search ||
            filterBranch !== "all" ||
            filterStatus !== "all" ||
            dateFrom ||
            dateTo) && (
            <button
              type="button"
              onClick={handleReset}
              data-ocid="orders.reset_button"
              className="h-9 px-3 text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Reset
            </button>
          )}

          {/* Apply */}
          <Button
            onClick={handleApply}
            data-ocid="orders.apply_filters_button"
            size="sm"
            className="h-9 px-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            Apply Filters
          </Button>
        </div>
      </div>

      {/* Active filter chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2" data-ocid="orders.active_filters">
          {applied.search && (
            <span className="badge-gold text-xs">
              Search: "{applied.search}"
            </span>
          )}
          {applied.branch !== "all" && (
            <span className="badge-maroon text-xs">{applied.branch}</span>
          )}
          {applied.status !== "all" && (
            <span className="badge-maroon text-xs">
              {statusConfig[applied.status].label}
            </span>
          )}
          {applied.dateFrom && (
            <span className="badge-gold text-xs">From: {applied.dateFrom}</span>
          )}
          {applied.dateTo && (
            <span className="badge-gold text-xs">To: {applied.dateTo}</span>
          )}
        </div>
      )}

      {/* Orders Table */}
      <div
        className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden"
        data-ocid="orders.table"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Order #
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Customer
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Branch
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Items
                </th>
                <th className="text-right px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Amount
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Payment
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Order Date
                </th>
                <th className="px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider w-16">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paginated.length > 0 ? (
                paginated.map((order, i) => (
                  <OrderRow
                    key={order.id}
                    order={order}
                    index={(page - 1) * PAGE_SIZE + i}
                    isEven={i % 2 === 0}
                    onView={() => setSelectedOrder(order)}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-16 text-center"
                    data-ocid="orders.empty_state"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <ShoppingCart className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          No orders found
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Try adjusting your filters or search query
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs text-accent font-semibold hover:underline"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {filtered.length > PAGE_SIZE && (
          <Pagination
            total={filtered.length}
            page={page}
            onPage={(p) => {
              setPage(p);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </div>

      {/* Order Detail Panel */}
      {selectedOrder && (
        <OrderDetailPanel
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
