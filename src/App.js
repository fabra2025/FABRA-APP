// src/App.js
import React, { useState , useEffect} from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { SavedProvider } from "./Context/SavedContext"; // ✅ context import
import { AuthProvider } from "./Context/AuthContext";

// Components
import HomeScreen from "./components/HomeScreen";
import Dashboard from "./components/Dashboard";
import BrowseVehicle from "./components/BrowseVehicle";
import VehicleDetails from "./components/VehicleDetails";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Logout from "./pages/LogOut";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import ChoosePlan from "./pages/ChoosePlan";
import BusinessDashboard from "./pages/BusinessDashboard";
import LocalDashboard from "./pages/LocalDashboard";
import UserDashboard from "./pages/UserDashboard";
import SavedVehicles from "./pages/SavedVehicles";
import SwitchPlan from "./pages/SwitchPlan"
import BusinessRentVehicle from "./pages/BusinessRentVehicle";
import MyPostedVehicleB from "./pages/MyPostedVehicleB";
import BusinessSellVehicle from "./pages/BusinessSellVehicle";
import BusinessSavedVehicles from "./pages/BusinessSavedVehicles";
import LocalRentVehicle from "./pages/LocalRentVehicle";
import MyPostedVehicleL from "./pages/MyPostedVehicleL";
import LocalSavedVehicles from "./pages/LocalSavedVehicles";
import LocalSellVehicle from "./pages/LocalSellVehicle";
import LocalSwitchPlan from "./pages/LocalSwitchPlan";


import "./App.css";

function App() {
  const [postedVehicles, setPostedVehicles] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("postedVehicles")) || [];
  } catch {
    return [];
  }
});

  const [vehicles, setVehicles] = useState([
    {

      id: 1,
      name: "Toyota Corolla",
      model: "2018",
      date: "2025-09-15",
      location: "Colombo",
      type: "For Rent",
      transmission: "Automatic",
      fuel: "Petrol",
      seating: 5,
      luggage: 2,
      condition: "Excellent",
      images: [
        "https://via.placeholder.com/300x200?text=Toyota+1",
        "https://via.placeholder.com/300x200?text=Toyota+2",
      ],
      rentalPrice: "LKR 8,000 / day",
      salePrice: null,
      contact: ["+94 771234567", "+94 761234567"],
      owner: "admin",
    },
    {
      id: 2,
      name: "Nissan X-Trail",
      model: "2020",
      date: "2025-09-12",
      location: "Kandy",
      type: "For Sale",
      transmission: "Manual",
      fuel: "Diesel",
      seating: 7,
      luggage: 4,
      condition: "Good",
      images: [
        "https://via.placeholder.com/300x200?text=Nissan+1",
        "https://via.placeholder.com/300x200?text=Nissan+2",
      ],
      rentalPrice: null,
      salePrice: "LKR 5,200,000",
      contact: ["+94 771112233", "+94 772223344"],
      owner: "user1",
    },
  ]);
 const allVehicles = [...vehicles, ...postedVehicles];
 const [users, setUsers] = useState([]);
const [currentUser, setCurrentUser] = useState(null);
const persistedUser = currentUser || JSON.parse(localStorage.getItem("currentUser"));

// ✅ Load saved user when app first runs
useEffect(() => {
  const savedUser = JSON.parse(localStorage.getItem("currentUser"));
  if (savedUser) {
    setCurrentUser(savedUser);
  }
}, []);

// ✅ Save logged-in user whenever it changes
useEffect(() => {
  if (currentUser) {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  } else {
    localStorage.removeItem("currentUser");
  }
}, [currentUser]);

useEffect(() => {
  localStorage.setItem("postedVehicles", JSON.stringify(postedVehicles));
}, [postedVehicles]);
return (
  <AuthProvider>
    <SavedProvider>
      <Router>
        <Routes>
          
          <Route 
            path="/"
            element={
              <HomeScreen
                vehicles={vehicles}
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
              />
            }
          />
          <Route
            path="/login"
            element={<Login users={users} setCurrentUser={setCurrentUser} />}
          />
          <Route
            path="/browse"
            element={
              <BrowseVehicle
                vehicles={allVehicles}
                currentUser={currentUser}
              />
            }
          />
          <Route
            path="/signup"
            element={
              <SignUp users={users} setUsers={setUsers} setCurrentUser={setCurrentUser} />
            }
          />
          <Route
            path="/choose-plan"
            element={
              <ProtectedRoute>
                <ChoosePlan />
              </ProtectedRoute>
            }
          />
          <Route
            path="/userdashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/local-dashboard"
            element={
              <ProtectedRoute>
                <LocalDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/business-dashboard"
            element={
              <ProtectedRoute>
                <BusinessDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vehicle-details/:id"
            element={
              <ProtectedRoute>
                <VehicleDetails vehicles={allVehicles}/>
              </ProtectedRoute>
            }
          />
          <Route
            path="/savedvehicles"
            element={
              <ProtectedRoute>
                <SavedVehicles />
              </ProtectedRoute>
            }
          />
          <Route
            path="/switch-plan"
            element={
              <ProtectedRoute>
                <SwitchPlan />
              </ProtectedRoute>
            }
          />
          <Route path="/logout" element={<Logout />} />    

          <Route
            path="/business-rent-vehicle"
            element={
              <ProtectedRoute>
                <BusinessRentVehicle
                  postedVehicles={postedVehicles}
                  setPostedVehicles={setPostedVehicles}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-posted-business"
            element={
              <ProtectedRoute>
                <MyPostedVehicleB
                  postedVehicles={postedVehicles}
                  setPostedVehicles={setPostedVehicles}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/business-sell-vehicle"
            element={
              <ProtectedRoute>
                <BusinessSellVehicle
                  postedVehicles={postedVehicles}
                  setPostedVehicles={setPostedVehicles}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/business-saved-vehicles"
            element={
              <ProtectedRoute>
                <BusinessSavedVehicles />
              </ProtectedRoute>
            }
          />
          <Route
            path="/local-rent-vehicle"
            element={
              <ProtectedRoute>
                <LocalRentVehicle
                  postedVehicles={postedVehicles}
                  setPostedVehicles={setPostedVehicles}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-posted-local"
            element={
              <ProtectedRoute>
                <MyPostedVehicleL
                  postedVehicles={postedVehicles}
                  setPostedVehicles={setPostedVehicles}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/local-saved-vehicles"
            element={
              <ProtectedRoute>
                <LocalSavedVehicles />
              </ProtectedRoute>
            }
          />
          <Route
            path="/local-sell-vehicle"
            element={
              <ProtectedRoute>
                <LocalSellVehicle
                  postedVehicles={postedVehicles}
                  setPostedVehicles={setPostedVehicles}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/local-switch-plan"
            element={
              <ProtectedRoute>
                <LocalSwitchPlan />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </SavedProvider>
  </AuthProvider>
);
}

export default App;