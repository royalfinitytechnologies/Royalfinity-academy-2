
import type { MetadataRoute } from "next";

const BASE_URL = "https://royalfinityacademy.com";

const courseSlugs = [
  "php-stack",
  "mern-stack",
  "digital-marketing",
  "performance-marketing",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/contact",
    "/courses",
    "/why-us",
    "/courses/summer-camp",
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${BASE_URL}${path}`,
  }));

  const courseUrls: MetadataRoute.Sitemap = courseSlugs.map((slug) => ({
    url: `${BASE_URL}/courses/${slug}`,
  }));

  return [...staticUrls, ...courseUrls];
}
