import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";
import { routes } from "./routeConfig";
import ProtectedRoute from "./ProtectedRoute";
import AuthLayout from "@/shared/components/layout/AuthLayout";
import MainLayout from "@/shared/components/layout/MainLayout";
import PublicRoute from "./PublicRoute";

import { homePathForRole } from "@/shared/components/layout/Sidebar/menuItems";
import StaffDashboard from "@/features/pay-fixation/pages/StaffDashboard";
import DepartmentDashboard from "@/features/pay-fixation/pages/DepartmentDashboard";
import NewApplication from "@/features/pay-fixation/pages/NewApplication";
import {
  StaffApplicationList,
  ArrearCalculation,
} from "@/features/pay-fixation/pages/StaffApplication";
import ApplicationDetail from "@/features/pay-fixation/pages/ApplicationDetail";
import PendingInbox from "@/features/pay-fixation/pages/PendingInbox";
import CheckerAssign from "@/features/pay-fixation/pages/CheckerAssign";
import ReviewApplication from "@/features/pay-fixation/pages/ReviewApplication";
import {
  Processed,
  FixationOrders,
  DocumentRequirements,
} from "@/features/pay-fixation/pages/SimpleLists";

const RoleHome = () => <Navigate to={homePathForRole()} replace />;

const Login = lazy(() => import("@/features/auth/pages/Login"));
const Dashboard = lazy(() => import("@/features/dashboard/pages/Dashboard"));

const AppRoutes = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthRedirect = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      navigate(customEvent.detail);
    };
    window.addEventListener("auth-redirect", handleAuthRedirect);
    return () =>
      window.removeEventListener("auth-redirect", handleAuthRedirect);
  }, [navigate]);

  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen bg-gray-100">
          <div className="animate-pulse flex flex-col items-center">
            <div className="rounded-full bg-gray-300 h-16 w-16 mb-4" />
            <div className="h-4 bg-gray-300 rounded w-48 mb-4" />
            <div className="h-4 bg-gray-300 rounded w-64 mb-4" />
            <div className="h-4 bg-gray-300 rounded w-40" />
          </div>
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Navigate to={routes.login.path} replace />} />

        <Route element={<PublicRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={routes.login.path} element={<Login />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path={routes.dashboard.path} element={<RoleHome />} />
            <Route path="/old-dashboard" element={<Dashboard />} />

            {/* Pay Fixation */}
            <Route
              path="/pay-fixation/dashboard"
              element={<StaffDashboard />}
            />
            <Route
              path="/pay-fixation/department-dashboard"
              element={<DepartmentDashboard />}
            />
            {/* My Applications page removed: old links land on the dashboard. */}
            <Route
              path="/pay-fixation/my-applications"
              element={<Navigate to="/pay-fixation/dashboard" replace />}
            />
            <Route
              path="/pay-fixation/new-application"
              element={<NewApplication />}
            />
            <Route
              path="/pay-fixation/staff-application/application"
              element={<StaffApplicationList />}
            />
            <Route
              path="/pay-fixation/staff-application/arrear"
              element={<ArrearCalculation />}
            />
            <Route
              path="/pay-fixation/application/:no"
              element={<ApplicationDetail />}
            />
            <Route path="/pay-fixation/orders" element={<FixationOrders />} />
            <Route path="/pay-fixation/inbox" element={<PendingInbox />} />
            <Route
              path="/pay-fixation/checker-assign"
              element={<CheckerAssign />}
            />
            <Route
              path="/pay-fixation/review/:no"
              element={<ReviewApplication />}
            />
            <Route path="/pay-fixation/processed" element={<Processed />} />
            <Route
              path="/pay-fixation/documents"
              element={<DocumentRequirements />}
            />

            <Route
              path="/my-employability-profile"
              element={
                <Navigate to={routes.employeeRegistration.path} replace />
              }
            />

            <Route
              path="/student-employability"
              element={
                <Navigate to={routes.studentEmployability.path} replace />
              }
            />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
