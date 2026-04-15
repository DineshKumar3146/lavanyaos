import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Banknote,
  Clock,
  CreditCard,
  FileText,
  Hash,
  MapPin,
  Minus,
  Phone,
  Plus,
  Receipt,
  ScanLine,
  Smartphone,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";
import { branches, customers, products } from "../data/sampleData";
import type { BillItem, PaymentMode, Product } from "../types";

// ─── helpers ────────────────────────────────────────────────────────────────
function fmt(n: number) {
  return `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}
function nowTime() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
function todayDate() {
  return new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
function makeItem(product: Product): BillItem {
  const gstAmount = (product.price * product.gstRate) / 100;
  return {
    productId: product.id,
    productName: product.name,
    qty: 1,
    rate: product.price,
    gstRate: product.gstRate,
    gstAmount,
    total: product.price + gstAmount,
  };
}
function recalc(item: BillItem, qty: number): BillItem {
  const lineBase = item.rate * qty;
  const gstAmount = (lineBase * item.gstRate) / 100;
  return { ...item, qty, gstAmount, total: lineBase + gstAmount };
}

// ─── constants ───────────────────────────────────────────────────────────────
const QUICK_IDS = ["p1", "p2", "p3", "p4"];

type PayOption = {
  mode: PaymentMode;
  label: string;
  colorClass: string;
  Icon: React.ElementType;
};

const PAYMENT_OPTIONS: PayOption[] = [
  {
    mode: "Cash",
    label: "Cash",
    Icon: Banknote,
    colorClass: "text-emerald-600",
  },
  { mode: "UPI", label: "UPI", Icon: Smartphone, colorClass: "text-blue-600" },
  {
    mode: "Card",
    label: "Card",
    Icon: CreditCard,
    colorClass: "text-violet-600",
  },
  {
    mode: "Credit",
    label: "Credit",
    Icon: Clock,
    colorClass: "text-orange-500",
  },
];

// ─── bill number counter (module-level so it persists across renders) ─────────
let billSeq = 1849;

// ─── component ───────────────────────────────────────────────────────────────
export default function CreateBillPage() {
  const { addBill, selectedBranch, setBranch } = useApp();

  const [billNumber, setBillNumber] = useState(`BILL-2026-${billSeq}`);
  const [customerName, setCustomerName] = useState("Ramesh K.");
  const [customerPhone, setCustomerPhone] = useState("94440 10001");
  const [items, setItems] = useState<BillItem[]>([
    recalc(makeItem(products[0]), 2),
  ]);
  const [isGST, setIsGST] = useState(true);
  const [gstin, setGstin] = useState("29AAKCS6754B1Z8");
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("Cash");
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.rate * i.qty, 0);
  const totalGST = isGST ? items.reduce((sum, i) => sum + i.gstAmount, 0) : 0;
  const grandTotal = subtotal + totalGST;

  const suggestions =
    search.length >= 1
      ? products
          .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
          .slice(0, 6)
      : [];

  const addProduct = useCallback((product: Product) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = recalc(updated[idx], updated[idx].qty + 1);
        return updated;
      }
      return [...prev, makeItem(product)];
    });
    setSearch("");
    setShowSuggestions(false);
  }, []);

  const updateQty = (idx: number, delta: number) => {
    setItems((prev) => {
      const item = prev[idx];
      const newQty = Math.max(1, item.qty + delta);
      const updated = [...prev];
      updated[idx] = recalc(item, newQty);
      return updated;
    });
  };

  const removeItem = (idx: number) =>
    setItems((prev) => prev.filter((_, i) => i !== idx));

  const clearBill = () => {
    setCustomerName("");
    setCustomerPhone("");
    setItems([]);
    setSearch("");
  };

  const handlePrintSave = () => {
    if (items.length === 0) {
      toast.error("Add at least one item before saving.");
      return;
    }

    const now = new Date();
    const isoDate = now.toISOString().split("T")[0];
    billSeq += 1;
    const newBillNumber = `BILL-${now.getFullYear()}-${billSeq}`;

    const newBill = {
      id: `bill-${Date.now()}`,
      billNumber: newBillNumber,
      branchId: selectedBranch?.id ?? "b1",
      branchName: selectedBranch?.name ?? "Chennai Central",
      customerName: customerName || "Walk-in Customer",
      customerPhone: customerPhone || "",
      items,
      subtotal,
      totalGST,
      grandTotal,
      paymentMode,
      isGSTBill: isGST,
      date: isoDate,
      createdBy: "Staff",
    };

    addBill(newBill);

    toast.success(`Bill ${newBillNumber} saved successfully!`, {
      description: `${paymentMode} · ₹${grandTotal.toLocaleString("en-IN")} · ${items.length} item${items.length !== 1 ? "s" : ""}`,
      duration: 5000,
    });

    // Trigger print dialog
    window.print();

    // Reset form with new bill number
    setBillNumber(`BILL-${now.getFullYear()}-${billSeq + 1}`);
    clearBill();
    setIsGST(true);
    setGstin("");
    setPaymentMode("Cash");
  };

  const quickAdd = products.filter((p) => QUICK_IDS.includes(p.id));

  return (
    <div
      className="flex flex-col h-full bg-background"
      data-ocid="create_bill.page"
    >
      {/* ── top header strip ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 py-3 bg-card border-b border-border shadow-subtle shrink-0">
        <div className="flex items-center gap-3">
          <Receipt className="w-5 h-5 text-primary" />
          <div>
            <h1 className="text-lg font-semibold font-display text-foreground leading-none">
              Create Bill
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Quick POS Entry
            </p>
          </div>
          <div className="ml-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-accent/50 bg-accent/10 text-accent text-xs font-semibold">
            <MapPin className="w-3 h-3 shrink-0" />
            <select
              data-ocid="create_bill.branch.select"
              value={selectedBranch?.id ?? "b1"}
              onChange={(e) => {
                const branch =
                  branches.find((b) => b.id === e.target.value) ?? null;
                setBranch(branch);
              }}
              className="bg-transparent text-accent text-xs font-semibold outline-none cursor-pointer pr-1 appearance-none"
              aria-label="Select branch"
            >
              {branches.map((b) => (
                <option
                  key={b.id}
                  value={b.id}
                  className="bg-card text-foreground font-normal"
                >
                  {b.name}
                </option>
              ))}
            </select>
            <svg
              className="w-2.5 h-2.5 shrink-0 opacity-70"
              viewBox="0 0 10 6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 1l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Hash className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-mono font-semibold text-foreground tracking-wider">
            {billNumber}
          </span>
        </div>
      </div>

      {/* ── two-panel body ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* ══ LEFT PANEL (65%) ════════════════════════════════════════════════ */}
        <div className="flex flex-col gap-3 w-[65%] overflow-y-auto p-4 border-r border-border">
          {/* Customer */}
          <div
            className="bg-card rounded-xl border border-border p-4 shadow-subtle"
            data-ocid="create_bill.customer.panel"
          >
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Customer
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  data-ocid="create_bill.customer_name.input"
                  className="pl-9 bg-background text-sm"
                  placeholder="Customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  list="customer-list"
                />
                <datalist id="customer-list">
                  {customers.map((c) => (
                    <option key={c.id} value={c.name} />
                  ))}
                </datalist>
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  data-ocid="create_bill.customer_phone.input"
                  className="pl-9 bg-background text-sm"
                  placeholder="Phone number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
              </div>
            </div>
            <button
              type="button"
              className="mt-2 text-xs font-semibold text-accent hover:text-accent/80 transition-colors duration-150"
              data-ocid="create_bill.new_customer.button"
            >
              + New Customer
            </button>
          </div>

          {/* Product Search */}
          <div
            className="bg-card rounded-xl border border-border p-4 shadow-subtle"
            data-ocid="create_bill.product_search.panel"
          >
            <div className="relative">
              <Input
                data-ocid="create_bill.product_search.input"
                className="pr-10 bg-background text-sm font-medium"
                placeholder="Scan or search product…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
                onFocus={() => search.length >= 1 && setShowSuggestions(true)}
              />
              <ScanLine className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />

              {showSuggestions && suggestions.length > 0 && (
                <div
                  className="absolute z-20 left-0 right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-elevated overflow-hidden"
                  data-ocid="create_bill.product_suggestions.popover"
                >
                  {suggestions.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-secondary transition-colors duration-100 text-left"
                      onMouseDown={() => addProduct(p)}
                    >
                      <span className="font-medium text-foreground">
                        {p.name}
                      </span>
                      <span className="text-xs text-muted-foreground ml-2">
                        {fmt(p.price)} · {p.gstRate}% GST
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* quick-add chips */}
            <div className="flex flex-wrap gap-2 mt-3">
              {quickAdd.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => addProduct(p)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-foreground border border-border hover:border-accent hover:text-accent transition-colors duration-150"
                  data-ocid={`create_bill.quick_add.${p.id}`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Bill Items Table */}
          <div
            className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden"
            data-ocid="create_bill.items.panel"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-secondary border-b border-border">
                    <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Product
                    </th>
                    {isGST && (
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider w-20">
                        HSN
                      </th>
                    )}
                    <th className="px-3 py-2.5 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider w-28">
                      Qty
                    </th>
                    <th className="px-3 py-2.5 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider w-24">
                      Unit Price
                    </th>
                    {isGST && (
                      <th className="px-3 py-2.5 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider w-16">
                        GST%
                      </th>
                    )}
                    <th className="px-3 py-2.5 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider w-24">
                      Amount
                    </th>
                    <th className="w-10 px-2" />
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr>
                      <td
                        colSpan={isGST ? 7 : 5}
                        className="px-4 py-8 text-center text-muted-foreground text-sm"
                        data-ocid="create_bill.items.empty_state"
                      >
                        No items added. Search or scan a product above.
                      </td>
                    </tr>
                  ) : (
                    items.map((item, idx) => (
                      <tr
                        key={`bill-item-${item.productId}-${idx}`}
                        className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors duration-100"
                        data-ocid={`create_bill.item.${idx + 1}`}
                      >
                        <td className="px-3 py-2.5 font-medium text-foreground min-w-0">
                          {item.productName}
                        </td>
                        {isGST && (
                          <td className="px-3 py-2.5 text-muted-foreground font-mono text-xs">
                            4911
                          </td>
                        )}
                        <td className="px-3 py-2.5">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateQty(idx, -1)}
                              className="w-6 h-6 rounded flex items-center justify-center bg-secondary border border-border hover:border-primary hover:text-primary transition-colors duration-100"
                              data-ocid={`create_bill.qty_minus.${idx + 1}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center font-semibold text-sm tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(idx, 1)}
                              className="w-6 h-6 rounded flex items-center justify-center bg-secondary border border-border hover:border-primary hover:text-primary transition-colors duration-100"
                              data-ocid={`create_bill.qty_plus.${idx + 1}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums">
                          {fmt(item.rate)}
                        </td>
                        {isGST && (
                          <td className="px-3 py-2.5 text-right text-muted-foreground">
                            {item.gstRate}%
                          </td>
                        )}
                        <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-foreground">
                          {fmt(item.total)}
                        </td>
                        <td className="px-2 py-2.5">
                          <button
                            type="button"
                            onClick={() => removeItem(idx)}
                            className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors duration-150"
                            aria-label={`Remove ${item.productName}`}
                            data-ocid={`create_bill.delete_button.${idx + 1}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-3 py-2 border-t border-border bg-secondary/30">
              <button
                type="button"
                onClick={() =>
                  addProduct(
                    products[Math.floor(Math.random() * products.length)],
                  )
                }
                className="flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent/80 transition-colors duration-150"
                data-ocid="create_bill.add_row.button"
              >
                <Plus className="w-3.5 h-3.5" /> Add item
              </button>
            </div>
          </div>

          {/* GST Toggle */}
          <div
            className="bg-card rounded-xl border border-border p-4 shadow-subtle"
            data-ocid="create_bill.gst.panel"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  GST Invoice
                </p>
                <p className="text-xs text-muted-foreground">
                  Include GSTIN &amp; HSN in bill
                </p>
              </div>
              <Switch
                data-ocid="create_bill.gst.toggle"
                checked={isGST}
                onCheckedChange={setIsGST}
                className="data-[state=checked]:bg-primary"
              />
            </div>
            {isGST && (
              <div className="mt-3 flex items-center gap-3">
                <Label className="text-xs font-semibold text-muted-foreground whitespace-nowrap">
                  Customer GSTIN
                </Label>
                <Input
                  data-ocid="create_bill.gstin.input"
                  className="bg-background text-sm font-mono max-w-xs"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  placeholder="Enter GSTIN"
                />
                <span className="text-xs text-emerald-600 font-semibold">
                  ✓ Verified
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ══ RIGHT PANEL (35%) ═══════════════════════════════════════════════ */}
        <div className="flex flex-col gap-3 w-[35%] overflow-y-auto p-4 bg-secondary/20">
          {/* Bill Summary */}
          <div
            className="bg-card rounded-xl border-t-[3px] border-x border-b border-border shadow-subtle"
            style={{ borderTopColor: "oklch(var(--primary))" }}
            data-ocid="create_bill.summary.panel"
          >
            <div className="px-4 pt-4 pb-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Bill Summary
              </p>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer</span>
                  <span className="font-medium text-foreground truncate max-w-[60%] text-right">
                    {customerName || "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bill #</span>
                  <span className="font-mono text-xs text-foreground font-semibold">
                    {billNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="text-foreground">{todayDate()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>
                  <span className="text-foreground">{nowTime()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Branch</span>
                  <span className="text-foreground">
                    {selectedBranch?.name ?? "Chennai Central"}
                  </span>
                </div>
              </div>
              <Separator className="my-3" />
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="tabular-nums font-medium">
                    {fmt(subtotal)}
                  </span>
                </div>
                {isGST && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">GST</span>
                    <span className="tabular-nums text-muted-foreground">
                      {fmt(totalGST)}
                    </span>
                  </div>
                )}
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-semibold text-foreground">
                  TOTAL
                </span>
                <span
                  className="text-3xl font-bold font-display tabular-nums"
                  style={{ color: "oklch(var(--accent))" }}
                  data-ocid="create_bill.grand_total"
                >
                  {fmt(grandTotal)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Mode */}
          <div
            className="bg-card rounded-xl border border-border p-4 shadow-subtle"
            data-ocid="create_bill.payment.panel"
          >
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Payment Mode
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PAYMENT_OPTIONS.map(({ mode, label, Icon, colorClass }) => {
                const selected = paymentMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMode(mode)}
                    data-ocid={`create_bill.payment_${mode.toLowerCase()}.button`}
                    className={[
                      "flex flex-col items-center justify-center gap-1.5 rounded-lg py-3 border text-sm font-semibold transition-all duration-150",
                      selected
                        ? "bg-primary text-primary-foreground border-primary shadow-elevated scale-105"
                        : `bg-background border-border ${colorClass} hover:border-accent hover:shadow-subtle`,
                    ].join(" ")}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div
            className="flex flex-col gap-2"
            data-ocid="create_bill.actions.panel"
          >
            <Button
              onClick={handlePrintSave}
              className="w-full font-display text-base font-bold py-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated transition-smooth"
              data-ocid="create_bill.print_save.primary_button"
            >
              <Receipt className="w-4 h-4 mr-2" />
              Print &amp; Save Bill
            </Button>
            <Button
              variant="outline"
              className="w-full text-sm font-semibold border-border hover:border-accent hover:text-accent transition-smooth"
              data-ocid="create_bill.save_draft.button"
            >
              <FileText className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <button
              type="button"
              onClick={clearBill}
              className="text-xs font-medium text-destructive hover:text-destructive/80 mt-1 transition-colors duration-150 self-center flex items-center gap-1"
              data-ocid="create_bill.clear.button"
            >
              <X className="w-3 h-3" />
              Clear Bill
            </button>
          </div>

          {/* Quick Stats Strip */}
          <div
            className="rounded-xl border border-border bg-card px-4 py-3 grid grid-cols-2 divide-x divide-border shadow-subtle"
            data-ocid="create_bill.stats.panel"
          >
            <div className="pr-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Today's Bills
              </p>
              <p className="text-2xl font-bold font-display text-foreground mt-0.5">
                143
              </p>
            </div>
            <div className="pl-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Today's Revenue
              </p>
              <p
                className="text-2xl font-bold font-display mt-0.5"
                style={{ color: "oklch(var(--accent))" }}
              >
                ₹32,450
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
