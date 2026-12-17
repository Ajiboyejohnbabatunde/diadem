import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ProtectedRoute from "./Components/ProtectedRoute";
import LandingPage from "./Pages/LandingPage";
import ServicesPage from "./Pages/ServicesPage";
import ContactsPage from "./Pages/ContactsPage";
import SignUpPage from "./Pages/SignUpPage";
import SignInPage from "./Pages/SignInPage";
import VendorDashboard from "./Pages/VendorDashboard";
import VendorKycForm from "./Pages/VendorKycForm";
import VendorPropertiesForm from "./Pages/VendorPropertiesForm";
import ListingsPage from "./Pages/ListingsPage";
import PropertyDetails from "./Pages/PropertyDetails";
import ChatRoomPage from "./Pages/ChatRoomPage";
import EscrowCheckout from "./Pages/EscrowCheckout";
import AdminDashboard from "./Pages/AdminDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/listings" element={<ListingsPage />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/vendor/dashboard" element={<ProtectedRoute><VendorDashboard /></ProtectedRoute>} />
            <Route path="/vendor/kyc" element={<ProtectedRoute><VendorKycForm /></ProtectedRoute>} />
            <Route path="/vendor/properties" element={<ProtectedRoute><VendorPropertiesForm /></ProtectedRoute>} />
            <Route path="/messages" element={<ProtectedRoute><ChatRoomPage /></ProtectedRoute>} />
            <Route path="/escrow/:id" element={<ProtectedRoute><EscrowCheckout /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
