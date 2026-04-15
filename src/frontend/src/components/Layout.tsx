import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  ChevronDown,
  FilePlus,
  FileText,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Package,
  Receipt,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { branches } from "../data/sampleData";
import type { Role } from "../types";

const navItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    roles: ["super_admin", "branch_manager", "staff", "accounting"],
  },
  {
    label: "Branches",
    path: "/branches",
    icon: GitBranch,
    roles: ["super_admin"],
  },
  {
    label: "Create Bill",
    path: "/create-bill",
    icon: FilePlus,
    roles: ["super_admin", "branch_manager", "staff"],
  },
  {
    label: "Bills",
    path: "/bills",
    icon: FileText,
    roles: ["super_admin", "branch_manager", "staff", "accounting"],
  },
  {
    label: "Orders",
    path: "/orders",
    icon: ShoppingCart,
    roles: ["super_admin", "branch_manager", "accounting"],
  },
  {
    label: "Inventory",
    path: "/inventory",
    icon: Package,
    roles: ["super_admin", "branch_manager", "staff"],
  },
  {
    label: "Reports",
    path: "/reports",
    icon: BarChart3,
    roles: ["super_admin", "branch_manager", "accounting"],
  },
  {
    label: "Expenses",
    path: "/expenses",
    icon: Receipt,
    roles: ["super_admin", "branch_manager", "accounting"],
  },
  {
    label: "Customers",
    path: "/customers",
    icon: Users,
    roles: ["super_admin", "branch_manager", "staff"],
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
    roles: ["super_admin"],
  },
] as const;

const roleLabels: Record<Role, string> = {
  super_admin: "Super Admin",
  branch_manager: "Branch Manager",
  staff: "Staff",
  accounting: "Accounting",
};

const demoRoleOptions: { label: string; value: Role }[] = [
  { label: "Super Admin", value: "super_admin" },
  { label: "Branch Manager — Chennai Central", value: "branch_manager" },
  { label: "Staff — T. Nagar", value: "staff" },
  { label: "Accounting", value: "accounting" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentRole, selectedBranch, setRole, setBranch } = useApp();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const filteredNav = navItems.filter((item) =>
    (item.roles as readonly string[]).includes(currentRole),
  );

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const currentNavItem = navItems.find((n) => currentPath.startsWith(n.path));
  const pageTitle = currentNavItem?.label ?? "LavanyaOS";

  const userInitials =
    currentRole === "super_admin"
      ? "SA"
      : currentRole === "branch_manager"
        ? "BM"
        : currentRole === "staff"
          ? "ST"
          : "AC";

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Sidebar ── */}
      <aside
        className="w-60 flex-shrink-0 flex flex-col h-full overflow-y-auto"
        style={{ backgroundColor: "#7B1C2E" }}
      >
        {/* Logo */}
        <div className="px-5 pt-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-lg font-bold flex-shrink-0"
              style={{ backgroundColor: "#C9963A", color: "#7B1C2E" }}
            >
              L
            </div>
            <div>
              <h1
                className="font-display text-lg font-bold leading-none"
                style={{ color: "#C9963A" }}
              >
                LavanyaOS
              </h1>
              <p
                className="text-xs mt-0.5"
                style={{ color: "rgba(201,150,58,0.6)" }}
              >
                Centralized Operations
              </p>
            </div>
          </div>
        </div>

        {/* Branch Selector (non-super-admin) */}
        {currentRole !== "super_admin" && (
          <div className="px-3 pt-3">
            <label
              htmlFor="branch-select"
              className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
              style={{ color: "rgba(201,150,58,0.7)" }}
            >
              Branch
            </label>
            <select
              id="branch-select"
              value={selectedBranch?.id ?? ""}
              onChange={(e) =>
                setBranch(branches.find((b) => b.id === e.target.value) ?? null)
              }
              className="w-full rounded-md px-2.5 py-1.5 text-sm focus:outline-none"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                color: "#FDF6EC",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              {branches.map((b) => (
                <option
                  key={b.id}
                  value={b.id}
                  style={{ backgroundColor: "#7B1C2E" }}
                >
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Navigation */}
        <nav
          className="flex-1 px-3 pt-4 pb-2 flex flex-col gap-0.5"
          data-ocid="sidebar.nav"
        >
          {filteredNav.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentPath === item.path ||
              currentPath.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                to={item.path}
                data-ocid={`sidebar.${item.label.toLowerCase().replace(" ", "_")}.link`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth group relative",
                  isActive ? "text-white" : "hover:text-white",
                )}
                style={
                  isActive
                    ? { backgroundColor: "#C9963A", color: "#fff" }
                    : { color: "rgba(253,246,236,0.72)" }
                }
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "rgba(255,255,255,0.08)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLElement).style.backgroundColor = "";
                }}
              >
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                    style={{ backgroundColor: "rgba(253,246,236,0.8)" }}
                  />
                )}
                <Icon className="w-4 h-4 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom: Role badge + Logout */}
        <div className="px-3 pt-2 pb-5 border-t border-white/10 flex flex-col gap-2 mt-auto">
          <div className="flex items-center justify-center">
            <span
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: "#C9963A", color: "#7B1C2E" }}
              data-ocid="sidebar.role_badge"
            >
              {roleLabels[currentRole]}
            </span>
          </div>
          <button
            type="button"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-smooth w-full"
            style={{ color: "rgba(253,246,236,0.6)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "rgba(255,255,255,0.08)";
              (e.currentTarget as HTMLElement).style.color =
                "rgba(253,246,236,1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "";
              (e.currentTarget as HTMLElement).style.color =
                "rgba(253,246,236,0.6)";
            }}
            data-ocid="sidebar.logout_button"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header
          className="flex-shrink-0 h-14 flex items-center justify-between px-6 border-b border-border"
          style={{ backgroundColor: "#fff" }}
          data-ocid="topbar"
        >
          <div>
            <h2 className="text-base font-semibold font-display text-foreground leading-none">
              {pageTitle}
            </h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">{today}</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Role switcher */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground hidden sm:block">
                Demo Role:
              </span>
              <select
                value={currentRole}
                onChange={(e) => setRole(e.target.value as Role)}
                className="rounded-md border border-input bg-background text-xs px-2.5 py-1.5 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="topbar.role_switcher"
              >
                {demoRoleOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Notification bell */}
            <button
              type="button"
              className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-muted transition-smooth"
              aria-label="Notifications"
              data-ocid="topbar.notifications_button"
            >
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: "#C9963A" }}
              />
            </button>

            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer flex-shrink-0"
              style={{ backgroundColor: "#7B1C2E", color: "#FDF6EC" }}
              data-ocid="topbar.user_avatar"
            >
              {userInitials}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ backgroundColor: "#FDF6EC" }}
          data-ocid="main.content"
        >
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
