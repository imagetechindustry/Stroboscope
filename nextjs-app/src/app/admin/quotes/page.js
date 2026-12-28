import AdminProtectedRoute from "../../../components/admin/AdminProtectedRoute";
import { AdminQuotes } from "../../../views/admin/AdminSubmissions";

export const metadata = {
  title: "Admin Quotes",
  robots: { index: false, follow: false },
};

export default function AdminQuotesPage() {
  return (
    <AdminProtectedRoute>
      <AdminQuotes />
    </AdminProtectedRoute>
  );
}
