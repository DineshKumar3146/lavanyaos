import { c as createLucideIcon, j as jsxRuntimeExports, k as cn } from "./index-DDFs9Xuz.js";
import { T as TrendingUp } from "./trending-up-DxtniIWw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function KPICard({
  label,
  value,
  trend,
  trendLabel,
  icon,
  iconBg,
  className
}) {
  const isPositive = trend !== void 0 && trend >= 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "bg-card rounded-xl p-5 border border-border shadow-subtle hover:shadow-elevated transition-smooth flex flex-col gap-4",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "w-11 h-11 rounded-lg flex items-center justify-center",
                iconBg ?? "bg-primary/10"
              ),
              children: icon
            }
          ),
          trend !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
                isPositive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
              ),
              children: [
                isPositive ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-3 h-3" }),
                isPositive ? "+" : "",
                trend,
                "%"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kpi-value", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kpi-label mt-1", children: label }),
          trendLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: trendLabel })
        ] })
      ]
    }
  );
}
export {
  KPICard as K,
  TrendingDown as T
};
