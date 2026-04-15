import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { AppProvider } from "./context/AppContext";

// Lazy page imports
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const BranchesPage = lazy(() => import("./pages/BranchesPage"));
const BranchDetailPage = lazy(() => import("./pages/BranchDetailPage"));
const CreateBillPage = lazy(() => import("./pages/CreateBillPage"));
const BillsPage = lazy(() => import("./pages/BillsPage"));
const InventoryPage = lazy(() => import("./pages/InventoryPage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));
const ExpensesPage = lazy(() => import("./pages/ExpensesPage"));
const CustomersPage = lazy(() => import("./pages/CustomersPage"));
const OrdersPage = lazy(() => import("./pages/OrdersPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-48" />
      <div className="grid grid-cols-4 gap-4 mt-6">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

function LayoutWrapper() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

// Root route
const rootRoute = createRootRoute();

// Auth routes (no layout)
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

// Layout route
const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: LayoutWrapper,
});

// Index redirect
const indexRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
  component: () => null,
});

const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});
const branchesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/branches",
  component: BranchesPage,
});
const branchDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/branches/$branchId",
  component: BranchDetailPage,
});
const createBillRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/create-bill",
  component: CreateBillPage,
});
const billsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/bills",
  component: BillsPage,
});
const inventoryRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/inventory",
  component: InventoryPage,
});
const reportsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/reports",
  component: ReportsPage,
});
const expensesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/expenses",
  component: ExpensesPage,
});
const customersRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/customers",
  component: CustomersPage,
});
const ordersRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/orders",
  component: OrdersPage,
});
const settingsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/settings",
  component: SettingsPage,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  layoutRoute.addChildren([
    indexRoute,
    dashboardRoute,
    branchesRoute,
    branchDetailRoute,
    createBillRoute,
    billsRoute,
    inventoryRoute,
    reportsRoute,
    expensesRoute,
    customersRoute,
    ordersRoute,
    settingsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}
