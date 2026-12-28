import AdminProtectedRoute from "../../../components/admin/AdminProtectedRoute";
import AdminDashboard from "../../../views/admin/AdminDashboard";

export const metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return (
    <AdminProtectedRoute>
      <AdminDashboard />
    </AdminProtectedRoute>
  );
}
