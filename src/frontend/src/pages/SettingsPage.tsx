import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { branches, products } from "@/data/sampleData";
import { cn } from "@/lib/utils";
import type { Branch, Product } from "@/types";
import {
  Building2,
  Check,
  ChevronDown,
  FileText,
  Package,
  Pencil,
  Plus,
  PowerOff,
  Receipt,
  Save,
  Settings,
  ShieldAlert,
  UploadCloud,
  Users,
} from "lucide-react";
import { useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

type SettingSection =
  | "branches"
  | "products"
  | "gst"
  | "staff"
  | "billing"
  | "system";

interface StaffMember {
  id: string;
  name: string;
  role: "super_admin" | "branch_manager" | "staff" | "accounting";
  branch: string;
  status: "active" | "inactive";
  lastLogin: string;
}

// ─── Sample Staff Data ─────────────────────────────────────────────────────

const staffMembers: StaffMember[] = [
  {
    id: "s1",
    name: "Vikram Rajan",
    role: "super_admin",
    branch: "Head Office",
    status: "active",
    lastLogin: "Today, 09:12 AM",
  },
  {
    id: "s2",
    name: "Priya Subramaniam",
    role: "branch_manager",
    branch: "T. Nagar",
    status: "active",
    lastLogin: "Today, 08:45 AM",
  },
  {
    id: "s3",
    name: "Arjun Krishnan",
    role: "branch_manager",
    branch: "Velachery",
    status: "active",
    lastLogin: "Yesterday, 06:30 PM",
  },
  {
    id: "s4",
    name: "Meena Iyer",
    role: "branch_manager",
    branch: "Mylapore",
    status: "active",
    lastLogin: "Today, 10:02 AM",
  },
  {
    id: "s5",
    name: "Suresh Balaji",
    role: "branch_manager",
    branch: "Tambaram",
    status: "active",
    lastLogin: "Today, 07:58 AM",
  },
  {
    id: "s6",
    name: "Kavitha Natarajan",
    role: "branch_manager",
    branch: "Anna Nagar",
    status: "active",
    lastLogin: "Yesterday, 07:15 PM",
  },
  {
    id: "s7",
    name: "Bharathi Devi",
    role: "accounting",
    branch: "Chennai Central",
    status: "active",
    lastLogin: "Today, 09:30 AM",
  },
  {
    id: "s8",
    name: "Saravanan Muthu",
    role: "staff",
    branch: "Chennai Central",
    status: "active",
    lastLogin: "Today, 08:00 AM",
  },
  {
    id: "s9",
    name: "Divya Radha",
    role: "staff",
    branch: "T. Nagar",
    status: "inactive",
    lastLogin: "3 days ago",
  },
];

// ─── Nav Items ──────────────────────────────────────────────────────────────

const navItems: { id: SettingSection; label: string; icon: React.ReactNode }[] =
  [
    {
      id: "branches",
      label: "Branch Management",
      icon: <Building2 size={15} />,
    },
    { id: "products", label: "Product Masters", icon: <Package size={15} /> },
    { id: "gst", label: "GST Configuration", icon: <Receipt size={15} /> },
    { id: "staff", label: "Staff Management", icon: <Users size={15} /> },
    {
      id: "billing",
      label: "Billing Preferences",
      icon: <FileText size={15} />,
    },
    { id: "system", label: "System Preferences", icon: <Settings size={15} /> },
  ];

// ─── Role Badge ──────────────────────────────────────────────────────────────

function RoleBadge({ role }: { role: StaffMember["role"] }) {
  const map: Record<StaffMember["role"], { label: string; className: string }> =
    {
      super_admin: {
        label: "Super Admin",
        className: "bg-primary/10 text-primary ring-1 ring-primary/30",
      },
      branch_manager: {
        label: "Branch Manager",
        className: "bg-accent/10 text-accent ring-1 ring-accent/30",
      },
      staff: {
        label: "Staff",
        className: "bg-muted text-muted-foreground ring-1 ring-border",
      },
      accounting: {
        label: "Accounting",
        className: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
      },
    };
  const { label, className } = map[role];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        className,
      )}
    >
      {label}
    </span>
  );
}

// ─── Panel: Branch Management ─────────────────────────────────────────────

function BranchPanel() {
  const [branchData, setBranchData] = useState<Branch[]>(branches);

  function toggleStatus(id: string) {
    setBranchData((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b)),
    );
  }

  return (
    <div data-ocid="settings.branches.panel">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold font-display text-foreground">
            Manage Branches
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {branchData.filter((b) => b.isActive).length} active ·{" "}
            {branchData.length} total
          </p>
        </div>
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-ocid="settings.branches.add_button"
        >
          <Plus size={14} className="mr-1.5" />
          Add New Branch
        </Button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-secondary border-b border-border">
              {["Branch", "ID", "Manager", "City", "Status", ""].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {branchData.map((branch, idx) => (
              <tr
                key={branch.id}
                className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40"
                data-ocid={`settings.branches.item.${idx + 1}`}
              >
                <td className="px-4 py-3.5 font-medium text-foreground">
                  {branch.name}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                  {branch.code}
                </td>
                <td className="px-4 py-3.5 text-foreground">
                  {branch.manager}
                </td>
                <td className="px-4 py-3.5 text-muted-foreground">
                  {branch.location.split(",").pop()?.trim()}
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge
                    variant={branch.isActive ? "success" : "neutral"}
                    dot
                  >
                    {branch.isActive ? "Active" : "Inactive"}
                  </StatusBadge>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2.5 text-xs"
                      data-ocid={`settings.branches.edit_button.${idx + 1}`}
                    >
                      <Pencil size={12} className="mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "h-7 px-2.5 text-xs",
                        branch.isActive
                          ? "text-red-600 hover:text-red-700 hover:bg-red-50"
                          : "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50",
                      )}
                      onClick={() => toggleStatus(branch.id)}
                      data-ocid={`settings.branches.delete_button.${idx + 1}`}
                    >
                      <PowerOff size={12} className="mr-1" />
                      {branch.isActive ? "Deactivate" : "Activate"}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Panel: Product Masters ───────────────────────────────────────────────

function ProductPanel() {
  const [productData, setProductData] = useState<Product[]>(
    products.slice(0, 6),
  );

  function updateGST(id: string, rate: string) {
    setProductData((prev) =>
      prev.map((p) => (p.id === id ? { ...p, gstRate: Number(rate) } : p)),
    );
  }

  return (
    <div data-ocid="settings.products.panel">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold font-display text-foreground">
            Product Masters
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {productData.length} products configured
          </p>
        </div>
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-ocid="settings.products.add_button"
        >
          <Plus size={14} className="mr-1.5" />
          Add Product
        </Button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-secondary border-b border-border">
              {[
                "Product Name",
                "HSN",
                "Base Price",
                "GST Rate",
                "Category",
                "",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {productData.map((p, idx) => (
              <tr
                key={p.id}
                className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40"
                data-ocid={`settings.products.item.${idx + 1}`}
              >
                <td className="px-4 py-3.5 font-medium text-foreground">
                  {p.name}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">
                  {p.hsn}
                </td>
                <td className="px-4 py-3.5 font-semibold text-accent tabular-nums">
                  ₹{p.price.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3.5">
                  <Select
                    value={String(p.gstRate)}
                    onValueChange={(v) => updateGST(p.id, v)}
                  >
                    <SelectTrigger
                      className="h-7 w-20 text-xs"
                      data-ocid={`settings.products.select.${idx + 1}`}
                    >
                      <SelectValue />
                      <ChevronDown size={12} />
                    </SelectTrigger>
                    <SelectContent>
                      {["0", "5", "12", "18"].map((r) => (
                        <SelectItem key={r} value={r} className="text-xs">
                          {r}%
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="px-4 py-3.5 text-muted-foreground">
                  {p.category}
                </td>
                <td className="px-4 py-3.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2.5 text-xs"
                    data-ocid={`settings.products.edit_button.${idx + 1}`}
                  >
                    <Pencil size={12} className="mr-1" />
                    Edit
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Panel: GST Configuration ────────────────────────────────────────────

function GSTPanel() {
  const [gstin, setGstin] = useState("33AAACL1234F1Z5");
  const [invoicePrefix, setInvoicePrefix] = useState("BILL-2026-");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div data-ocid="settings.gst.panel">
      <div className="mb-5">
        <h2 className="text-lg font-bold font-display text-foreground">
          GST Configuration
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage your tax registration and invoice settings
        </p>
      </div>

      <div className="grid gap-5">
        <div className="rounded-xl border border-border bg-background p-5">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Company Tax Details
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                GSTIN
              </Label>
              <Input
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="font-mono text-sm h-9"
                data-ocid="settings.gst.gstin_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                State
              </Label>
              <Input
                defaultValue="Tamil Nadu"
                readOnly
                className="text-sm h-9 bg-muted/40"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Invoice Prefix
              </Label>
              <Input
                value={invoicePrefix}
                onChange={(e) => setInvoicePrefix(e.target.value)}
                className="font-mono text-sm h-9"
                data-ocid="settings.gst.invoice_prefix_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Registration Type
              </Label>
              <Input
                defaultValue="Regular Taxpayer"
                readOnly
                className="text-sm h-9 bg-muted/40"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background p-5">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            HSN-wise GST Rates
          </h3>
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-secondary border-b border-border">
                  {["HSN Code", "Description", "Condition", "GST Rate"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border hover:bg-secondary/30">
                  <td className="px-4 py-3 font-mono text-xs font-medium">
                    4911
                  </td>
                  <td className="px-4 py-3 text-foreground">
                    Printed Pictures &amp; Frames
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    MRP &lt; ₹1,000
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant="info">12%</StatusBadge>
                  </td>
                </tr>
                <tr className="hover:bg-secondary/30">
                  <td className="px-4 py-3 font-mono text-xs font-medium">
                    4911
                  </td>
                  <td className="px-4 py-3 text-foreground">
                    Printed Pictures &amp; Frames
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    MRP ≥ ₹1,000
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant="warning">18%</StatusBadge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <Button
          onClick={handleSave}
          className={cn(
            "w-fit transition-smooth",
            saved
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-primary text-primary-foreground hover:bg-primary/90",
          )}
          data-ocid="settings.gst.save_button"
        >
          {saved ? (
            <>
              <Check size={14} className="mr-1.5" />
              Saved
            </>
          ) : (
            <>
              <Save size={14} className="mr-1.5" />
              Save Configuration
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

// ─── Panel: Staff Management ──────────────────────────────────────────────

function StaffPanel() {
  return (
    <div data-ocid="settings.staff.panel">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold font-display text-foreground">
            Staff Management
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {staffMembers.filter((s) => s.status === "active").length} active
            members
          </p>
        </div>
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-ocid="settings.staff.add_button"
        >
          <Plus size={14} className="mr-1.5" />
          Add Staff
        </Button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-secondary border-b border-border">
              {["Name", "Role", "Branch", "Status", "Last Login", ""].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wider"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {staffMembers.map((s, idx) => (
              <tr
                key={s.id}
                className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40"
                data-ocid={`settings.staff.item.${idx + 1}`}
              >
                <td className="px-4 py-3.5 font-medium text-foreground">
                  {s.name}
                </td>
                <td className="px-4 py-3.5">
                  <RoleBadge role={s.role} />
                </td>
                <td className="px-4 py-3.5 text-muted-foreground">
                  {s.branch}
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge
                    variant={s.status === "active" ? "success" : "neutral"}
                    dot
                  >
                    {s.status === "active" ? "Active" : "Inactive"}
                  </StatusBadge>
                </td>
                <td className="px-4 py-3.5 text-muted-foreground text-xs">
                  {s.lastLogin}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2.5 text-xs"
                    data-ocid={`settings.staff.edit_button.${idx + 1}`}
                  >
                    <Pencil size={12} className="mr-1" />
                    Edit
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Panel: Billing Preferences ──────────────────────────────────────────

function BillingPanel() {
  const [gstInclusive, setGstInclusive] = useState(false);
  const [printFormat, setPrintFormat] = useState<"a4" | "thermal">("a4");
  const [defaultPayment, setDefaultPayment] = useState("UPI");

  return (
    <div data-ocid="settings.billing.panel">
      <div className="mb-5">
        <h2 className="text-lg font-bold font-display text-foreground">
          Billing Preferences
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Configure bill generation and print defaults
        </p>
      </div>

      <div className="grid gap-5">
        <div className="rounded-xl border border-border bg-background p-5 grid grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Default Payment Mode
            </Label>
            <Select value={defaultPayment} onValueChange={setDefaultPayment}>
              <SelectTrigger
                className="h-9 text-sm"
                data-ocid="settings.billing.payment_mode_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["Cash", "UPI", "Card", "Credit"].map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Bill Number Format
            </Label>
            <Input
              defaultValue="{BRANCH}-{YEAR}-{SEQNO}"
              className="font-mono text-sm h-9"
              data-ocid="settings.billing.bill_format_input"
            />
          </div>

          <div className="flex items-center justify-between col-span-2 p-4 rounded-lg bg-muted/40 border border-border">
            <div>
              <p className="text-sm font-semibold text-foreground">
                GST Inclusive Pricing
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                When enabled, displayed prices already include GST
              </p>
            </div>
            <Switch
              checked={gstInclusive}
              onCheckedChange={setGstInclusive}
              data-ocid="settings.billing.gst_inclusive_switch"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background p-5">
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-4">
            Print Format
          </Label>
          <div className="flex gap-3">
            {(
              [
                {
                  id: "a4",
                  label: "A4 Paper",
                  desc: "Standard invoice format",
                  icon: "📄",
                },
                {
                  id: "thermal",
                  label: "80mm Thermal",
                  desc: "Receipt printer format",
                  icon: "🖨️",
                },
              ] as const
            ).map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => setPrintFormat(fmt.id)}
                className={cn(
                  "flex-1 rounded-lg border-2 p-4 text-left transition-smooth",
                  printFormat === fmt.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-accent/50",
                )}
                data-ocid={`settings.billing.print_format_${fmt.id}`}
              >
                <div className="text-2xl mb-2">{fmt.icon}</div>
                <p className="text-sm font-semibold text-foreground">
                  {fmt.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {fmt.desc}
                </p>
                {printFormat === fmt.id && (
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <Check size={11} />
                    Selected
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Panel: System Preferences ────────────────────────────────────────────

function SystemPanel() {
  const [companyName, setCompanyName] = useState("Lavanya Frames & Arts");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div data-ocid="settings.system.panel">
      <div className="mb-5">
        <h2 className="text-lg font-bold font-display text-foreground">
          System Preferences
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Company identity, locale, and display settings
        </p>
      </div>

      <div className="grid gap-5">
        <div className="rounded-xl border border-border bg-background p-5">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Company Identity
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Company Name
              </Label>
              <Input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="text-sm h-9"
                data-ocid="settings.system.company_name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Currency
              </Label>
              <Input
                defaultValue="INR ₹"
                readOnly
                className="text-sm h-9 bg-muted/40"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Date Format
              </Label>
              <Input
                defaultValue="DD/MM/YYYY"
                readOnly
                className="text-sm h-9 bg-muted/40 font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                Time Zone
              </Label>
              <Input
                defaultValue="Asia/Kolkata (IST +5:30)"
                readOnly
                className="text-sm h-9 bg-muted/40"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background p-5">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Company Logo
          </h3>
          <div
            className="rounded-xl border-2 border-dashed border-border hover:border-accent/50 transition-smooth p-8 flex flex-col items-center justify-center gap-3 cursor-pointer bg-muted/20 hover:bg-accent/5"
            data-ocid="settings.system.logo_dropzone"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <UploadCloud size={22} className="text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-foreground">
                Drop your logo here
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                PNG, SVG recommended · Max 2MB · 200×200px minimum
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-1 text-xs"
              data-ocid="settings.system.logo_upload_button"
            >
              Browse Files
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background p-5">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Theme
          </h3>
          <div className="flex gap-3 flex-wrap">
            {[
              {
                id: "maroon-gold",
                label: "Maroon & Gold",
                primary: "#7B1C2E",
                accent: "#C9963A",
                selected: true,
              },
              {
                id: "navy-silver",
                label: "Navy & Silver",
                primary: "#1a2e4a",
                accent: "#8B9CB0",
                selected: false,
              },
              {
                id: "forest-amber",
                label: "Forest & Amber",
                primary: "#1f3d2b",
                accent: "#d4943a",
                selected: false,
              },
            ].map((theme) => (
              <div
                key={theme.id}
                className={cn(
                  "relative flex items-center gap-3 rounded-lg border-2 px-4 py-3 cursor-pointer transition-smooth",
                  theme.selected
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground/40 opacity-60",
                )}
                data-ocid={`settings.system.theme_${theme.id}`}
              >
                <div className="flex gap-1.5">
                  <span
                    className="w-5 h-5 rounded-full shadow-sm"
                    style={{ background: theme.primary }}
                  />
                  <span
                    className="w-5 h-5 rounded-full shadow-sm"
                    style={{ background: theme.accent }}
                  />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {theme.label}
                </span>
                {theme.selected && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <Check size={10} className="text-primary-foreground" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <Button
          onClick={handleSave}
          className={cn(
            "w-full h-11 text-sm font-semibold transition-smooth",
            saved
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-primary text-primary-foreground hover:bg-primary/90",
          )}
          data-ocid="settings.system.save_button"
        >
          {saved ? (
            <>
              <Check size={16} className="mr-2" />
              All Settings Saved
            </>
          ) : (
            <>
              <Save size={16} className="mr-2" />
              Save All Settings
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingSection>("branches");

  const panelMap: Record<SettingSection, React.ReactNode> = {
    branches: <BranchPanel />,
    products: <ProductPanel />,
    gst: <GSTPanel />,
    staff: <StaffPanel />,
    billing: <BillingPanel />,
    system: <SystemPanel />,
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6" data-ocid="settings.page">
      <PageHeader
        title="Settings & Masters"
        subtitle="System Configuration — Super Admin Only"
        action={
          <Badge className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold gap-1.5 flex items-center">
            <ShieldAlert size={12} />
            Super Admin Access Required
          </Badge>
        }
      />

      <Separator />

      <div className="flex gap-6 items-start">
        {/* Sidebar navigation */}
        <nav
          className="w-52 flex-shrink-0 rounded-xl bg-card border border-border overflow-hidden shadow-subtle"
          data-ocid="settings.nav"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-left transition-smooth border-b border-border last:border-0",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary hover:text-foreground",
                )}
                data-ocid={`settings.nav.${item.id}`}
              >
                <span
                  className={cn(
                    isActive
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground",
                  )}
                >
                  {item.icon}
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Content area */}
        <div className="flex-1 min-w-0 rounded-xl bg-card border border-border p-6 shadow-subtle">
          {panelMap[activeSection]}
        </div>
      </div>
    </div>
  );
}
