import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowDown,
  Package,
  Plus,
  Search,
  ShoppingCart,
  XCircle,
} from "lucide-react";
import { useRef, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { branches, inventoryItems } from "../data/sampleData";
import type { InventoryItem } from "../types";

// ─── Extended inventory data to meet 20-row requirement ──────────────────────
const extendedInventory: InventoryItem[] = [
  ...inventoryItems,
  {
    id: "inv21",
    productId: "p5",
    productName: "Saraswati Print 10×14",
    branchId: "b3",
    branchName: "Velachery",
    currentStock: 31,
    threshold: 10,
    status: "in_stock",
    lastUpdated: "2026-04-10",
  },
  {
    id: "inv22",
    productId: "p10",
    productName: "Ayyappa 16×22",
    branchId: "b5",
    branchName: "Tambaram",
    currentStock: 9,
    threshold: 10,
    status: "low_stock",
    lastUpdated: "2026-04-08",
  },
  {
    id: "inv23",
    productId: "p6",
    productName: "Hanuman Poster 18×24",
    branchId: "b4",
    branchName: "Mylapore",
    currentStock: 25,
    threshold: 8,
    status: "in_stock",
    lastUpdated: "2026-04-12",
  },
  {
    id: "inv24",
    productId: "p8",
    productName: "Shiva Thandava 18×24",
    branchId: "b5",
    branchName: "Tambaram",
    currentStock: 18,
    threshold: 10,
    status: "in_stock",
    lastUpdated: "2026-04-11",
  },
];

// ─── Status helpers ──────────────────────────────────────────────────────────
type StockFilter = "all" | "in_stock" | "low_stock" | "out_of_stock";

interface StockBadgeProps {
  stock: number;
  threshold: number;
  status: InventoryItem["status"];
}

function StockBadge({ stock, threshold, status }: StockBadgeProps) {
  if (status === "out_of_stock") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 ring-1 ring-red-200">
        <XCircle className="w-3 h-3" />
        Out of Stock
      </span>
    );
  }
  if (stock <= Math.floor(threshold * 0.4)) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-orange-50 text-orange-700 ring-1 ring-orange-200">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
        Critical
      </span>
    );
  }
  if (status === "low_stock") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 ring-1 ring-amber-200">
        <AlertTriangle className="w-3 h-3" />
        Low Stock
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
      In Stock
    </span>
  );
}

// ─── Restock Modal ───────────────────────────────────────────────────────────
interface RestockModalProps {
  item: InventoryItem | null;
  onClose: () => void;
}

function RestockModal({ item, onClose }: RestockModalProps) {
  const [qty, setQty] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  function handleConfirm() {
    if (!qty || Number.isNaN(Number(qty)) || Number(qty) <= 0) return;
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      setQty("");
      onClose();
    }, 1400);
  }

  return (
    <Dialog open={!!item} onOpenChange={onClose}>
      <DialogContent
        className="max-w-sm bg-card border-border"
        data-ocid="restock.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg text-foreground">
            Restock Product
          </DialogTitle>
        </DialogHeader>

        {item && (
          <div className="space-y-4 pt-1">
            <div className="bg-muted/40 rounded-lg p-3 space-y-1">
              <p className="text-sm font-semibold text-foreground">
                {item.productName}
              </p>
              <p className="text-xs text-muted-foreground">{item.branchName}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-muted-foreground">
                  Current Stock:
                </span>
                <span
                  className={cn(
                    "text-sm font-bold",
                    item.status === "out_of_stock"
                      ? "text-red-600"
                      : item.status === "low_stock"
                        ? "text-amber-600"
                        : "text-foreground",
                  )}
                >
                  {item.currentStock} units
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="restock-qty"
                className="text-sm font-medium text-foreground"
              >
                Quantity to Add
              </Label>
              <Input
                id="restock-qty"
                type="number"
                min="1"
                placeholder="e.g. 25"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="bg-background border-input"
                data-ocid="restock.input"
              />
            </div>

            {confirmed && (
              <div
                className="bg-emerald-50 text-emerald-700 rounded-lg px-3 py-2 text-sm font-medium flex items-center gap-2"
                data-ocid="restock.success_state"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Restocked successfully!
              </div>
            )}

            <div className="flex gap-2 pt-1">
              <Button
                variant="outline"
                className="flex-1 border-border text-muted-foreground"
                onClick={onClose}
                data-ocid="restock.cancel_button"
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleConfirm}
                disabled={!qty || Number(qty) <= 0}
                data-ocid="restock.confirm_button"
              >
                Confirm Restock
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
const BRANCH_OPTIONS = ["All Branches", ...branches.map((b) => b.name)];

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("All Branches");
  const [stockFilter, setStockFilter] = useState<StockFilter>("all");
  const [restockItem, setRestockItem] = useState<InventoryItem | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const lowItems = extendedInventory.filter((i) => i.status === "low_stock");
  const outItems = extendedInventory.filter((i) => i.status === "out_of_stock");
  const criticalItems = extendedInventory.filter(
    (i) =>
      i.currentStock > 0 && i.currentStock <= Math.floor(i.threshold * 0.4),
  );
  const alertCount = lowItems.length + criticalItems.length;

  const filtered = extendedInventory.filter((item) => {
    const q = search.toLowerCase();
    const matchQ =
      !q ||
      item.productName.toLowerCase().includes(q) ||
      item.branchName.toLowerCase().includes(q);
    const matchB =
      branchFilter === "All Branches" || item.branchName === branchFilter;
    const matchS =
      stockFilter === "all" ||
      (stockFilter === "in_stock" && item.status === "in_stock") ||
      (stockFilter === "low_stock" &&
        (item.status === "low_stock" ||
          (item.currentStock > 0 &&
            item.currentStock <= Math.floor(item.threshold * 0.4)))) ||
      (stockFilter === "out_of_stock" && item.status === "out_of_stock");
    return matchQ && matchB && matchS;
  });

  const totalSKUs = new Set(extendedInventory.map((i) => i.productId)).size;

  function scrollToAlerts() {
    setStockFilter("low_stock");
    setTimeout(
      () =>
        tableRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      80,
    );
  }

  const stockFilterOptions: { value: StockFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "in_stock", label: "In Stock" },
    { value: "low_stock", label: "Low Stock" },
    { value: "out_of_stock", label: "Out of Stock" },
  ];

  return (
    <div data-ocid="inventory.page" className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Inventory"
        subtitle="Stock Management Across Branches"
        action={
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-sm"
            data-ocid="inventory.add_stock.primary_button"
          >
            <Plus className="w-4 h-4" />
            Add Stock
          </Button>
        }
      />

      {/* Alert Banner */}
      {alertCount > 0 && (
        <button
          type="button"
          onClick={scrollToAlerts}
          className="w-full text-left group"
          data-ocid="inventory.alert_banner"
        >
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-300 rounded-xl px-5 py-3.5 shadow-sm group-hover:bg-amber-100 transition-colors duration-200">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-400/20 flex items-center justify-center">
              <AlertTriangle className="w-4.5 h-4.5 text-amber-700" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-amber-800">
                ⚠ {alertCount} Items Below Threshold — Requires Restocking
              </p>
              <p className="text-xs text-amber-600 mt-0.5">
                {criticalItems.length > 0 && (
                  <span className="mr-2 font-medium">
                    {criticalItems.length} Critical
                  </span>
                )}
                {lowItems.length > 0 && (
                  <span className="mr-2">{lowItems.length} Low Stock</span>
                )}
                {outItems.length > 0 && (
                  <span>{outItems.length} Out of Stock</span>
                )}
                · Click to view affected items
              </p>
            </div>
            <ArrowDown className="w-4 h-4 text-amber-600 flex-shrink-0 group-hover:translate-y-0.5 transition-transform" />
          </div>
        </button>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Total SKUs",
            value: totalSKUs,
            icon: Package,
            color: "text-primary",
            bg: "bg-primary/8",
            ocid: "inventory.kpi_skus.card",
          },
          {
            label: "Low Stock Items",
            value: alertCount,
            icon: AlertTriangle,
            color: "text-amber-700",
            bg: "bg-amber-50",
            ocid: "inventory.kpi_low.card",
          },
          {
            label: "Out of Stock",
            value: outItems.length,
            icon: XCircle,
            color: "text-red-600",
            bg: "bg-red-50",
            ocid: "inventory.kpi_out.card",
          },
        ].map(({ label, value, icon: Icon, color, bg, ocid }) => (
          <div
            key={label}
            className="bg-card rounded-xl border border-border px-5 py-4 flex items-center gap-4 shadow-sm"
            data-ocid={ocid}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                bg,
              )}
            >
              <Icon className={cn("w-5 h-5", color)} />
            </div>
            <div>
              <p className="text-2xl font-bold font-display text-foreground leading-none">
                {value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="bg-card rounded-xl border border-border px-4 py-3 flex flex-wrap items-center gap-3 shadow-sm">
        {/* Branch filter */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {BRANCH_OPTIONS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranchFilter(b)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150 border",
                branchFilter === b
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
              data-ocid={`inventory.branch_filter.${b.toLowerCase().replace(/[\s.]/g, "_")}`}
            >
              {b}
            </button>
          ))}
        </div>

        <div className="w-px h-5 bg-border flex-shrink-0 hidden sm:block" />

        {/* Stock status filter */}
        <div className="flex items-center gap-1.5">
          {stockFilterOptions.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setStockFilter(value)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150 border",
                stockFilter === value
                  ? value === "all"
                    ? "bg-primary text-primary-foreground border-primary"
                    : value === "in_stock"
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : value === "low_stock"
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-red-600 text-white border-red-600"
                  : "bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
              data-ocid={`inventory.status_filter.${value}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 min-w-[200px] ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Search products or branches…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-8 text-xs bg-background border-input"
            data-ocid="inventory.search_input"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div
        ref={tableRef}
        className="bg-card rounded-xl border border-border shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                {[
                  "Product",
                  "HSN",
                  "Branch",
                  "Current Stock",
                  "Threshold",
                  "Status",
                  "Last Restocked",
                  "Actions",
                ].map((col, i) => (
                  <th
                    key={col}
                    className={cn(
                      "py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                      i === 0
                        ? "text-left px-5"
                        : i >= 6
                          ? "text-center px-3"
                          : "text-left px-3",
                    )}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, idx) => {
                const isCritical =
                  item.currentStock > 0 &&
                  item.currentStock <= Math.floor(item.threshold * 0.4);
                const isOut = item.status === "out_of_stock";
                const isLow = item.status === "low_stock";

                return (
                  <tr
                    key={item.id}
                    className={cn(
                      "border-b border-border/60 hover:bg-muted/20 transition-colors duration-150",
                      isOut && "bg-red-50/40",
                      isCritical && !isOut && "bg-orange-50/40",
                      isLow && !isCritical && "bg-amber-50/20",
                    )}
                    data-ocid={`inventory.item.${idx + 1}`}
                  >
                    {/* Product */}
                    <td className="px-5 py-3">
                      <p className="font-medium text-foreground leading-snug">
                        {item.productName}
                      </p>
                    </td>

                    {/* HSN */}
                    <td className="px-3 py-3 text-xs text-muted-foreground font-mono">
                      4911
                    </td>

                    {/* Branch */}
                    <td className="px-3 py-3">
                      <span className="text-xs font-medium bg-muted px-2 py-0.5 rounded text-muted-foreground">
                        {item.branchName}
                      </span>
                    </td>

                    {/* Current Stock */}
                    <td className="px-3 py-3 text-right">
                      <span
                        className={cn(
                          "font-bold tabular-nums text-sm",
                          isOut
                            ? "text-red-600"
                            : isCritical
                              ? "text-orange-600"
                              : isLow
                                ? "text-amber-600"
                                : "text-foreground",
                        )}
                      >
                        {item.currentStock}
                      </span>
                      <span className="text-xs text-muted-foreground ml-1">
                        units
                      </span>
                    </td>

                    {/* Threshold */}
                    <td className="px-3 py-3 text-right text-xs text-muted-foreground tabular-nums">
                      {item.threshold}
                    </td>

                    {/* Status */}
                    <td className="px-3 py-3">
                      <StockBadge
                        stock={item.currentStock}
                        threshold={item.threshold}
                        status={item.status}
                      />
                    </td>

                    {/* Last Restocked */}
                    <td className="px-3 py-3 text-center">
                      <span className="text-xs text-muted-foreground">
                        {new Date(item.lastUpdated).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                          },
                        )}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-3 text-center">
                      {isOut ? (
                        <button
                          type="button"
                          onClick={() => setRestockItem(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-150"
                          data-ocid={`inventory.order_now.${idx + 1}`}
                        >
                          <ShoppingCart className="w-3 h-3" />
                          Order Now
                        </button>
                      ) : isCritical ? (
                        <button
                          type="button"
                          onClick={() => setRestockItem(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-150"
                          data-ocid={`inventory.urgent_restock.${idx + 1}`}
                        >
                          <AlertTriangle className="w-3 h-3" />
                          Urgent
                        </button>
                      ) : isLow ? (
                        <button
                          type="button"
                          onClick={() => setRestockItem(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold border border-primary text-primary rounded-md hover:bg-primary/8 transition-colors duration-150"
                          data-ocid={`inventory.restock.${idx + 1}`}
                        >
                          <Plus className="w-3 h-3" />
                          Restock
                        </button>
                      ) : (
                        <span className="text-xs text-muted-foreground/50">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-14 text-center"
                    data-ocid="inventory.empty_state"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Package className="w-8 h-8 text-muted-foreground/40" />
                      <p className="text-sm font-medium text-muted-foreground">
                        No inventory items match your filters
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearch("");
                          setBranchFilter("All Branches");
                          setStockFilter("all");
                        }}
                        className="text-xs text-primary underline underline-offset-2 hover:no-underline"
                      >
                        Clear filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer row count */}
        <div className="px-5 py-2.5 border-t border-border bg-muted/20 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {filtered.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-foreground">
              {extendedInventory.length}
            </span>{" "}
            items
          </p>
          {(search ||
            branchFilter !== "All Branches" ||
            stockFilter !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setBranchFilter("All Branches");
                setStockFilter("all");
              }}
              className="text-xs text-primary hover:underline"
              data-ocid="inventory.clear_filters.button"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Restock Modal */}
      <RestockModal item={restockItem} onClose={() => setRestockItem(null)} />
    </div>
  );
}
