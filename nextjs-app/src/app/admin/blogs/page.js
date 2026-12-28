import AdminProtectedRoute from "../../../components/admin/AdminProtectedRoute";
import AdminBlogs from "../../../views/admin/AdminBlogs";

export const metadata = {
  title: "Admin Blogs",
  robots: { index: false, follow: false },
};

export default function AdminBlogsPage() {
  return (
    <AdminProtectedRoute>
      <AdminBlogs />
    </AdminProtectedRoute>
  );
}
