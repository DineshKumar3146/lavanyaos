import { c as createLucideIcon, r as reactExports, u as useApp, a as useNavigate, j as jsxRuntimeExports } from "./index-DDFs9Xuz.js";
import { B as Building2 } from "./building-2-Dh4-n0nF.js";
import { U as User } from "./user-Bce9l4-J.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
];
const Calculator = createLucideIcon("calculator", __iconNode$1);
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
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode);
const ROLES = [
  {
    role: "super_admin",
    label: "Super Admin",
    description: "Full system access",
    badge: "All Branches",
    Icon: Crown
  },
  {
    role: "branch_manager",
    label: "Branch Manager",
    description: "Branch-level control",
    badge: "Branch Access",
    Icon: Building2
  },
  {
    role: "staff",
    label: "Staff",
    description: "Point of sale access",
    badge: "POS Access",
    Icon: User
  },
  {
    role: "accounting",
    label: "Accounting",
    description: "Finance & reports",
    badge: "Finance",
    Icon: Calculator
  }
];
function LoginPage() {
  const [selectedRole, setSelectedRole] = reactExports.useState("super_admin");
  const [entering, setEntering] = reactExports.useState(false);
  const { setRole } = useApp();
  const navigate = useNavigate();
  const handleContinue = () => {
    setEntering(true);
    setRole(selectedRole);
    setTimeout(() => {
      navigate({ to: "/dashboard" });
    }, 320);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex overflow-hidden",
      "data-ocid": "login.page",
      style: { fontFamily: "var(--font-body)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "hidden lg:flex lg:w-[42%] flex-col relative overflow-hidden",
            style: { backgroundColor: "#7B1C2E" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none",
                  style: {
                    background: "radial-gradient(ellipse 80% 60% at 30% 40%, rgba(201,150,58,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 80% 80%, rgba(255,255,255,0.04) 0%, transparent 60%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  className: "absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none",
                  xmlns: "http://www.w3.org/2000/svg",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "pattern",
                      {
                        id: "grid",
                        width: "48",
                        height: "48",
                        patternUnits: "userSpaceOnUse",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M 48 0 L 0 0 0 48",
                            fill: "none",
                            stroke: "#C9963A",
                            strokeWidth: "1"
                          }
                        )
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100%", height: "100%", fill: "url(#grid)" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute -right-24 top-1/4 w-64 h-64 rounded-full opacity-10 pointer-events-none",
                  style: {
                    border: "60px solid #C9963A"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute -left-16 bottom-20 w-48 h-48 rounded-full opacity-[0.06] pointer-events-none",
                  style: {
                    border: "40px solid #C9963A"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col h-full px-12 py-14", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-auto", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold",
                      style: {
                        backgroundColor: "rgba(201,150,58,0.15)",
                        border: "1.5px solid rgba(201,150,58,0.4)",
                        color: "#C9963A",
                        fontFamily: "var(--font-display)"
                      },
                      children: "✦"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm font-semibold tracking-widest uppercase",
                      style: { color: "rgba(201,150,58,0.7)" },
                      children: "LavanyaOS"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto mb-auto", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide mb-8",
                      style: {
                        backgroundColor: "rgba(201,150,58,0.12)",
                        border: "1px solid rgba(201,150,58,0.35)",
                        color: "#C9963A"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-1.5 h-1.5 rounded-full",
                            style: { backgroundColor: "#C9963A" }
                          }
                        ),
                        "6 Branches · 1 Command Center"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "h1",
                    {
                      className: "text-6xl font-black leading-[1.02] tracking-tight mb-3",
                      style: {
                        fontFamily: "var(--font-display)",
                        color: "#C9963A",
                        textShadow: "0 2px 20px rgba(201,150,58,0.25)"
                      },
                      children: [
                        "Lavanya",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                        "OS"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-lg font-semibold mb-3 tracking-wide",
                      style: { color: "rgba(201,150,58,0.75)" },
                      children: "Centralized Operations"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-16 h-px mb-6",
                      style: {
                        background: "linear-gradient(to right, #C9963A, rgba(201,150,58,0))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-base leading-relaxed max-w-xs",
                      style: { color: "rgba(253,246,236,0.65)" },
                      children: "Manage all your branches from one powerful command center. Inventory, billing, and analytics — unified."
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-full h-px mb-6",
                      style: {
                        background: "linear-gradient(to right, rgba(201,150,58,0.3), transparent)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs tracking-widest uppercase",
                      style: { color: "rgba(253,246,236,0.35)" },
                      children: "Lavanya Frames & Arts Pvt. Ltd."
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-1 flex flex-col items-center justify-center px-6 py-12 relative",
            style: { backgroundColor: "#FDF6EC" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none",
                  style: {
                    backgroundImage: "radial-gradient(circle at 70% 20%, rgba(201,150,58,0.06) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(123,28,46,0.04) 0%, transparent 50%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full max-w-[480px]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex lg:hidden items-center gap-2 mb-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold",
                      style: { backgroundColor: "#7B1C2E", color: "#C9963A" },
                      children: "✦"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-bold text-sm tracking-widest uppercase",
                      style: { color: "#7B1C2E", fontFamily: "var(--font-display)" },
                      children: "LavanyaOS"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-4xl font-black tracking-tight mb-1.5",
                      style: {
                        fontFamily: "var(--font-display)",
                        color: "#7B1C2E"
                      },
                      children: "Welcome back."
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base", style: { color: "#8A7260" }, children: "Select your role to sign in to your account" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "grid grid-cols-2 gap-3 mb-7",
                    "data-ocid": "login.role_selector",
                    children: ROLES.map(({ role, label, description, badge, Icon }, idx) => {
                      const isSelected = selectedRole === role;
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setSelectedRole(role),
                          "data-ocid": `login.role_card.${idx + 1}`,
                          className: "relative flex flex-col items-start text-left rounded-2xl p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 cursor-pointer",
                          style: {
                            border: isSelected ? "2px solid #C9963A" : "2px solid rgba(123,28,46,0.12)",
                            backgroundColor: isSelected ? "rgba(123,28,46,0.06)" : "rgba(255,255,255,0.7)",
                            boxShadow: isSelected ? "0 0 0 4px rgba(201,150,58,0.1), 0 4px 16px rgba(123,28,46,0.1)" : "0 1px 4px rgba(0,0,0,0.05)",
                            transform: isSelected ? "translateY(-1px)" : "none"
                          },
                          children: [
                            isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center",
                                style: { backgroundColor: "#C9963A" },
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "svg",
                                  {
                                    width: "10",
                                    height: "8",
                                    viewBox: "0 0 10 8",
                                    fill: "none",
                                    "aria-hidden": "true",
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "path",
                                      {
                                        d: "M1 3.5L3.8 6.5L9 1",
                                        stroke: "white",
                                        strokeWidth: "1.8",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                      }
                                    )
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "w-9 h-9 rounded-xl flex items-center justify-center mb-3",
                                style: {
                                  backgroundColor: isSelected ? "rgba(123,28,46,0.1)" : "rgba(123,28,46,0.06)",
                                  color: isSelected ? "#7B1C2E" : "#9E6B55"
                                },
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                className: "text-sm font-bold mb-0.5 leading-tight",
                                style: {
                                  color: isSelected ? "#7B1C2E" : "#4A3728",
                                  fontFamily: "var(--font-display)"
                                },
                                children: label
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mb-2.5", style: { color: "#9E8070" }, children: description }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "text-[10px] font-semibold tracking-wide rounded-full px-2.5 py-0.5",
                                style: {
                                  backgroundColor: isSelected ? "rgba(201,150,58,0.15)" : "rgba(123,28,46,0.08)",
                                  color: isSelected ? "#A07020" : "#7B4A38"
                                },
                                children: badge
                              }
                            )
                          ]
                        },
                        role
                      );
                    })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: handleContinue,
                    disabled: entering,
                    "data-ocid": "login.continue_button",
                    className: "w-full rounded-xl py-4 text-base font-bold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 disabled:opacity-70",
                    style: {
                      fontFamily: "var(--font-display)",
                      backgroundColor: entering ? "#9E2840" : "#7B1C2E",
                      color: "#C9963A",
                      boxShadow: "0 4px 20px rgba(123,28,46,0.3)",
                      transform: entering ? "scale(0.99)" : "scale(1)",
                      letterSpacing: "0.03em"
                    },
                    onMouseEnter: (e) => {
                      if (!entering) {
                        e.currentTarget.style.backgroundColor = "#9E2840";
                        e.currentTarget.style.boxShadow = "0 6px 24px rgba(123,28,46,0.4)";
                      }
                    },
                    onMouseLeave: (e) => {
                      if (!entering) {
                        e.currentTarget.style.backgroundColor = "#7B1C2E";
                        e.currentTarget.style.boxShadow = "0 4px 20px rgba(123,28,46,0.3)";
                      }
                    },
                    children: entering ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          className: "animate-spin w-4 h-4",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          "aria-hidden": "true",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "circle",
                              {
                                className: "opacity-25",
                                cx: "12",
                                cy: "12",
                                r: "10",
                                stroke: "currentColor",
                                strokeWidth: "3"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                className: "opacity-75",
                                fill: "currentColor",
                                d: "M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
                              }
                            )
                          ]
                        }
                      ),
                      "Entering dashboard…"
                    ] }) : "Continue →"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center justify-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-1.5 h-1.5 rounded-full animate-pulse",
                      style: { backgroundColor: "#C9963A" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#9E8070" }, children: "Demo Mode — No password required" })
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  LoginPage as default
};
