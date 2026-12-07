import { createContext, useContext, useState } from "react";

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [currency, setCurrency] = useState("PKR");
  const [searchQuery, setSearchQuery] = useState("");

  const formatMoney = (usdAmount) => {
    if (currency === "PKR") {
      return `PKR ${Math.round(usdAmount * 280).toLocaleString()}`;
    }
    return `$${Number(usdAmount).toLocaleString()}`;
  };

  return (
    <DashboardContext.Provider
      value={{
        currency,
        setCurrency,
        formatMoney,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  return useContext(DashboardContext);
}