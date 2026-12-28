const SITE_URL = "https://www.stroboscopelight.com";
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://imagetech-server.onrender.com/api";
const IMAGETECH_API_URL =
  process.env.NEXT_PUBLIC_IMAGETECH_API_URL || "https://api.imagetechindustries.com/api";

export default async function sitemap() {
  const staticRoutes = [
    "",
    "/about",
    "/certifications",
    "/contact",
    "/selection-guide",
    "/working-principle",
    "/press-applications",
    "/troubleshooting-guide",
    "/blog",
    "/sitemap",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  let productRoutes = [];
  try {
    const res = await fetch(`${IMAGETECH_API_URL}/products?category=stroboscopes`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const products = Array.isArray(json) ? json : json.data || [];
      productRoutes = products
        .filter((p) => p.slug)
        .map((p) => ({
          url: `${SITE_URL}/products/${p.slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.9,
        }));
    }
  } catch {
    // Fallback if API is unreachable during build
  }

  let locationRoutes = [];
  try {
    const res = await fetch(`${API_URL}/locations?site=stroboscopelight.com`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const locations = Array.isArray(json) ? json : json.data || [];
      locationRoutes = locations
        .filter((l) => l.slug && l.isActive !== false)
        .map((l) => ({
          url: `${SITE_URL}/${l.slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        }));
    }
  } catch {
    // Fallback if API is unreachable during build
  }

  return [...staticRoutes, ...productRoutes, ...locationRoutes];
}
