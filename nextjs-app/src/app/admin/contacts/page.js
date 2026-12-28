import AdminProtectedRoute from "../../../components/admin/AdminProtectedRoute";
import { AdminContacts } from "../../../views/admin/AdminSubmissions";

export const metadata = {
  title: "Admin Contacts",
  robots: { index: false, follow: false },
};

export default function AdminContactsPage() {
  return (
    <AdminProtectedRoute>
      <AdminContacts />
    </AdminProtectedRoute>
  );
}
