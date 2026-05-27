import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Dashboard Layout with nested routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="discounts" element={<div className="p-6"><h1 className="text-2xl font-semibold">Discounts</h1></div>} />
          <Route path="analytics" element={<div className="p-6"><h1 className="text-2xl font-semibold">Analytics</h1></div>} />
          <Route path="settings" element={<div className="p-6"><h1 className="text-2xl font-semibold">Settings</h1></div>} />
          <Route path="support" element={<div className="p-6"><h1 className="text-2xl font-semibold">Support</h1></div>} />
        </Route>
        
        {/* Logout route */}
        <Route path="/logout" element={<div className="p-6"><h1 className="text-2xl font-semibold">Logged Out</h1></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;