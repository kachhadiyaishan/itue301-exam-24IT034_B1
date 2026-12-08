import { lazy, Suspense } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./AuthContext.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import BookParcelPage from "./pages/BookParcelPage.jsx";
const MyParcelsPage = lazy(() => import("./pages/MyParcelsPage.jsx"));
const AgentPanel = lazy(() => import("./pages/AgentPanel.jsx"));
function Home() {
  const { user } = useAuth();
  return <main className="hero"><div className="hero-copy"><p className="eyebrow">SMART COURIER. SIMPLE DELIVERY.</p><h1>Every parcel has a journey.<br /><span>Track yours with ease.</span></h1><p>Book a pickup, follow every update, and deliver with confidence.</p><div className="hero-actions"><Link className="button-link" to={user ? "/book" : "/register"}>{user ? "Book a parcel" : "Get started"}</Link><Link className="text-link" to={user ? "/parcels" : "/login"}>{user ? "Track shipments" : "Login"}</Link></div></div><div className="hero-art"><div className="orbit">SP</div><div className="floating-card"><span>✓</span><div><b>Shipment ready</b><small>Fast, safe and reliable</small></div></div></div></main>;
}
export default function App() {
  return <><NavBar /><Suspense fallback={<div className="loading">Loading page…</div>}><Routes>
    <Route path="/" element={<Home />} /><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} />
    <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
    <Route path="/parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
    <Route path="/agent" element={<ProtectedRoute role="agent"><AgentPanel /></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></Suspense><footer>© {new Date().getFullYear()} SwiftParcel · Delivering peace of mind.</footer></>;
}