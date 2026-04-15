import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Printer,
  Receipt,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { useApp } from "../context/AppContext";
import { branches } from "../data/sampleData";
import type { Bill, PaymentMode } from "../types";

// ─── helpers ──────────────────────────────────────────────────────────────────

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(dateStr: string) {
  // bills have no real time; simulate from bill number suffix
  const n = Number.parseInt(dateStr.replace(/-/g, ""), 10) % 720;
  const h = 9 + Math.floor(n / 60);
  const m = n % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} ${ampm}`;
}

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

const paymentVariant: Record<
  PaymentMode,
  "success" | "info" | "gold" | "warning"
> = {
  Cash: "success",
  UPI: "info",
  Card: "gold",
  Credit: "warning",
};

const paymentLabel: Record<PaymentMode, string> = {
  Cash: "Cash",
  UPI: "UPI",
  Card: "Card",
  Credit: "Credit",
};

// ─── Stat strip ───────────────────────────────────────────────────────────────

interface StatBoxProps {
  label: string;
  value: string | number;
  highlight?: boolean;
}

function StatBox({ label, value, highlight }: StatBoxProps) {
  return (
    <div className="flex-1 min-w-[120px] bg-card rounded-lg border border-border px-4 py-3 flex flex-col gap-0.5 shadow-subtle">
      <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <span
        className={cn(
          "text-lg font-bold font-display tracking-tight",
          highlight ? "text-accent" : "text-foreground",
        )}
      >
        {value}
      </span>
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────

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
      data-ocid="bills.pagination"
    >
      <span className="text-xs text-muted-foreground">
        Showing{" "}
        <strong className="text-foreground">
          {Math.min((page - 1) * PAGE_SIZE + 1, total)}–
          {Math.min(page * PAGE_SIZE, total)}
        </strong>{" "}
        of <strong className="text-foreground">{total}</strong> bills
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          data-ocid="bills.pagination_prev"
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
              data-ocid={`bills.page.${p}`}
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
          data-ocid="bills.pagination_next"
          className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Bill row ─────────────────────────────────────────────────────────────────

interface BillRowProps {
  bill: Bill;
  index: number;
  isEven: boolean;
}

function BillRow({ bill, index, isEven }: BillRowProps) {
  const itemCount = bill.items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <tr
      data-ocid={`bills.bill.item.${index + 1}`}
      className={cn(
        "group border-b border-border/40 transition-colors",
        isEven ? "bg-card" : "bg-background/60",
        "hover:bg-primary/[0.03]",
      )}
    >
      {/* Bill # */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-primary/8 flex items-center justify-center flex-shrink-0">
            <Receipt className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="font-mono text-[11px] font-semibold text-muted-foreground tracking-wide">
            {bill.billNumber}
          </span>
        </div>
      </td>

      {/* Date & Time */}
      <td className="px-3 py-3.5">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-foreground">
            {formatDate(bill.date)}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {formatTime(bill.date)}
          </span>
        </div>
      </td>

      {/* Customer */}
      <td className="px-3 py-3.5">
        <span className="text-sm font-medium text-foreground">
          {bill.customerName}
        </span>
        <div className="text-[11px] text-muted-foreground truncate max-w-[120px]">
          {bill.customerPhone}
        </div>
      </td>

      {/* Branch */}
      <td className="px-3 py-3.5">
        <span className="text-xs font-medium text-foreground">
          {bill.branchName}
        </span>
      </td>

      {/* Items */}
      <td className="px-3 py-3.5 text-xs text-muted-foreground">
        {itemCount} {itemCount === 1 ? "item" : "items"}
      </td>

      {/* Payment */}
      <td className="px-3 py-3.5">
        <StatusBadge variant={paymentVariant[bill.paymentMode]} dot>
          {paymentLabel[bill.paymentMode]}
        </StatusBadge>
      </td>

      {/* Amount */}
      <td className="px-3 py-3.5 text-right">
        <span className="font-mono font-bold text-sm text-accent tabular-nums">
          {formatINR(bill.grandTotal)}
        </span>
      </td>

      {/* GST */}
      <td className="px-3 py-3.5">
        {bill.isGSTBill ? (
          <StatusBadge variant="success">GST</StatusBadge>
        ) : (
          <StatusBadge variant="neutral">Non-GST</StatusBadge>
        )}
      </td>

      {/* Actions */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            data-ocid={`bills.view_button.${index + 1}`}
            title="View bill"
            className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-ocid={`bills.print_button.${index + 1}`}
            title="Reprint"
            className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function BillsPage() {
  const { bills } = useApp();
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [filterBranch, setFilterBranch] = useState("all");
  const [filterPayment, setFilterPayment] = useState<"all" | PaymentMode>(
    "all",
  );
  const [gstOnly, setGstOnly] = useState(false);
  const [page, setPage] = useState(1);

  // Applied (committed) filter state — tracks what's actually in effect
  const [applied, setApplied] = useState({
    search: "",
    dateFrom: "",
    dateTo: "",
    branch: "all",
    payment: "all" as "all" | PaymentMode,
    gstOnly: false,
  });

  const branchNames = useMemo(
    () => [...new Set(branches.map((b) => b.name))],
    [],
  );

  const filtered: Bill[] = useMemo(() => {
    const q = applied.search.toLowerCase();
    return bills.filter((b) => {
      if (
        q &&
        !b.billNumber.toLowerCase().includes(q) &&
        !b.customerName.toLowerCase().includes(q) &&
        !String(b.grandTotal).includes(q)
      )
        return false;
      if (applied.dateFrom && b.date < applied.dateFrom) return false;
      if (applied.dateTo && b.date > applied.dateTo) return false;
      if (applied.branch !== "all" && b.branchName !== applied.branch)
        return false;
      if (applied.payment !== "all" && b.paymentMode !== applied.payment)
        return false;
      if (applied.gstOnly && !b.isGSTBill) return false;
      return true;
    });
  }, [applied, bills]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const totalAmt = filtered.reduce((s, b) => s + b.grandTotal, 0);
  const gstCount = filtered.filter((b) => b.isGSTBill).length;
  const avgBill = filtered.length ? Math.round(totalAmt / filtered.length) : 0;

  function handleApply() {
    setApplied({
      search,
      dateFrom,
      dateTo,
      branch: filterBranch,
      payment: filterPayment,
      gstOnly,
    });
    setPage(1);
  }

  function handleReset() {
    setSearch("");
    setDateFrom("");
    setDateTo("");
    setFilterBranch("all");
    setFilterPayment("all");
    setGstOnly(false);
    setApplied({
      search: "",
      dateFrom: "",
      dateTo: "",
      branch: "all",
      payment: "all",
      gstOnly: false,
    });
    setPage(1);
  }

  function handleExportCSV() {
    const header = [
      "Bill #",
      "Date",
      "Customer",
      "Branch",
      "Items",
      "Payment",
      "Amount",
      "GST",
    ];
    const rows = filtered.map((b) => [
      b.billNumber,
      b.date,
      b.customerName,
      b.branchName,
      b.items.reduce((s, i) => s + i.qty, 0),
      b.paymentMode,
      b.grandTotal,
      b.isGSTBill ? "GST" : "Non-GST",
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bills-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const hasActiveFilters =
    applied.search ||
    applied.dateFrom ||
    applied.dateTo ||
    applied.branch !== "all" ||
    applied.payment !== "all" ||
    applied.gstOnly;

  return (
    <div data-ocid="bills.page" className="space-y-5">
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <PageHeader
        title="Bills"
        subtitle="Transaction History"
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            data-ocid="bills.export_button"
            className="gap-2 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60 font-semibold"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        }
      />

      {/* ── Filter Bar ──────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-xl shadow-subtle p-4 space-y-3">
        {/* Row 1 — search + dates */}
        <div className="flex flex-wrap gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search by customer, bill #, amount…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleApply()}
              className="pl-9 text-sm"
              data-ocid="bills.search_input"
            />
          </div>

          {/* Date From */}
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label
              htmlFor="bills-date-from"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              From
            </label>
            <Input
              id="bills-date-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="text-sm h-9"
              data-ocid="bills.date_from.input"
            />
          </div>

          {/* Date To */}
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label
              htmlFor="bills-date-to"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              To
            </label>
            <Input
              id="bills-date-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="text-sm h-9"
              data-ocid="bills.date_to.input"
            />
          </div>
        </div>

        {/* Row 2 — dropdowns + toggle + actions */}
        <div className="flex flex-wrap items-end gap-3">
          {/* Branch */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="bills-branch-filter"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              Branch
            </label>
            <select
              id="bills-branch-filter"
              value={filterBranch}
              onChange={(e) => setFilterBranch(e.target.value)}
              data-ocid="bills.branch_filter.select"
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

          {/* Payment Mode */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="bills-payment-filter"
              className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5"
            >
              Payment
            </label>
            <select
              id="bills-payment-filter"
              value={filterPayment}
              onChange={(e) =>
                setFilterPayment(e.target.value as "all" | PaymentMode)
              }
              data-ocid="bills.payment_filter.select"
              aria-label="Filter by payment mode"
              className="h-9 rounded-md border border-input bg-background text-sm px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[130px]"
            >
              <option value="all">All Modes</option>
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Credit">Credit</option>
            </select>
          </div>

          {/* GST Toggle */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5">
              GST Filter
            </span>
            <div className="flex h-9 rounded-md border border-input overflow-hidden text-sm">
              <button
                type="button"
                onClick={() => setGstOnly(false)}
                data-ocid="bills.gst_filter.all"
                className={cn(
                  "px-3 py-1.5 font-medium transition-colors",
                  !gstOnly
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted",
                )}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setGstOnly(true)}
                data-ocid="bills.gst_filter.gst_only"
                className={cn(
                  "px-3 py-1.5 font-medium border-l border-input transition-colors",
                  gstOnly
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted",
                )}
              >
                GST Bills Only
              </button>
            </div>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Reset */}
          {(search ||
            dateFrom ||
            dateTo ||
            filterBranch !== "all" ||
            filterPayment !== "all" ||
            gstOnly) && (
            <button
              type="button"
              onClick={handleReset}
              data-ocid="bills.reset_button"
              className="h-9 px-3 text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Reset
            </button>
          )}

          {/* Apply */}
          <Button
            onClick={handleApply}
            data-ocid="bills.apply_filters_button"
            size="sm"
            className="h-9 px-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            Apply Filters
          </Button>
        </div>
      </div>

      {/* ── Summary Strip ──────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3" data-ocid="bills.summary.section">
        <StatBox label="Showing Bills" value={filtered.length} />
        <StatBox label="Total Value" value={formatINR(totalAmt)} highlight />
        <StatBox label="GST Bills" value={gstCount} />
        <StatBox
          label="Avg. Bill Value"
          value={filtered.length ? formatINR(avgBill) : "—"}
        />
      </div>

      {/* Active filter chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2" data-ocid="bills.active_filters">
          {applied.search && (
            <span className="badge-gold text-xs">
              Search: "{applied.search}"
            </span>
          )}
          {applied.dateFrom && (
            <span className="badge-gold text-xs">From: {applied.dateFrom}</span>
          )}
          {applied.dateTo && (
            <span className="badge-gold text-xs">To: {applied.dateTo}</span>
          )}
          {applied.branch !== "all" && (
            <span className="badge-maroon text-xs">{applied.branch}</span>
          )}
          {applied.payment !== "all" && (
            <span className="badge-maroon text-xs">{applied.payment}</span>
          )}
          {applied.gstOnly && (
            <span className="badge-maroon text-xs">GST Bills Only</span>
          )}
        </div>
      )}

      {/* ── Bills Table ────────────────────────────────────────────────── */}
      <div
        className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden"
        data-ocid="bills.table"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Bill #
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Date & Time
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
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Payment
                </th>
                <th className="text-right px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  Amount
                </th>
                <th className="text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  GST
                </th>
                <th className="px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider w-20">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paginated.length > 0 ? (
                paginated.map((bill, i) => (
                  <BillRow
                    key={bill.id}
                    bill={bill}
                    index={(page - 1) * PAGE_SIZE + i}
                    isEven={i % 2 === 0}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-16 text-center"
                    data-ocid="bills.empty_state"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <Receipt className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          No bills found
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

        {/* Pagination */}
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
    </div>
  );
}
