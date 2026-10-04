import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prajyot Sutar — AI & Full-Stack Developer" },
      { name: "description", content: "Portfolio of Prajyot Sutar, a final-year Computer Science Engineering student building AI applications, machine learning systems and full-stack software." },
      { property: "og:title", content: "Prajyot Sutar — AI & Full-Stack Developer" },
      { property: "og:description", content: "Explore Prajyot Sutar's AI, machine learning and full-stack software projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <Portfolio />;
}
