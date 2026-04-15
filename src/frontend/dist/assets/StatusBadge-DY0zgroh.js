import { j as jsxRuntimeExports, k as cn } from "./index-DDFs9Xuz.js";
const variantStyles = {
  success: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  danger: "bg-red-50 text-red-700 ring-1 ring-red-200",
  neutral: "bg-muted text-muted-foreground ring-1 ring-border",
  gold: "bg-accent/10 text-accent ring-1 ring-accent/30",
  maroon: "bg-primary/10 text-primary ring-1 ring-primary/30",
  info: "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
};
const dotStyles = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  neutral: "bg-muted-foreground",
  gold: "bg-accent",
  maroon: "bg-primary",
  info: "bg-blue-500"
};
function StatusBadge({
  variant = "neutral",
  children,
  className,
  dot
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        variantStyles[variant],
        className
      ),
      children: [
        dot && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "w-1.5 h-1.5 rounded-full flex-shrink-0",
              dotStyles[variant]
            )
          }
        ),
        children
      ]
    }
  );
}
export {
  StatusBadge as S
};
