import { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { resources } from "@/data/resources";
import { siteConfig } from "@/lib/utils";
import { testGuides } from "@/data/testGuides";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/education-consultancy-banepa",
    "/classes",
    "/about",
    "/company-profile",
    "/contact",
    "/book",
    "/partner-universities",
    "/tools/eligibility",
    "/tools/document-checklist",
    "/process",
    "/team",
    "/gallery",
    "/certificates",
    "/faq",
    "/events",
    "/resources",
    "/success-stories",
    "/destinations",
    "/destinations/compare",
    "/destinations/south-korea/universities",
    "/tools/cost-calculator",
    "/tools/course-finder",
    "/ielts-practice",
    "/japanese-practice",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route === "/education-consultancy-banepa" ? 0.95 : 0.8,
  }));

  const destinationRoutes = destinations.map((d) => ({
    url: `${siteConfig.url}/destinations/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const resourceRoutes = resources.map((r) => ({
    url: `${siteConfig.url}/resources/${r.slug}`,
    lastModified: new Date(r.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const guideRoutes = testGuides.map((g) => ({
    url: `${siteConfig.url}/classes/${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...destinationRoutes, ...resourceRoutes, ...guideRoutes];
}