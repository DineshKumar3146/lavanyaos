import { type ReactNode, createContext, useContext, useState } from "react";
import { branches, bills as seedBills } from "../data/sampleData";
import type { Bill, Branch, Role } from "../types";

interface AppContextValue {
  currentRole: Role;
  selectedBranch: Branch | null;
  setRole: (role: Role) => void;
  setBranch: (branch: Branch | null) => void;
  bills: Bill[];
  addBill: (bill: Bill) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<Role>("super_admin");
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(
    branches[0],
  );
  const [bills, setBills] = useState<Bill[]>(seedBills);

  const setRole = (role: Role) => {
    setCurrentRole(role);
    if (role === "super_admin") {
      setSelectedBranch(null);
    } else {
      setSelectedBranch(branches[0]);
    }
  };

  const setBranch = (branch: Branch | null) => {
    setSelectedBranch(branch);
  };

  const addBill = (bill: Bill) => {
    setBills((prev) => [bill, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        selectedBranch,
        setRole,
        setBranch,
        bills,
        addBill,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
