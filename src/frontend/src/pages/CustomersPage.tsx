import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowRight,
  Building2,
  Calendar,
  Eye,
  LayoutGrid,
  LayoutList,
  MapPin,
  Package,
  Phone,
  Receipt,
  RefreshCw,
  Search,
  ShoppingBag,
  Star,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { bills, branches, customers } from "../data/sampleData";
import type { Customer } from "../types";

// ────────────────────────────────────────────────────────────
// Enriched CRM data — 12 detailed customers matching requirements
// ────────────────────────────────────────────────────────────
const CRM_CUSTOMERS: Customer[] = [
  {
    id: "crm1",
    name: "Ramesh Kumar",
    phone: "9876543210",
    email: "ramesh.kumar@gmail.com",
    city: "Chennai",
    totalPurchases: 12,
    totalSpend: 24500,
    lastVisit: "2026-04-14",
    preferredBranch: "Chennai Central",
  },
  {
    id: "crm2",
    name: "Priya Nair",
    phone: "9845671234",
    email: "priya.nair@gmail.com",
    city: "T.Nagar",
    totalPurchases: 8,
    totalSpend: 16800,
    lastVisit: "2026-04-12",
    preferredBranch: "T. Nagar",
  },
  {
    id: "crm3",
    name: "Suresh Iyer",
    phone: "9912345678",
    city: "Velachery",
    totalPurchases: 5,
    totalSpend: 9200,
    lastVisit: "2026-04-10",
    preferredBranch: "Velachery",
  },
  {
    id: "crm4",
    name: "Meena Raghavan",
    phone: "9988776655",
    email: "meena.raghavan@gmail.com",
    city: "Mylapore",
    totalPurchases: 23,
    totalSpend: 48750,
    lastVisit: "2026-04-14",
    preferredBranch: "Chennai Central",
  },
  {
    id: "crm5",
    name: "Deepa Lakshmi",
    phone: "9765432109",
    city: "Tambaram",
    totalPurchases: 3,
    totalSpend: 5400,
    lastVisit: "2026-03-28",
    preferredBranch: "Tambaram",
  },
  {
    id: "crm6",
    name: "Anand Krishnan",
    phone: "9654321098",
    email: "anand.k@gmail.com",
    city: "Anna Nagar",
    totalPurchases: 15,
    totalSpend: 31200,
    lastVisit: "2026-04-13",
    preferredBranch: "Anna Nagar",
  },
  {
    id: "crm7",
    name: "Walk-in Customer",
    phone: "",
    city: "Chennai",
    totalPurchases: 1,
    totalSpend: 450,
    lastVisit: "2026-04-14",
    preferredBranch: "Chennai Central",
  },
  {
    id: "crm8",
    name: "Vijayalakshmi Rajan",
    phone: "9444012345",
    email: "viji.rajan@gmail.com",
    city: "Mylapore",
    totalPurchases: 11,
    totalSpend: 22100,
    lastVisit: "2026-04-11",
    preferredBranch: "Mylapore",
  },
  {
    id: "crm9",
    name: "Karthik Sundaram",
    phone: "9500312456",
    city: "Velachery",
    totalPurchases: 6,
    totalSpend: 11350,
    lastVisit: "2026-04-09",
    preferredBranch: "Velachery",
  },
  {
    id: "crm10",
    name: "Revathi Balaji",
    phone: "9789123456",
    email: "revathi.b@gmail.com",
    city: "T.Nagar",
    totalPurchases: 9,
    totalSpend: 18600,
    lastVisit: "2026-04-07",
    preferredBranch: "T. Nagar",
  },
  {
    id: "crm11",
    name: "Selvam Murugesan",
    phone: "9345678901",
    city: "Tambaram",
    totalPurchases: 4,
    totalSpend: 7800,
    lastVisit: "2026-04-05",
    preferredBranch: "Tambaram",
  },
  {
    id: "crm12",
    name: "Nalini Thiyagarajan",
    phone: "9812345670",
    email: "nalini.t@gmail.com",
    city: "Anna Nagar",
    totalPurchases: 7,
    totalSpend: 14400,
    lastVisit: "2026-04-03",
    preferredBranch: "Anna Nagar",
  },
];

// Branch color palette (deterministic per branch name)
const BRANCH_COLORS: Record<
  string,
  { bg: string; text: string; ring: string }
> = {
  "Chennai Central": {
    bg: "bg-primary/15",
    text: "text-primary",
    ring: "ring-primary/30",
  },
  "T. Nagar": {
    bg: "bg-accent/15",
    text: "text-accent",
    ring: "ring-accent/30",
  },
  Velachery: {
    bg: "bg-blue-100",
    text: "text-blue-700",
    ring: "ring-blue-200",
  },
  Mylapore: {
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    ring: "ring-emerald-200",
  },
  Tambaram: {
    bg: "bg-purple-100",
    text: "text-purple-700",
    ring: "ring-purple-200",
  },
  "Anna Nagar": {
    bg: "bg-orange-100",
    text: "text-orange-700",
    ring: "ring-orange-200",
  },
};

const DEFAULT_COLOR = {
  bg: "bg-muted",
  text: "text-muted-foreground",
  ring: "ring-border",
};

function getBranchColor(branch: string) {
  return BRANCH_COLORS[branch] ?? DEFAULT_COLOR;
}

function getInitials(name: string) {
  if (!name || name === "Walk-in Customer") return "WI";
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ── Summary data ──────────────────────────────────────────────
const SUMMARY_STATS = [
  {
    label: "Total Customers",
    value: "1,847",
    icon: Users,
    color: "text-primary",
  },
  {
    label: "New This Month",
    value: "43",
    icon: UserPlus,
    color: "text-accent",
  },
  {
    label: "Repeat Customers",
    value: "68%",
    icon: RefreshCw,
    color: "text-emerald-600",
  },
  {
    label: "Avg. Purchase",
    value: "₹1,840",
    icon: TrendingUp,
    color: "text-blue-600",
  },
];

// ── Per-customer bill history ─────────────────────────────────
const CUSTOMER_BILLS: Record<
  string,
  {
    billNo: string;
    date: string;
    amount: number;
    payment: string;
    branch: string;
  }[]
> = {
  crm1: [
    {
      billNo: "BILL-2026-1834",
      date: "Apr 14",
      amount: 2450,
      payment: "Cash",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1812",
      date: "Apr 12",
      amount: 1800,
      payment: "UPI",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1790",
      date: "Apr 10",
      amount: 3200,
      payment: "Card",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1754",
      date: "Apr 07",
      amount: 1450,
      payment: "Cash",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1723",
      date: "Apr 04",
      amount: 1600,
      payment: "UPI",
      branch: "Chennai Central",
    },
  ],
  crm4: [
    {
      billNo: "BILL-2026-1835",
      date: "Apr 14",
      amount: 4200,
      payment: "UPI",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1802",
      date: "Apr 11",
      amount: 3750,
      payment: "Card",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1780",
      date: "Apr 08",
      amount: 5100,
      payment: "Cash",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1748",
      date: "Apr 06",
      amount: 2900,
      payment: "UPI",
      branch: "Chennai Central",
    },
    {
      billNo: "BILL-2026-1700",
      date: "Apr 01",
      amount: 3600,
      payment: "Credit",
      branch: "Chennai Central",
    },
  ],
  crm6: [
    {
      billNo: "BILL-2026-1829",
      date: "Apr 13",
      amount: 2800,
      payment: "UPI",
      branch: "Anna Nagar",
    },
    {
      billNo: "BILL-2026-1810",
      date: "Apr 11",
      amount: 1950,
      payment: "Card",
      branch: "Anna Nagar",
    },
    {
      billNo: "BILL-2026-1795",
      date: "Apr 09",
      amount: 3400,
      payment: "Cash",
      branch: "Anna Nagar",
    },
    {
      billNo: "BILL-2026-1765",
      date: "Apr 07",
      amount: 2200,
      payment: "UPI",
      branch: "Anna Nagar",
    },
    {
      billNo: "BILL-2026-1740",
      date: "Apr 04",
      amount: 1680,
      payment: "Cash",
      branch: "Anna Nagar",
    },
  ],
};

const DEFAULT_BILLS = [
  {
    billNo: "BILL-2026-1820",
    date: "Apr 12",
    amount: 1650,
    payment: "Cash",
    branch: "Chennai Central",
  },
  {
    billNo: "BILL-2026-1798",
    date: "Apr 09",
    amount: 2100,
    payment: "UPI",
    branch: "Chennai Central",
  },
];

const FAVORITE_PRODUCTS: Record<string, string[]> = {
  crm1: ["Ram Darbar 24×36", "Tirupati Balaji 12×18", "Ganesha Canvas 16×20"],
  crm4: ["Ganesha Canvas 16×20", "Ram Darbar 24×36", "Shiva Thandava 18×24"],
  crm6: [
    "Hanuman Poster 18×24",
    "Sai Baba Frame 10×12",
    "Murugan Kavadi 20×28",
  ],
};
const DEFAULT_PRODUCTS = [
  "Tirupati Balaji 12×18",
  "Lakshmi Frame 8×10",
  "Saraswati Print 10×14",
];

type SortKey = "highest_value" | "most_recent" | "most_orders";
type ViewMode = "table" | "cards";

// ── Avatar component ──────────────────────────────────────────
function CustomerAvatar({
  name,
  branch,
  size = "md",
}: { name: string; branch: string; size?: "sm" | "md" | "lg" }) {
  const color = getBranchColor(branch);
  const sizeClass =
    size === "sm"
      ? "w-8 h-8 text-xs"
      : size === "lg"
        ? "w-12 h-12 text-sm"
        : "w-9 h-9 text-xs";
  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold flex-shrink-0 ring-1 ${color.bg} ${color.text} ${color.ring}`}
    >
      {getInitials(name)}
    </div>
  );
}

// ── Top-customer badge ────────────────────────────────────────
function TopCustomerBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-bold text-accent ring-1 ring-accent/30">
      <Star className="w-3 h-3 fill-accent" />
      Top Customer
    </span>
  );
}

// ── Customer Detail Panel ─────────────────────────────────────
function CustomerDetailPanel({
  customer,
  open,
  onClose,
}: {
  customer: Customer | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!customer) return null;

  const isTop = customer.id === "crm4";
  const avgBill =
    customer.totalPurchases > 0
      ? Math.round(customer.totalSpend / customer.totalPurchases)
      : 0;
  const recentBills = CUSTOMER_BILLS[customer.id] ?? DEFAULT_BILLS;
  const favProducts = FAVORITE_PRODUCTS[customer.id] ?? DEFAULT_PRODUCTS;

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-[480px] p-0 overflow-y-auto"
        data-ocid="customers.detail.sheet"
      >
        {/* ── Header band ─────────────────────────────── */}
        <div className="bg-primary px-6 pt-6 pb-8 relative">
          <SheetHeader className="mb-0">
            <SheetTitle className="sr-only">{customer.name}</SheetTitle>
          </SheetHeader>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-primary-foreground/20 ring-2 ring-primary-foreground/40 flex items-center justify-center text-lg font-bold text-primary-foreground flex-shrink-0">
              {getInitials(customer.name)}
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h2 className="text-xl font-bold text-primary-foreground font-display leading-tight">
                  {customer.name}
                </h2>
                {isTop && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/30 px-2 py-0.5 text-[11px] font-bold text-accent ring-1 ring-accent/50">
                    <Star className="w-3 h-3 fill-accent" />
                    Top Customer
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-primary-foreground/70 text-sm">
                {customer.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    {customer.phone}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {customer.city}
                </span>
              </div>
            </div>
          </div>
          {/* Branch tag */}
          <div className="mt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 bg-primary-foreground/15 text-primary-foreground/90 ring-primary-foreground/20">
              <Building2 className="w-3 h-3" />
              {customer.preferredBranch}
            </span>
          </div>
        </div>

        {/* ── Stats ──────────────────────────────────── */}
        <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
          {[
            { label: "Total Bills", value: customer.totalPurchases },
            {
              label: "Total Value",
              value: `₹${customer.totalSpend.toLocaleString("en-IN")}`,
            },
            {
              label: "Avg. Bill",
              value: `₹${avgBill.toLocaleString("en-IN")}`,
            },
          ].map((s) => (
            <div key={s.label} className="p-4 text-center">
              <p className="text-lg font-bold text-foreground font-display">
                {s.value}
              </p>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider mt-0.5">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="px-5 py-5 space-y-6">
          {/* ── Recent Purchases ─────────────────────── */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5" />
              Recent Purchases
            </h3>
            <div className="space-y-2">
              {recentBills.map((bill) => (
                <div
                  key={bill.billNo}
                  className="flex items-center justify-between rounded-lg bg-muted/40 px-3.5 py-2.5 border border-border/60"
                  data-ocid="customers.detail.bill.item"
                >
                  <div>
                    <p className="text-xs font-semibold text-foreground font-mono">
                      {bill.billNo}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {bill.date} · {bill.payment} · {bill.branch}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-accent">
                    ₹{bill.amount.toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* ── Favourite Products ───────────────────── */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5" />
              Favourite Products
            </h3>
            <div className="space-y-1.5">
              {favProducts.map((product) => (
                <div key={product} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-accent/15 text-accent text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                    {favProducts.indexOf(product) + 1}
                  </span>
                  <span className="text-sm text-foreground">{product}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* ── CTA ──────────────────────────────────── */}
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            data-ocid="customers.detail.create_bill_button"
          >
            <Receipt className="w-4 h-4 mr-2" />
            Create Bill for Customer
            <ArrowRight className="w-4 h-4 ml-auto" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ── Main Page ─────────────────────────────────────────────────
export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("highest_value");
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [panelOpen, setPanelOpen] = useState(false);

  const topCustomerId = useMemo(() => {
    return [...CRM_CUSTOMERS].sort((a, b) => b.totalSpend - a.totalSpend)[0]
      ?.id;
  }, []);

  const filtered = useMemo(() => {
    let list = CRM_CUSTOMERS.filter((c) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.city.toLowerCase().includes(q);
      const matchBranch =
        branchFilter === "all" || c.preferredBranch === branchFilter;
      return matchSearch && matchBranch;
    });

    list = [...list].sort((a, b) => {
      if (sortKey === "highest_value") return b.totalSpend - a.totalSpend;
      if (sortKey === "most_orders") return b.totalPurchases - a.totalPurchases;
      // most_recent
      return new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime();
    });

    return list;
  }, [search, branchFilter, sortKey]);

  function openDetail(c: Customer) {
    setSelectedCustomer(c);
    setPanelOpen(true);
  }

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  }

  return (
    <div data-ocid="customers.page" className="space-y-6">
      {/* ── Page Header ────────────────────────────── */}
      <PageHeader
        title="Customers"
        subtitle="Customer Relationship Management"
        action={
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-subtle"
            data-ocid="customers.add_customer_button"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Add Customer
          </Button>
        }
      />

      {/* ── Summary Strip ──────────────────────────── */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="customers.summary_strip"
      >
        {SUMMARY_STATS.map((stat, i) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl border border-border shadow-subtle p-4 flex items-center gap-3"
            data-ocid={`customers.stat.item.${i + 1}`}
          >
            <div className="w-10 h-10 rounded-lg bg-muted/60 flex items-center justify-center flex-shrink-0">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="min-w-0">
              <p className="text-xl font-bold text-foreground font-display tracking-tight leading-none">
                {stat.value}
              </p>
              <p className="text-[11px] text-muted-foreground mt-1 uppercase tracking-wider font-semibold">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Search & Filter Bar ─────────────────────── */}
      <div
        className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
        data-ocid="customers.filters"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search by name, phone, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card"
            data-ocid="customers.search_input"
          />
        </div>
        <Select value={branchFilter} onValueChange={setBranchFilter}>
          <SelectTrigger
            className="w-full sm:w-44 bg-card"
            data-ocid="customers.branch_filter.select"
          >
            <Building2 className="w-3.5 h-3.5 mr-1.5 text-muted-foreground" />
            <SelectValue placeholder="All Branches" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Branches</SelectItem>
            {branches.map((b) => (
              <SelectItem key={b.id} value={b.name}>
                {b.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sortKey} onValueChange={(v) => setSortKey(v as SortKey)}>
          <SelectTrigger
            className="w-full sm:w-44 bg-card"
            data-ocid="customers.sort.select"
          >
            <TrendingUp className="w-3.5 h-3.5 mr-1.5 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="highest_value">Highest Value</SelectItem>
            <SelectItem value="most_recent">Most Recent</SelectItem>
            <SelectItem value="most_orders">Most Orders</SelectItem>
          </SelectContent>
        </Select>
        {/* View toggle */}
        <div className="flex items-center bg-card border border-border rounded-lg p-1 gap-0.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("table")}
            onKeyDown={(e) => e.key === "Enter" && setViewMode("table")}
            className={`p-1.5 rounded-md transition-colors ${viewMode === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            aria-label="Table view"
            data-ocid="customers.view_table.toggle"
          >
            <LayoutList className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            onKeyDown={(e) => e.key === "Enter" && setViewMode("cards")}
            className={`p-1.5 rounded-md transition-colors ${viewMode === "cards" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            aria-label="Card view"
            data-ocid="customers.view_cards.toggle"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Table View ─────────────────────────────── */}
      {viewMode === "table" && (
        <div
          className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden"
          data-ocid="customers.table"
        >
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="w-[220px] font-semibold text-foreground text-xs uppercase tracking-wider">
                  Customer
                </TableHead>
                <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                  Phone
                </TableHead>
                <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                  City
                </TableHead>
                <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                  Branch
                </TableHead>
                <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider text-right">
                  Purchases
                </TableHead>
                <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider text-right">
                  Total Value
                </TableHead>
                <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                  Last Visit
                </TableHead>
                <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider w-16">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center py-12 text-muted-foreground text-sm"
                    data-ocid="customers.empty_state"
                  >
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    No customers match your filters.
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((c, idx) => {
                const isTop = c.id === topCustomerId;
                const isWalkin = c.name === "Walk-in Customer";
                const branchColor = getBranchColor(c.preferredBranch);
                return (
                  <TableRow
                    key={c.id}
                    className="hover:bg-muted/20 transition-colors cursor-pointer group"
                    onClick={() => openDetail(c)}
                    data-ocid={`customers.table.item.${idx + 1}`}
                  >
                    {/* Customer */}
                    <TableCell>
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CustomerAvatar
                          name={c.name}
                          branch={c.preferredBranch}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-sm font-semibold text-foreground truncate">
                              {c.name}
                            </span>
                            {isTop && <TopCustomerBadge />}
                          </div>
                          {c.email && (
                            <p className="text-[11px] text-muted-foreground truncate">
                              {c.email}
                            </p>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    {/* Phone */}
                    <TableCell>
                      {c.phone ? (
                        <span className="flex items-center gap-1.5 text-sm text-foreground font-mono">
                          <Phone className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                          {c.phone}
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-sm">—</span>
                      )}
                    </TableCell>

                    {/* City */}
                    <TableCell>
                      <span className="flex items-center gap-1 text-sm text-foreground">
                        <MapPin className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                        {c.city}
                      </span>
                    </TableCell>

                    {/* Branch */}
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${branchColor.bg} ${branchColor.text} ${branchColor.ring}`}
                      >
                        {c.preferredBranch}
                      </span>
                    </TableCell>

                    {/* Purchases */}
                    <TableCell className="text-right">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                        <ShoppingBag className="w-3 h-3 text-muted-foreground" />
                        {c.totalPurchases}
                        {c.totalPurchases === 1 ? " purchase" : " purchases"}
                      </span>
                    </TableCell>

                    {/* Total Value */}
                    <TableCell className="text-right">
                      <span className="text-sm font-bold text-accent">
                        ₹{c.totalSpend.toLocaleString("en-IN")}
                      </span>
                    </TableCell>

                    {/* Last Visit */}
                    <TableCell>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3 flex-shrink-0" />
                        {formatDate(c.lastVisit)}
                      </span>
                    </TableCell>

                    {/* Action */}
                    <TableCell>
                      {!isWalkin ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-primary hover:bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            openDetail(c);
                          }}
                          data-ocid={`customers.view_button.${idx + 1}`}
                        >
                          <Eye className="w-3.5 h-3.5 mr-1" />
                          View
                        </Button>
                      ) : (
                        <span className="text-muted-foreground text-sm">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* ── Card View ──────────────────────────────── */}
      {viewMode === "cards" && (
        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="customers.cards_grid"
        >
          {filtered.length === 0 && (
            <div
              className="col-span-3 text-center py-14 text-muted-foreground"
              data-ocid="customers.empty_state"
            >
              <Users className="w-10 h-10 mx-auto mb-2 opacity-25" />
              <p className="text-sm">No customers match your filters.</p>
            </div>
          )}
          {filtered.map((c, idx) => {
            const isTop = c.id === topCustomerId;
            const isWalkin = c.name === "Walk-in Customer";
            const branchColor = getBranchColor(c.preferredBranch);
            return (
              <div
                key={c.id}
                className="bg-card rounded-xl border border-border shadow-subtle p-4 hover:shadow-elevated transition-smooth cursor-pointer group"
                onClick={() => !isWalkin && openDetail(c)}
                onKeyDown={(e) =>
                  e.key === "Enter" && !isWalkin && openDetail(c)
                }
                data-ocid={`customers.card.item.${idx + 1}`}
              >
                {/* Top row */}
                <div className="flex items-start gap-3 mb-3">
                  <CustomerAvatar name={c.name} branch={c.preferredBranch} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-1">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-foreground truncate leading-tight">
                          {c.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3 flex-shrink-0" />
                          {c.city}
                        </p>
                      </div>
                      {isTop && <TopCustomerBadge />}
                    </div>
                  </div>
                </div>

                {/* Branch tag */}
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 mb-3 ${branchColor.bg} ${branchColor.text} ${branchColor.ring}`}
                >
                  <Building2 className="w-3 h-3" />
                  {c.preferredBranch}
                </span>

                {/* KPI grid */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-muted/40 rounded-lg p-2.5">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">
                      Purchases
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      {c.totalPurchases}
                    </p>
                  </div>
                  <div className="bg-muted/40 rounded-lg p-2.5">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">
                      Total Value
                    </p>
                    <p className="text-sm font-bold text-accent">
                      ₹{c.totalSpend.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2.5 border-t border-border/60">
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    {c.phone ? (
                      <>
                        <Phone className="w-3 h-3 flex-shrink-0" />
                        {c.phone}
                      </>
                    ) : (
                      <span className="italic">Walk-in</span>
                    )}
                  </div>
                  {!isWalkin && (
                    <button
                      type="button"
                      className="text-[11px] font-semibold text-primary flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      data-ocid={`customers.card_view_button.${idx + 1}`}
                    >
                      View <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Customer Detail Panel ───────────────────── */}
      <CustomerDetailPanel
        customer={selectedCustomer}
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
      />
    </div>
  );
}
