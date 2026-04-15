import { useNavigate } from "@tanstack/react-router";
import { Building2, Calculator, Crown, User } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import type { Role } from "../types";

interface RoleCard {
  role: Role;
  label: string;
  description: string;
  badge: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const ROLES: RoleCard[] = [
  {
    role: "super_admin",
    label: "Super Admin",
    description: "Full system access",
    badge: "All Branches",
    Icon: Crown,
  },
  {
    role: "branch_manager",
    label: "Branch Manager",
    description: "Branch-level control",
    badge: "Branch Access",
    Icon: Building2,
  },
  {
    role: "staff",
    label: "Staff",
    description: "Point of sale access",
    badge: "POS Access",
    Icon: User,
  },
  {
    role: "accounting",
    label: "Accounting",
    description: "Finance & reports",
    badge: "Finance",
    Icon: Calculator,
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<Role>("super_admin");
  const [entering, setEntering] = useState(false);
  const { setRole } = useApp();
  const navigate = useNavigate();

  const handleContinue = () => {
    setEntering(true);
    setRole(selectedRole);
    setTimeout(() => {
      navigate({ to: "/dashboard" });
    }, 320);
  };

  return (
    <div
      className="min-h-screen flex overflow-hidden"
      data-ocid="login.page"
      style={{ fontFamily: "var(--font-body)" }}
    >
      {/* ── LEFT PANEL ── */}
      <div
        className="hidden lg:flex lg:w-[42%] flex-col relative overflow-hidden"
        style={{ backgroundColor: "#7B1C2E" }}
      >
        {/* Radial ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 30% 40%, rgba(201,150,58,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 80% 80%, rgba(255,255,255,0.04) 0%, transparent 60%)",
          }}
        />

        {/* Subtle geometric lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#C9963A"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Decorative arc */}
        <div
          className="absolute -right-24 top-1/4 w-64 h-64 rounded-full opacity-10 pointer-events-none"
          style={{
            border: "60px solid #C9963A",
          }}
        />
        <div
          className="absolute -left-16 bottom-20 w-48 h-48 rounded-full opacity-[0.06] pointer-events-none"
          style={{
            border: "40px solid #C9963A",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full px-12 py-14">
          {/* Top logo mark */}
          <div className="flex items-center gap-3 mb-auto">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{
                backgroundColor: "rgba(201,150,58,0.15)",
                border: "1.5px solid rgba(201,150,58,0.4)",
                color: "#C9963A",
                fontFamily: "var(--font-display)",
              }}
            >
              ✦
            </div>
            <span
              className="text-sm font-semibold tracking-widest uppercase"
              style={{ color: "rgba(201,150,58,0.7)" }}
            >
              LavanyaOS
            </span>
          </div>

          {/* Main hero text */}
          <div className="mt-auto mb-auto">
            {/* Gold pill badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide mb-8"
              style={{
                backgroundColor: "rgba(201,150,58,0.12)",
                border: "1px solid rgba(201,150,58,0.35)",
                color: "#C9963A",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "#C9963A" }}
              />
              6 Branches · 1 Command Center
            </div>

            {/* Main heading */}
            <h1
              className="text-6xl font-black leading-[1.02] tracking-tight mb-3"
              style={{
                fontFamily: "var(--font-display)",
                color: "#C9963A",
                textShadow: "0 2px 20px rgba(201,150,58,0.25)",
              }}
            >
              Lavanya
              <br />
              OS
            </h1>

            {/* Subtitle */}
            <p
              className="text-lg font-semibold mb-3 tracking-wide"
              style={{ color: "rgba(201,150,58,0.75)" }}
            >
              Centralized Operations
            </p>

            {/* Gold divider */}
            <div
              className="w-16 h-px mb-6"
              style={{
                background:
                  "linear-gradient(to right, #C9963A, rgba(201,150,58,0))",
              }}
            />

            {/* Tagline */}
            <p
              className="text-base leading-relaxed max-w-xs"
              style={{ color: "rgba(253,246,236,0.65)" }}
            >
              Manage all your branches from one powerful command center.
              Inventory, billing, and analytics — unified.
            </p>
          </div>

          {/* Bottom company */}
          <div className="mt-auto">
            <div
              className="w-full h-px mb-6"
              style={{
                background:
                  "linear-gradient(to right, rgba(201,150,58,0.3), transparent)",
              }}
            />
            <p
              className="text-xs tracking-widest uppercase"
              style={{ color: "rgba(253,246,236,0.35)" }}
            >
              Lavanya Frames & Arts Pvt. Ltd.
            </p>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div
        className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative"
        style={{ backgroundColor: "#FDF6EC" }}
      >
        {/* Subtle background texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 20%, rgba(201,150,58,0.06) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(123,28,46,0.04) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[480px]">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{ backgroundColor: "#7B1C2E", color: "#C9963A" }}
            >
              ✦
            </div>
            <span
              className="font-bold text-sm tracking-widest uppercase"
              style={{ color: "#7B1C2E", fontFamily: "var(--font-display)" }}
            >
              LavanyaOS
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h2
              className="text-4xl font-black tracking-tight mb-1.5"
              style={{
                fontFamily: "var(--font-display)",
                color: "#7B1C2E",
              }}
            >
              Welcome back.
            </h2>
            <p className="text-base" style={{ color: "#8A7260" }}>
              Select your role to sign in to your account
            </p>
          </div>

          {/* Role selection grid */}
          <div
            className="grid grid-cols-2 gap-3 mb-7"
            data-ocid="login.role_selector"
          >
            {ROLES.map(({ role, label, description, badge, Icon }, idx) => {
              const isSelected = selectedRole === role;
              return (
                <button
                  type="button"
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  data-ocid={`login.role_card.${idx + 1}`}
                  className="relative flex flex-col items-start text-left rounded-2xl p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 cursor-pointer"
                  style={{
                    border: isSelected
                      ? "2px solid #C9963A"
                      : "2px solid rgba(123,28,46,0.12)",
                    backgroundColor: isSelected
                      ? "rgba(123,28,46,0.06)"
                      : "rgba(255,255,255,0.7)",
                    boxShadow: isSelected
                      ? "0 0 0 4px rgba(201,150,58,0.1), 0 4px 16px rgba(123,28,46,0.1)"
                      : "0 1px 4px rgba(0,0,0,0.05)",
                    transform: isSelected ? "translateY(-1px)" : "none",
                  }}
                >
                  {/* Selected check */}
                  {isSelected && (
                    <div
                      className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "#C9963A" }}
                    >
                      <svg
                        width="10"
                        height="8"
                        viewBox="0 0 10 8"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M1 3.5L3.8 6.5L9 1"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{
                      backgroundColor: isSelected
                        ? "rgba(123,28,46,0.1)"
                        : "rgba(123,28,46,0.06)",
                      color: isSelected ? "#7B1C2E" : "#9E6B55",
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Label */}
                  <p
                    className="text-sm font-bold mb-0.5 leading-tight"
                    style={{
                      color: isSelected ? "#7B1C2E" : "#4A3728",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {label}
                  </p>

                  {/* Description */}
                  <p className="text-xs mb-2.5" style={{ color: "#9E8070" }}>
                    {description}
                  </p>

                  {/* Badge */}
                  <span
                    className="text-[10px] font-semibold tracking-wide rounded-full px-2.5 py-0.5"
                    style={{
                      backgroundColor: isSelected
                        ? "rgba(201,150,58,0.15)"
                        : "rgba(123,28,46,0.08)",
                      color: isSelected ? "#A07020" : "#7B4A38",
                    }}
                  >
                    {badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Continue button */}
          <button
            type="button"
            onClick={handleContinue}
            disabled={entering}
            data-ocid="login.continue_button"
            className="w-full rounded-xl py-4 text-base font-bold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 disabled:opacity-70"
            style={{
              fontFamily: "var(--font-display)",
              backgroundColor: entering ? "#9E2840" : "#7B1C2E",
              color: "#C9963A",
              boxShadow: "0 4px 20px rgba(123,28,46,0.3)",
              transform: entering ? "scale(0.99)" : "scale(1)",
              letterSpacing: "0.03em",
            }}
            onMouseEnter={(e) => {
              if (!entering) {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#9E2840";
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 6px 24px rgba(123,28,46,0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (!entering) {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#7B1C2E";
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 4px 20px rgba(123,28,46,0.3)";
              }
            }}
          >
            {entering ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
                  />
                </svg>
                Entering dashboard…
              </span>
            ) : (
              "Continue →"
            )}
          </button>

          {/* Demo note */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: "#C9963A" }}
            />
            <p className="text-xs" style={{ color: "#9E8070" }}>
              Demo Mode — No password required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
