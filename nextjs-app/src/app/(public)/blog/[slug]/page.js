import BlogPost from "../../../../views/BlogPost";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const readable = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: readable,
    description: `Read ${readable} on ImageTech Industries technical blog.`,
  };
}

export default function BlogPostPage() {
  return <BlogPost />;
}
