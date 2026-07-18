import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { BLOG_POSTS } from "@/content/blog";
import { RESOURCE_TOOLS } from "@/content/resources";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/journal",
    "/resources",
    "/blog",
    "/guide",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  const toolRoutes = RESOURCE_TOOLS.map((tool) => ({
    url: `${SITE_URL}/resources/${tool.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...blogRoutes, ...toolRoutes];
}
