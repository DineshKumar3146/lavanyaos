import { c as createLucideIcon, u as useApp, r as reactExports, b as branches, j as jsxRuntimeExports, k as cn, R as Receipt } from "./index-DDFs9Xuz.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { I as Input } from "./input-CAEsifL4.js";
import { P as PageHeader } from "./PageHeader-DVJGM5Sm.js";
import { S as StatusBadge } from "./StatusBadge-DY0zgroh.js";
import { D as Download } from "./download-DA_OkrSQ.js";
import { S as Search } from "./search-DomzP4jX.js";
import { X } from "./x-BuHJJS9Z.js";
import { E as Eye } from "./eye-C9y5plcr.js";
import { C as ChevronLeft } from "./chevron-left-Bhkt1mgo.js";
import { C as ChevronRight } from "./chevron-right-CNkg0XHh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
];
const Printer = createLucideIcon("printer", __iconNode);
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function formatTime(dateStr) {
  const n = Number.parseInt(dateStr.replace(/-/g, ""), 10) % 720;
  const h = 9 + Math.floor(n / 60);
  const m = n % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} ${ampm}`;
}
function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}
const paymentVariant = {
  Cash: "success",
  UPI: "info",
  Card: "gold",
  Credit: "warning"
};
const paymentLabel = {
  Cash: "Cash",
  UPI: "UPI",
  Card: "Card",
  Credit: "Credit"
};
function StatBox({ label, value, highlight }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[120px] bg-card rounded-lg border border-border px-4 py-3 flex flex-col gap-0.5 shadow-subtle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn(
          "text-lg font-bold font-display tracking-tight",
          highlight ? "text-accent" : "text-foreground"
        ),
        children: value
      }
    )
  ] });
}
const PAGE_SIZE = 8;
function Pagination({ total, page, onPage }) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const getPages = () => {
    if (pages <= 5) return Array.from({ length: pages }, (_, i) => i + 1);
    if (page <= 3) return [1, 2, 3, "…", pages];
    if (page >= pages - 2) return [1, "…", pages - 2, pages - 1, pages];
    return [1, "…", page - 1, page, page + 1, "…", pages];
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between px-5 py-3.5 border-t border-border",
      "data-ocid": "bills.pagination",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Showing",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-foreground", children: [
            Math.min((page - 1) * PAGE_SIZE + 1, total),
            "–",
            Math.min(page * PAGE_SIZE, total)
          ] }),
          " ",
          "of ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: total }),
          " bills"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onPage(page - 1),
              disabled: page === 1,
              "data-ocid": "bills.pagination_prev",
              className: "w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors",
              "aria-label": "Previous page",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
            }
          ),
          getPages().map(
            (p, i) => p === "…" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-7 h-7 flex items-center justify-center text-xs text-muted-foreground",
                children: "…"
              },
              `ellipsis-${String(i)}`
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onPage(p),
                "data-ocid": `bills.page.${p}`,
                className: cn(
                  "w-7 h-7 rounded text-xs font-medium transition-colors",
                  page === p ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                ),
                children: p
              },
              p
            )
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onPage(page + 1),
              disabled: page === pages,
              "data-ocid": "bills.pagination_next",
              className: "w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors",
              "aria-label": "Next page",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
            }
          )
        ] })
      ]
    }
  );
}
function BillRow({ bill, index, isEven }) {
  const itemCount = bill.items.reduce((sum, i) => sum + i.qty, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": `bills.bill.item.${index + 1}`,
      className: cn(
        "group border-b border-border/40 transition-colors",
        isEven ? "bg-card" : "bg-background/60",
        "hover:bg-primary/[0.03]"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-md bg-primary/8 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-3.5 h-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] font-semibold text-muted-foreground tracking-wide", children: bill.billNumber })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: formatDate(bill.date) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: formatTime(bill.date) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: bill.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground truncate max-w-[120px]", children: bill.customerPhone })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: bill.branchName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3.5 text-xs text-muted-foreground", children: [
          itemCount,
          " ",
          itemCount === 1 ? "item" : "items"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: paymentVariant[bill.paymentMode], dot: true, children: paymentLabel[bill.paymentMode] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-sm text-accent tabular-nums", children: formatINR(bill.grandTotal) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: bill.isGSTBill ? /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "success", children: "GST" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "neutral", children: "Non-GST" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `bills.view_button.${index + 1}`,
              title: "View bill",
              className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `bills.print_button.${index + 1}`,
              title: "Reprint",
              className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "w-3.5 h-3.5" })
            }
          )
        ] }) })
      ]
    }
  );
}
function BillsPage() {
  const { bills } = useApp();
  const [search, setSearch] = reactExports.useState("");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [filterBranch, setFilterBranch] = reactExports.useState("all");
  const [filterPayment, setFilterPayment] = reactExports.useState(
    "all"
  );
  const [gstOnly, setGstOnly] = reactExports.useState(false);
  const [page, setPage] = reactExports.useState(1);
  const [applied, setApplied] = reactExports.useState({
    search: "",
    dateFrom: "",
    dateTo: "",
    branch: "all",
    payment: "all",
    gstOnly: false
  });
  const branchNames = reactExports.useMemo(
    () => [...new Set(branches.map((b) => b.name))],
    []
  );
  const filtered = reactExports.useMemo(() => {
    const q = applied.search.toLowerCase();
    return bills.filter((b) => {
      if (q && !b.billNumber.toLowerCase().includes(q) && !b.customerName.toLowerCase().includes(q) && !String(b.grandTotal).includes(q))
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
      gstOnly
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
      gstOnly: false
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
      "GST"
    ];
    const rows = filtered.map((b) => [
      b.billNumber,
      b.date,
      b.customerName,
      b.branchName,
      b.items.reduce((s, i) => s + i.qty, 0),
      b.paymentMode,
      b.grandTotal,
      b.isGSTBill ? "GST" : "Non-GST"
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
  const hasActiveFilters = applied.search || applied.dateFrom || applied.dateTo || applied.branch !== "all" || applied.payment !== "all" || applied.gstOnly;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "bills.page", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Bills",
        subtitle: "Transaction History",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: handleExportCSV,
            "data-ocid": "bills.export_button",
            className: "gap-2 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60 font-semibold",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
              "Export CSV"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl shadow-subtle p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search by customer, bill #, amount…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleApply(),
              className: "pl-9 text-sm",
              "data-ocid": "bills.search_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 min-w-[140px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "bills-date-from",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "From"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "bills-date-from",
              type: "date",
              value: dateFrom,
              onChange: (e) => setDateFrom(e.target.value),
              className: "text-sm h-9",
              "data-ocid": "bills.date_from.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 min-w-[140px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "bills-date-to",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "To"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "bills-date-to",
              type: "date",
              value: dateTo,
              onChange: (e) => setDateTo(e.target.value),
              className: "text-sm h-9",
              "data-ocid": "bills.date_to.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "bills-branch-filter",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "Branch"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "bills-branch-filter",
              value: filterBranch,
              onChange: (e) => setFilterBranch(e.target.value),
              "data-ocid": "bills.branch_filter.select",
              "aria-label": "Filter by branch",
              className: "h-9 rounded-md border border-input bg-background text-sm px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[160px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Branches" }),
                branchNames.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: n, children: n }, n))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "bills-payment-filter",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "Payment"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "bills-payment-filter",
              value: filterPayment,
              onChange: (e) => setFilterPayment(e.target.value),
              "data-ocid": "bills.payment_filter.select",
              "aria-label": "Filter by payment mode",
              className: "h-9 rounded-md border border-input bg-background text-sm px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[130px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Modes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Cash", children: "Cash" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "UPI", children: "UPI" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Card", children: "Card" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Credit", children: "Credit" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5", children: "GST Filter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-9 rounded-md border border-input overflow-hidden text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setGstOnly(false),
                "data-ocid": "bills.gst_filter.all",
                className: cn(
                  "px-3 py-1.5 font-medium transition-colors",
                  !gstOnly ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"
                ),
                children: "All"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setGstOnly(true),
                "data-ocid": "bills.gst_filter.gst_only",
                className: cn(
                  "px-3 py-1.5 font-medium border-l border-input transition-colors",
                  gstOnly ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"
                ),
                children: "GST Bills Only"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
        (search || dateFrom || dateTo || filterBranch !== "all" || filterPayment !== "all" || gstOnly) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleReset,
            "data-ocid": "bills.reset_button",
            className: "h-9 px-3 text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
              "Reset"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleApply,
            "data-ocid": "bills.apply_filters_button",
            size: "sm",
            className: "h-9 px-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold",
            children: "Apply Filters"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", "data-ocid": "bills.summary.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatBox, { label: "Showing Bills", value: filtered.length }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatBox, { label: "Total Value", value: formatINR(totalAmt), highlight: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatBox, { label: "GST Bills", value: gstCount }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatBox,
        {
          label: "Avg. Bill Value",
          value: filtered.length ? formatINR(avgBill) : "—"
        }
      )
    ] }),
    hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", "data-ocid": "bills.active_filters", children: [
      applied.search && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-gold text-xs", children: [
        'Search: "',
        applied.search,
        '"'
      ] }),
      applied.dateFrom && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-gold text-xs", children: [
        "From: ",
        applied.dateFrom
      ] }),
      applied.dateTo && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-gold text-xs", children: [
        "To: ",
        applied.dateTo
      ] }),
      applied.branch !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-maroon text-xs", children: applied.branch }),
      applied.payment !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-maroon text-xs", children: applied.payment }),
      applied.gstOnly && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-maroon text-xs", children: "GST Bills Only" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border shadow-subtle overflow-hidden",
        "data-ocid": "bills.table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Bill #" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Date & Time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Customer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Branch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Items" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Payment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "GST" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider w-20", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: paginated.length > 0 ? paginated.map((bill, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              BillRow,
              {
                bill,
                index: (page - 1) * PAGE_SIZE + i,
                isEven: i % 2 === 0
              },
              bill.id
            )) : /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 9,
                className: "px-5 py-16 text-center",
                "data-ocid": "bills.empty_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-6 h-6 text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "No bills found" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Try adjusting your filters or search query" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: handleReset,
                      className: "text-xs text-accent font-semibold hover:underline",
                      children: "Clear all filters"
                    }
                  )
                ] })
              }
            ) }) })
          ] }) }),
          filtered.length > PAGE_SIZE && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Pagination,
            {
              total: filtered.length,
              page,
              onPage: (p) => {
                setPage(p);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }
          )
        ]
      }
    )
  ] });
}
export {
  BillsPage as default
};
