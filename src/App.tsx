import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AuthProvider } from "@/lib/auth.tsx";
import ProtectedRoute from "@/components/ProtectedRoute";
import CustomerProtectedRoute from "@/components/CustomerProtectedRoute";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Prescriptions from "./pages/Prescriptions";
import Patients from "./pages/Patients";
import PointOfSale from "./pages/PointOfSale";
import NotFound from "./pages/NotFound";
import LoginForm from "./pages/Login";
import SignupForm from "./pages/Signup";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminSettings from "./pages/AdminSettings";
import NewPrescriptionForm from "./pages/NewPrescription";
import NewPatientForm from "./pages/NewPatient";
import RequestPrescriptionForm from "./pages/RequestPrescription";
import { CustomerLayout } from "./components/CustomerLayout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AuthProvider>
          <SidebarProvider>
            <Routes>
              <Route path="/login" element={<LoginForm />} />
              <Route path="/signup" element={<SignupForm />} />

              <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/prescriptions" element={<Prescriptions />} />
                  <Route path="/patients" element={<Patients />} />
                  <Route path="/pos" element={<PointOfSale />} />
                  <Route path="/new-prescription" element={<NewPrescriptionForm />} />
                  <Route path="/new-patient" element={<NewPatientForm />} />
                </Route>
              </Route>

              <Route element={<CustomerProtectedRoute />}>
                <Route element={<CustomerLayout />}>
                  <Route path="/customer-dashboard" element={<CustomerDashboard />} />
                  <Route path="/request-prescription" element={<RequestPrescriptionForm />} />
                </Route>
              </Route>

              <Route element={<AdminProtectedRoute />}>
                 <Route element={<Layout />}>
                    <Route path="/admin-dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/users" element={<AdminUsers />} />
                    <Route path="/admin/settings" element={<AdminSettings />} />
                  </Route>
              </Route>
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </SidebarProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
