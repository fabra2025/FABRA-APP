import React, { createContext, useContext, useState } from "react";
import { useEffect } from "react";

const SavedContext = createContext();

export const SavedProvider = ({ children }) => {
  const [savedVehicles, setSavedVehicles] = useState(() => {
  const stored = localStorage.getItem("savedVehicles");
  return stored ? JSON.parse(stored) : [];
});

 useEffect(() => {
  localStorage.setItem("savedVehicles", JSON.stringify(savedVehicles));
}, [savedVehicles]);

  // ✅ Add vehicle to list
  const addVehicle = (vehicle) => {
    setSavedVehicles((prev) => {
      // avoid duplicates
      if (prev.some((v) => v.id === vehicle.id)) return prev;
      return [...prev, vehicle];
    });
  };

  // ❌ optional remove function (not required now)
  const removeVehicle = (id) => {
    setSavedVehicles((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <SavedContext.Provider
      value={{
        savedVehicles,
        addVehicle,      // ✅ you forgot this
        removeVehicle,   // optional
      }}
    >
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => useContext(SavedContext);