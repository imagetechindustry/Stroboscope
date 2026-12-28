import ProductDetail from "../../../../views/ProductDetail";

const IMAGETECH_API_URL =
  process.env.NEXT_PUBLIC_IMAGETECH_API_URL || "https://api.imagetechindustries.com/api";

async function getAllProducts() {
  try {
    const res = await fetch(
      `${IMAGETECH_API_URL}/products?category=stroboscopes`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json) ? json : json.data || [];
  } catch {
    return [];
  }
}

async function getProduct(slug) {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug) || null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  const readable =
    product?.name ||
    product?.title ||
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const rawDesc =
    product?.shortDescription ||
    product?.shortDesc ||
    `Buy ${readable} from ImageTech Industries, Delhi, India. Get specs and a quick quote.`;
  const description = rawDesc.length > 155 ? rawDesc.slice(0, 152) + "..." : rawDesc;
  const image = product?.images?.[0] || "https://www.stroboscopelight.com/logo.png";
  const url = `https://www.stroboscopelight.com/products/${slug}`;

  return {
    title: {
      absolute: `${readable} | Delhi, India | ImageTech`,
    },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${readable} | Delhi, India | ImageTech`,
      description,
      url,
      type: "website",
      images: [image],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const all = await getAllProducts();
  const initialProduct = all.find((p) => p.slug === slug) || null;
  const initialProducts = all
    .filter((p) => p.category?.slug === "stroboscopes" && p.slug !== slug)
    .map(({ _id, id, title, name, slug: pSlug, images }) => ({
      _id,
      id: _id || id || pSlug,
      title: title || name,
      name: name || title,
      slug: pSlug,
      images: images?.[0] ? [images[0]] : [],
    }));

  return (
    <ProductDetail
      initialProduct={initialProduct}
      initialProducts={initialProducts}
    />
  );
}
