import { c as createLucideIcon, j as jsxRuntimeExports, k as cn, r as reactExports, i as inventoryItems, P as Package, S as ShoppingCart, b as branches } from "./index-DDFs9Xuz.js";
import { B as Button } from "./button-VTj1RKt_.js";
import { R as Root, C as Content, a as Close, T as Title, P as Portal, O as Overlay } from "./index-8U0v90a_.js";
import { X } from "./x-BuHJJS9Z.js";
import { I as Input } from "./input-CAEsifL4.js";
import { L as Label } from "./label-C7iAmNBV.js";
import { P as PageHeader } from "./PageHeader-DVJGM5Sm.js";
import { P as Plus } from "./plus-XDia-5Bk.js";
import { T as TriangleAlert } from "./triangle-alert-B8DqTSQI.js";
import { A as ArrowDown } from "./arrow-down-DEshlWkG.js";
import { S as Search } from "./search-DomzP4jX.js";
import "./index-BFQJkivo.js";
import "./index-CnuMrHOn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
const extendedInventory = [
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
    lastUpdated: "2026-04-10"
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
    lastUpdated: "2026-04-08"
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
    lastUpdated: "2026-04-12"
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
    lastUpdated: "2026-04-11"
  }
];
function StockBadge({ stock, threshold, status }) {
  if (status === "out_of_stock") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 ring-1 ring-red-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3" }),
      "Out of Stock"
    ] });
  }
  if (stock <= Math.floor(threshold * 0.4)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-orange-50 text-orange-700 ring-1 ring-orange-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" }),
      "Critical"
    ] });
  }
  if (status === "low_stock") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 ring-1 ring-amber-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
      "Low Stock"
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" }),
    "In Stock"
  ] });
}
function RestockModal({ item, onClose }) {
  const [qty, setQty] = reactExports.useState("");
  const [confirmed, setConfirmed] = reactExports.useState(false);
  function handleConfirm() {
    if (!qty || Number.isNaN(Number(qty)) || Number(qty) <= 0) return;
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      setQty("");
      onClose();
    }, 1400);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!item, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm bg-card border-border",
      "data-ocid": "restock.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg text-foreground", children: "Restock Product" }) }),
        item && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-3 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: item.productName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.branchName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Current Stock:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: cn(
                    "text-sm font-bold",
                    item.status === "out_of_stock" ? "text-red-600" : item.status === "low_stock" ? "text-amber-600" : "text-foreground"
                  ),
                  children: [
                    item.currentStock,
                    " units"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "restock-qty",
                className: "text-sm font-medium text-foreground",
                children: "Quantity to Add"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "restock-qty",
                type: "number",
                min: "1",
                placeholder: "e.g. 25",
                value: qty,
                onChange: (e) => setQty(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "restock.input"
              }
            )
          ] }),
          confirmed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-emerald-50 text-emerald-700 rounded-lg px-3 py-2 text-sm font-medium flex items-center gap-2",
              "data-ocid": "restock.success_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500" }),
                "Restocked successfully!"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1 border-border text-muted-foreground",
                onClick: onClose,
                "data-ocid": "restock.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90",
                onClick: handleConfirm,
                disabled: !qty || Number(qty) <= 0,
                "data-ocid": "restock.confirm_button",
                children: "Confirm Restock"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const BRANCH_OPTIONS = ["All Branches", ...branches.map((b) => b.name)];
function InventoryPage() {
  const [search, setSearch] = reactExports.useState("");
  const [branchFilter, setBranchFilter] = reactExports.useState("All Branches");
  const [stockFilter, setStockFilter] = reactExports.useState("all");
  const [restockItem, setRestockItem] = reactExports.useState(null);
  const tableRef = reactExports.useRef(null);
  const lowItems = extendedInventory.filter((i) => i.status === "low_stock");
  const outItems = extendedInventory.filter((i) => i.status === "out_of_stock");
  const criticalItems = extendedInventory.filter(
    (i) => i.currentStock > 0 && i.currentStock <= Math.floor(i.threshold * 0.4)
  );
  const alertCount = lowItems.length + criticalItems.length;
  const filtered = extendedInventory.filter((item) => {
    const q = search.toLowerCase();
    const matchQ = !q || item.productName.toLowerCase().includes(q) || item.branchName.toLowerCase().includes(q);
    const matchB = branchFilter === "All Branches" || item.branchName === branchFilter;
    const matchS = stockFilter === "all" || stockFilter === "in_stock" && item.status === "in_stock" || stockFilter === "low_stock" && (item.status === "low_stock" || item.currentStock > 0 && item.currentStock <= Math.floor(item.threshold * 0.4)) || stockFilter === "out_of_stock" && item.status === "out_of_stock";
    return matchQ && matchB && matchS;
  });
  const totalSKUs = new Set(extendedInventory.map((i) => i.productId)).size;
  function scrollToAlerts() {
    setStockFilter("low_stock");
    setTimeout(
      () => {
        var _a;
        return (_a = tableRef.current) == null ? void 0 : _a.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      },
      80
    );
  }
  const stockFilterOptions = [
    { value: "all", label: "All" },
    { value: "in_stock", label: "In Stock" },
    { value: "low_stock", label: "Low Stock" },
    { value: "out_of_stock", label: "Out of Stock" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "inventory.page", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Inventory",
        subtitle: "Stock Management Across Branches",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-sm",
            "data-ocid": "inventory.add_stock.primary_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add Stock"
            ]
          }
        )
      }
    ),
    alertCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: scrollToAlerts,
        className: "w-full text-left group",
        "data-ocid": "inventory.alert_banner",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-amber-50 border border-amber-300 rounded-xl px-5 py-3.5 shadow-sm group-hover:bg-amber-100 transition-colors duration-200", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-amber-400/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4.5 h-4.5 text-amber-700" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-amber-800", children: [
              "⚠ ",
              alertCount,
              " Items Below Threshold — Requires Restocking"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-600 mt-0.5", children: [
              criticalItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mr-2 font-medium", children: [
                criticalItems.length,
                " Critical"
              ] }),
              lowItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mr-2", children: [
                lowItems.length,
                " Low Stock"
              ] }),
              outItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                outItems.length,
                " Out of Stock"
              ] }),
              "· Click to view affected items"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-4 h-4 text-amber-600 flex-shrink-0 group-hover:translate-y-0.5 transition-transform" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
      {
        label: "Total SKUs",
        value: totalSKUs,
        icon: Package,
        color: "text-primary",
        bg: "bg-primary/8",
        ocid: "inventory.kpi_skus.card"
      },
      {
        label: "Low Stock Items",
        value: alertCount,
        icon: TriangleAlert,
        color: "text-amber-700",
        bg: "bg-amber-50",
        ocid: "inventory.kpi_low.card"
      },
      {
        label: "Out of Stock",
        value: outItems.length,
        icon: CircleX,
        color: "text-red-600",
        bg: "bg-red-50",
        ocid: "inventory.kpi_out.card"
      }
    ].map(({ label, value, icon: Icon, color, bg, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border px-5 py-4 flex items-center gap-4 shadow-sm",
        "data-ocid": ocid,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                bg
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: cn("w-5 h-5", color) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground leading-none", children: value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: label })
          ] })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border px-4 py-3 flex flex-wrap items-center gap-3 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-wrap", children: BRANCH_OPTIONS.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setBranchFilter(b),
          className: cn(
            "px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150 border",
            branchFilter === b ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
          ),
          "data-ocid": `inventory.branch_filter.${b.toLowerCase().replace(/[\s.]/g, "_")}`,
          children: b
        },
        b
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-5 bg-border flex-shrink-0 hidden sm:block" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: stockFilterOptions.map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setStockFilter(value),
          className: cn(
            "px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150 border",
            stockFilter === value ? value === "all" ? "bg-primary text-primary-foreground border-primary" : value === "in_stock" ? "bg-emerald-600 text-white border-emerald-600" : value === "low_stock" ? "bg-amber-600 text-white border-amber-600" : "bg-red-600 text-white border-red-600" : "bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
          ),
          "data-ocid": `inventory.status_filter.${value}`,
          children: label
        },
        value
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px] ml-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search products or branches…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-8 h-8 text-xs bg-background border-input",
            "data-ocid": "inventory.search_input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: tableRef,
        className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/40 border-b border-border", children: [
              "Product",
              "HSN",
              "Branch",
              "Current Stock",
              "Threshold",
              "Status",
              "Last Restocked",
              "Actions"
            ].map((col, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: cn(
                  "py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                  i === 0 ? "text-left px-5" : i >= 6 ? "text-center px-3" : "text-left px-3"
                ),
                children: col
              },
              col
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              filtered.map((item, idx) => {
                const isCritical = item.currentStock > 0 && item.currentStock <= Math.floor(item.threshold * 0.4);
                const isOut = item.status === "out_of_stock";
                const isLow = item.status === "low_stock";
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: cn(
                      "border-b border-border/60 hover:bg-muted/20 transition-colors duration-150",
                      isOut && "bg-red-50/40",
                      isCritical && !isOut && "bg-orange-50/40",
                      isLow && !isCritical && "bg-amber-50/20"
                    ),
                    "data-ocid": `inventory.item.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground leading-snug", children: item.productName }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-xs text-muted-foreground font-mono", children: "4911" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium bg-muted px-2 py-0.5 rounded text-muted-foreground", children: item.branchName }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3 text-right", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: cn(
                              "font-bold tabular-nums text-sm",
                              isOut ? "text-red-600" : isCritical ? "text-orange-600" : isLow ? "text-amber-600" : "text-foreground"
                            ),
                            children: item.currentStock
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "units" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right text-xs text-muted-foreground tabular-nums", children: item.threshold }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        StockBadge,
                        {
                          stock: item.currentStock,
                          threshold: item.threshold,
                          status: item.status
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: new Date(item.lastUpdated).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short"
                        }
                      ) }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center", children: isOut ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setRestockItem(item),
                          className: "inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-150",
                          "data-ocid": `inventory.order_now.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3 h-3" }),
                            "Order Now"
                          ]
                        }
                      ) : isCritical ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setRestockItem(item),
                          className: "inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-150",
                          "data-ocid": `inventory.urgent_restock.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
                            "Urgent"
                          ]
                        }
                      ) : isLow ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setRestockItem(item),
                          className: "inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold border border-primary text-primary rounded-md hover:bg-primary/8 transition-colors duration-150",
                          "data-ocid": `inventory.restock.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }),
                            "Restock"
                          ]
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/50", children: "—" }) })
                    ]
                  },
                  item.id
                );
              }),
              filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 8,
                  className: "px-5 py-14 text-center",
                  "data-ocid": "inventory.empty_state",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-8 h-8 text-muted-foreground/40" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No inventory items match your filters" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          setSearch("");
                          setBranchFilter("All Branches");
                          setStockFilter("all");
                        },
                        className: "text-xs text-primary underline underline-offset-2 hover:no-underline",
                        children: "Clear filters"
                      }
                    )
                  ] })
                }
              ) })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-2.5 border-t border-border bg-muted/20 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Showing",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: filtered.length }),
              " ",
              "of",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: extendedInventory.length }),
              " ",
              "items"
            ] }),
            (search || branchFilter !== "All Branches" || stockFilter !== "all") && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setSearch("");
                  setBranchFilter("All Branches");
                  setStockFilter("all");
                },
                className: "text-xs text-primary hover:underline",
                "data-ocid": "inventory.clear_filters.button",
                children: "Clear filters"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(RestockModal, { item: restockItem, onClose: () => setRestockItem(null) })
  ] });
}
export {
  InventoryPage as default
};
