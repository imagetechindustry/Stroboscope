import { Suspense } from "react";
import BlogList from "../../../views/BlogList";

export const metadata = {
  title: "Blog & Technical Articles",
  description: "Technical articles, guides, and insights on industrial stroboscopes and print inspection.",
};

export default function BlogListPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <BlogList />
    </Suspense>
  );
}
