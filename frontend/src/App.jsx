import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import HowItWorks from "./pages/HowItWorks";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard";
import AdminTenants from "./pages/AdminTenants";
import TenantDashboard from "./pages/TenantDashboard";
import AdminRooms from "./pages/AdminRooms";
import AdminBills from "./pages/AdminBills";
import AdminNotices from "./pages/AdminNotices";
import AdminMessages from "./pages/AdminMessages";
import TenantBills from "./pages/TenantBills";
import TenantNotices from "./pages/TenantNotices";
import TenantProfile from "./pages/TenantProfile";
import TenantMessages from "./pages/TenantMessages";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/login" element={<Login />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/register" element={<Register />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-tenants" element={<AdminTenants />} />
        <Route path="/admin-rooms" element={<AdminRooms />} />
        <Route path="/admin-bills" element={<AdminBills />} />
        <Route path="/admin-notices" element={<AdminNotices />} />
        <Route path="/tenant-dashboard" element={<TenantDashboard />} />
        <Route path="/tenant-bills" element={<TenantBills />} />
        <Route path="/tenant-notices" element={<TenantNotices />} />
        <Route path="/tenant-profile" element={<TenantProfile />} />
        <Route path="/tenant-messages" element={<TenantMessages />} />
        <Route path="/admin-messages" element={<AdminMessages />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;