"use client";

import React, { useEffect } from "react";

const SITE_NAME = "ImageTech Industries";

/**
 * Client-side JSON-LD structured data & fallback title updater.
 * Primary SSR meta tags (title, description, OpenGraph, canonical) are handled
 * by Next.js App Router metadata / generateMetadata in each route's page.js.
 */
export function SchemaInjector({ schema }) {
  const schemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
  if (schemas.length === 0) return null;
  return (
    <>
      {schemas.map((s, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}

export default function SEO({
  title,
  schema,
  skipSuffix = false,
}) {
  const fullTitle = title
    ? skipSuffix
      ? title
      : `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Industrial Stroboscopes`;

  useEffect(() => {
    if (title) {
      document.title = fullTitle;
    }
  }, [title, fullTitle]);

  const schemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];

  if (schemas.length === 0) return null;

  return (
    <>
      {schemas.map((s, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
