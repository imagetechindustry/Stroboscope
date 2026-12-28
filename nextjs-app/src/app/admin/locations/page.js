import AdminProtectedRoute from "../../../components/admin/AdminProtectedRoute";
import AdminLocations from "../../../views/admin/AdminLocations";

export const metadata = {
  title: "Admin Locations",
  robots: { index: false, follow: false },
};

export default function AdminLocationsPage() {
  return (
    <AdminProtectedRoute>
      <AdminLocations />
    </AdminProtectedRoute>
  );
}
