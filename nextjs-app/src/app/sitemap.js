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

  let stroboscopeProducts = [];
  try {
    const res = await fetch(`${IMAGETECH_API_URL}/products?category=stroboscopes`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const all = Array.isArray(json) ? json : json.data || [];
      stroboscopeProducts = all.filter(
        (p) => p.slug && p.category?.slug === "stroboscopes"
      );
    }
  } catch {
    // Fallback if API is unreachable
  }

  const productRoutes = stroboscopeProducts.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  let activeLocations = [];
  try {
    const res = await fetch(`${API_URL}/locations?site=stroboscopelight.com`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const locations = Array.isArray(json) ? json : json.data || [];
      activeLocations = locations.filter((l) => l.slug && l.isActive !== false);
    }
  } catch {
    // Fallback if API is unreachable
  }

  const locationRoutes = activeLocations.map((l) => ({
    url: `${SITE_URL}/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const locationProductRoutes = [];
  for (const loc of activeLocations) {
    for (const prod of stroboscopeProducts) {
      locationProductRoutes.push({
        url: `${SITE_URL}/${loc.slug}/${prod.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
  }

  let blogRoutes = [];
  try {
    const res = await fetch(`${API_URL}/blogs?site=stroboscopelight.com`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const blogs = Array.isArray(json) ? json : json.data || [];
      blogRoutes = blogs
        .filter((b) => b.slug)
        .map((b) => ({
          url: `${SITE_URL}/blog/${b.slug}`,
          lastModified: b.updatedAt ? new Date(b.updatedAt) : new Date(),
          changeFrequency: "monthly",
          priority: 0.7,
        }));
    }
  } catch {
    // Fallback if API is unreachable
  }

  return [
    ...staticRoutes,
    ...productRoutes,
    ...blogRoutes,
    ...locationRoutes,
    ...locationProductRoutes,
  ];
}
