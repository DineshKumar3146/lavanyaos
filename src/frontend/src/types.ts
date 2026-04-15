export type Role = "super_admin" | "branch_manager" | "staff" | "accounting";

export type PaymentMode = "Cash" | "UPI" | "Card" | "Credit";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Branch {
  id: string;
  code: string;
  name: string;
  location: string;
  manager: string;
  phone: string;
  revenue: number;
  orders: number;
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  hsn: string;
  gstRate: number; // 0, 5, 12, 18
  unit: string;
  imageUrl?: string;
}

export interface BillItem {
  productId: string;
  productName: string;
  qty: number;
  rate: number;
  gstRate: number;
  gstAmount: number;
  total: number;
}

export interface Bill {
  id: string;
  billNumber: string;
  branchId: string;
  branchName: string;
  customerId?: string;
  customerName: string;
  customerPhone: string;
  items: BillItem[];
  subtotal: number;
  totalGST: number;
  grandTotal: number;
  paymentMode: PaymentMode;
  isGSTBill: boolean;
  date: string;
  createdBy: string;
}

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  branchId: string;
  branchName: string;
  currentStock: number;
  threshold: number;
  status: StockStatus;
  lastUpdated: string;
}

export interface Expense {
  id: string;
  branchId: string;
  branchName: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  approvedBy: string;
}

export interface Salary {
  id: string;
  branchId: string;
  branchName: string;
  employeeName: string;
  designation: string;
  amount: number;
  month: string; // "2026-03"
  status: "paid" | "pending";
  paidOn?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  totalPurchases: number;
  totalSpend: number;
  lastVisit: string;
  preferredBranch: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: Role[];
}

export type OnlineOrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type OnlinePaymentMode = "UPI" | "Card" | "NetBanking" | "COD";

export type OnlinePaymentStatus = "paid" | "pending" | "cod";

export interface OnlineOrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface OnlineOrder {
  id: string;
  orderNumber: string;
  branchId: string;
  branchName: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: OnlineOrderItem[];
  subtotal: number;
  gst: number;
  grandTotal: number;
  status: OnlineOrderStatus;
  paymentMode: OnlinePaymentMode;
  paymentStatus: OnlinePaymentStatus;
  orderDate: string;
  deliveryAddress: string;
  trackingId?: string;
}
