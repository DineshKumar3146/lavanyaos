import { c as createLucideIcon, r as reactExports, s as sampleOrders, b as branches, j as jsxRuntimeExports, S as ShoppingCart, P as Package, k as cn } from "./index-DDFs9Xuz.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { I as Input } from "./input-CAEsifL4.js";
import { P as PageHeader } from "./PageHeader-DVJGM5Sm.js";
import { S as StatusBadge } from "./StatusBadge-DY0zgroh.js";
import { D as Download } from "./download-DA_OkrSQ.js";
import { M as MapPin } from "./map-pin-B6N6VB1m.js";
import { S as Search } from "./search-DomzP4jX.js";
import { X } from "./x-BuHJJS9Z.js";
import { E as Eye } from "./eye-C9y5plcr.js";
import { C as ChevronLeft } from "./chevron-left-Bhkt1mgo.js";
import { C as ChevronRight } from "./chevron-right-CNkg0XHh.js";
import { P as Phone } from "./phone-CHIQqQC3.js";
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
function formatINR(n) {
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}
function formatDate(d) {
  return new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
const statusConfig = {
  pending: { label: "Pending", variant: "gold", dot: true },
  confirmed: { label: "Confirmed", variant: "gold", dot: true },
  processing: { label: "Processing", variant: "info", dot: true },
  shipped: { label: "Shipped", variant: "warning", dot: true },
  delivered: { label: "Delivered", variant: "success", dot: true },
  cancelled: { label: "Cancelled", variant: "danger", dot: true }
};
const paymentModeConfig = {
  UPI: { label: "UPI", variant: "info" },
  Card: { label: "Card", variant: "gold" },
  NetBanking: { label: "Net Banking", variant: "neutral" },
  COD: { label: "COD", variant: "warning" }
};
const allStatuses = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled"
];
function SummaryCard({ label, value, sub, accent, icon }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-[150px] bg-card rounded-xl border border-border shadow-subtle px-4 py-4 flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
        style: { backgroundColor: accent ? "#C9963A22" : "#7B1C2E11" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: accent ? "#C9963A" : "#7B1C2E" }, children: icon })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "text-xl font-bold font-display tracking-tight",
            accent ? "text-accent" : "text-foreground"
          ),
          children: value
        }
      ),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: sub })
    ] })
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
      "data-ocid": "orders.pagination",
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
          " orders"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onPage(page - 1),
              disabled: page === 1,
              "data-ocid": "orders.pagination_prev",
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
                "data-ocid": `orders.page.${p}`,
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
              "data-ocid": "orders.pagination_next",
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
function OrderDetailPanel({
  order,
  onClose,
  onStatusChange
}) {
  const sc = statusConfig[order.status];
  const itemsTotal = order.items.reduce((s, i) => s + i.qty * i.price, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex m-0 max-w-none max-h-none w-full h-full bg-transparent p-0 border-0",
      "aria-label": "Order details",
      "data-ocid": "orders.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "flex-1 bg-black/40 cursor-default",
            onClick: onClose,
            "aria-label": "Close order details",
            tabIndex: -1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "aside",
          {
            className: "w-[480px] flex-shrink-0 h-full overflow-y-auto flex flex-col shadow-2xl",
            style: { backgroundColor: "#FDF6EC" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 z-10",
                  style: { backgroundColor: "#7B1C2E" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "h2",
                        {
                          className: "font-display font-bold text-base",
                          style: { color: "#FDF6EC" },
                          children: order.orderNumber
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs mt-0.5",
                          style: { color: "rgba(253,246,236,0.65)" },
                          children: formatDate(order.orderDate)
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        "data-ocid": "orders.close_button",
                        "aria-label": "Close",
                        className: "w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10",
                        style: { color: "#FDF6EC" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 px-6 py-5 space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-card rounded-xl border border-border p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: sc.variant, dot: sc.dot, children: sc.label }),
                    order.trackingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[11px] text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-3 h-3" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: order.trackingId })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      value: order.status,
                      onChange: (e) => onStatusChange(order.id, e.target.value),
                      "data-ocid": "orders.status_update.select",
                      "aria-label": "Update order status",
                      className: "h-8 rounded-md border border-input bg-background text-xs px-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                      children: allStatuses.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: statusConfig[s].label }, s))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2", children: "Branch" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: order.branchName })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4 space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Customer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: order.customerName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5 flex-shrink-0" }),
                      order.customerPhone
                    ] }),
                    order.customerEmail && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 flex items-center justify-center flex-shrink-0 text-[10px] font-bold", children: "@" }),
                      order.customerEmail
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 text-xs text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 mt-0.5 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: order.deliveryAddress })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Ordered Items" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60 bg-muted/30", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Item" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Qty" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Price" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Total" })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "tr",
                      {
                        className: cn(
                          "border-b border-border/40",
                          i % 2 === 0 ? "bg-card" : "bg-background/60"
                        ),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-xs text-foreground font-medium", children: item.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-center text-xs text-muted-foreground", children: item.qty }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right text-xs text-muted-foreground tabular-nums", children: formatINR(item.price) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right text-xs font-semibold text-foreground tabular-nums", children: formatINR(item.qty * item.price) })
                        ]
                      },
                      String(i)
                    )) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-3", children: "Order Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums font-medium text-foreground", children: formatINR(itemsTotal) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "GST" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums font-medium text-foreground", children: formatINR(order.gst) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between pt-2 border-t border-border font-bold",
                      style: { color: "#7B1C2E" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm", children: "Grand Total" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "tabular-nums text-base",
                            style: { color: "#C9963A" },
                            children: formatINR(order.grandTotal)
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Payment Mode" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatusBadge,
                      {
                        variant: paymentModeConfig[order.paymentMode].variant,
                        children: paymentModeConfig[order.paymentMode].label
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Payment Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatusBadge,
                      {
                        variant: order.paymentStatus === "paid" ? "success" : order.paymentStatus === "cod" ? "warning" : "danger",
                        dot: true,
                        children: order.paymentStatus === "paid" ? "Paid" : order.paymentStatus === "cod" ? "COD" : "Pending"
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function OrderRow({ order, index, isEven, onView }) {
  const sc = statusConfig[order.status];
  const pm = paymentModeConfig[order.paymentMode];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": `orders.order.item.${index + 1}`,
      className: cn(
        "group border-b border-border/40 transition-colors cursor-pointer",
        isEven ? "bg-card" : "bg-background/60",
        "hover:bg-primary/[0.03]"
      ),
      onClick: onView,
      onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && onView(),
      tabIndex: 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-md bg-primary/8 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3.5 h-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] font-semibold text-muted-foreground tracking-wide", children: order.orderNumber })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground block truncate max-w-[140px]", children: order.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: order.customerPhone })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: order.branchName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3.5 text-xs text-muted-foreground", children: [
          order.items.reduce((s, i) => s + i.qty, 0),
          " item",
          order.items.reduce((s, i) => s + i.qty, 0) !== 1 ? "s" : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-sm text-accent tabular-nums", children: formatINR(order.grandTotal) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: pm.variant, children: pm.label }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: sc.variant, dot: sc.dot, children: sc.label }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-xs text-muted-foreground", children: formatDate(order.orderDate) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: (e) => {
              e.stopPropagation();
              onView();
            },
            "data-ocid": `orders.view_button.${index + 1}`,
            title: "View order details",
            className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors opacity-0 group-hover:opacity-100",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
          }
        ) })
      ]
    }
  );
}
function OrdersPage() {
  const [orders, setOrders] = reactExports.useState(sampleOrders);
  const [search, setSearch] = reactExports.useState("");
  const [filterBranch, setFilterBranch] = reactExports.useState("all");
  const [filterStatus, setFilterStatus] = reactExports.useState(
    "all"
  );
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [selectedOrder, setSelectedOrder] = reactExports.useState(null);
  const [applied, setApplied] = reactExports.useState({
    search: "",
    branch: "all",
    status: "all",
    dateFrom: "",
    dateTo: ""
  });
  const branchNames = reactExports.useMemo(() => branches.map((b) => b.name), []);
  const filtered = reactExports.useMemo(() => {
    const q = applied.search.toLowerCase();
    return orders.filter((o) => {
      if (q && !o.orderNumber.toLowerCase().includes(q) && !o.customerName.toLowerCase().includes(q))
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
      dateTo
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
      dateTo: ""
    });
    setPage(1);
  }
  function handleStatusChange(id, status) {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
    if ((selectedOrder == null ? void 0 : selectedOrder.id) === id) {
      setSelectedOrder((prev) => prev ? { ...prev, status } : prev);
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
      "Date"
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
      o.orderDate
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
  const totalOrders = orders.length;
  const pendingCount = orders.filter(
    (o) => o.status === "pending" || o.status === "confirmed"
  ).length;
  const shippedCount = orders.filter((o) => o.status === "shipped").length;
  const deliveredCount = orders.filter((o) => o.status === "delivered").length;
  const hasActiveFilters = applied.search || applied.branch !== "all" || applied.status !== "all" || applied.dateFrom || applied.dateTo;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "orders.page", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Online Orders",
        subtitle: "Track and manage all online orders across branches",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: handleExportCSV,
            "data-ocid": "orders.export_button",
            className: "gap-2 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60 font-semibold",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
              "Export CSV"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", "data-ocid": "orders.summary.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          label: "Total Orders",
          value: totalOrders,
          sub: "all time",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          label: "Pending / Confirmed",
          value: pendingCount,
          sub: "awaiting fulfillment",
          accent: true,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          label: "Shipped",
          value: shippedCount,
          sub: "in transit",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          label: "Delivered",
          value: deliveredCount,
          sub: "completed",
          accent: true,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl shadow-subtle p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search by order # or customer name…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleApply(),
              className: "pl-9 text-sm",
              "data-ocid": "orders.search_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 min-w-[140px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "orders-date-from",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "From"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "orders-date-from",
              type: "date",
              value: dateFrom,
              onChange: (e) => setDateFrom(e.target.value),
              className: "text-sm h-9",
              "data-ocid": "orders.date_from.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 min-w-[140px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "orders-date-to",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "To"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "orders-date-to",
              type: "date",
              value: dateTo,
              onChange: (e) => setDateTo(e.target.value),
              className: "text-sm h-9",
              "data-ocid": "orders.date_to.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "orders-branch-filter",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "Branch"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "orders-branch-filter",
              value: filterBranch,
              onChange: (e) => setFilterBranch(e.target.value),
              "data-ocid": "orders.branch_filter.select",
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
              htmlFor: "orders-status-filter",
              className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-0.5",
              children: "Status"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "orders-status-filter",
              value: filterStatus,
              onChange: (e) => setFilterStatus(e.target.value),
              "data-ocid": "orders.status_filter.select",
              "aria-label": "Filter by status",
              className: "h-9 rounded-md border border-input bg-background text-sm px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Statuses" }),
                allStatuses.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: statusConfig[s].label }, s))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
        (search || filterBranch !== "all" || filterStatus !== "all" || dateFrom || dateTo) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleReset,
            "data-ocid": "orders.reset_button",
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
            "data-ocid": "orders.apply_filters_button",
            size: "sm",
            className: "h-9 px-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold",
            children: "Apply Filters"
          }
        )
      ] })
    ] }),
    hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", "data-ocid": "orders.active_filters", children: [
      applied.search && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-gold text-xs", children: [
        'Search: "',
        applied.search,
        '"'
      ] }),
      applied.branch !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-maroon text-xs", children: applied.branch }),
      applied.status !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-maroon text-xs", children: statusConfig[applied.status].label }),
      applied.dateFrom && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-gold text-xs", children: [
        "From: ",
        applied.dateFrom
      ] }),
      applied.dateTo && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-gold text-xs", children: [
        "To: ",
        applied.dateTo
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border shadow-subtle overflow-hidden",
        "data-ocid": "orders.table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Order #" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Customer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Branch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Items" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Payment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider", children: "Order Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-[11px] font-bold text-muted-foreground uppercase tracking-wider w-16", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: paginated.length > 0 ? paginated.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              OrderRow,
              {
                order,
                index: (page - 1) * PAGE_SIZE + i,
                isEven: i % 2 === 0,
                onView: () => setSelectedOrder(order)
              },
              order.id
            )) : /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 9,
                className: "px-5 py-16 text-center",
                "data-ocid": "orders.empty_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-6 h-6 text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "No orders found" }),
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
    ),
    selectedOrder && /* @__PURE__ */ jsxRuntimeExports.jsx(
      OrderDetailPanel,
      {
        order: selectedOrder,
        onClose: () => setSelectedOrder(null),
        onStatusChange: handleStatusChange
      }
    )
  ] });
}
export {
  OrdersPage as default
};
