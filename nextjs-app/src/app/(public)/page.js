import Home from "../../views/Home";

const IMAGETECH_API_URL =
  process.env.NEXT_PUBLIC_IMAGETECH_API_URL || "https://api.imagetechindustries.com/api";

export const metadata = {
  title: {
    absolute: "Stroboscope Manufacturer in Delhi, India | ImageTech Industries",
  },
  description:
    "LED, Xenon & UV stroboscopes for printing and packaging machines. Manufacturer in Delhi. Get a quote today.",
  alternates: {
    canonical: "https://www.stroboscopelight.com/",
  },
};

async function getInitialProducts() {
  try {
    const res = await fetch(
      `${IMAGETECH_API_URL}/products?category=stroboscopes`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    const all = Array.isArray(json) ? json : json.data || [];
    return all
      .filter((p) => p.category?.slug === "stroboscopes")
      .map(({ _id, id, title, name, slug, shortDesc, shortDescription, images }) => ({
        _id,
        id: _id || id || slug,
        title: title || name,
        name: name || title,
        slug,
        shortDesc: shortDesc || shortDescription,
        shortDescription: shortDescription || shortDesc,
        images: images?.[0] ? [images[0]] : [],
      }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const initialProducts = await getInitialProducts();
  return <Home initialProducts={initialProducts} />;
}
