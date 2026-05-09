import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Section } from "./Section";

const projects = [
  {
    title: "Fresh Cart",
    desc: "E-commerce experience with cart, checkout, and product browsing.",
    repo: "https://github.com/nouranes/Fresh-Cart-",
    tags: ["React", "Tailwind", "API"],
  },
  {
    title: "Yummy Website",
    desc: "Recipe explorer with categorized meals and search.",
    repo: "https://github.com/nouranes/Yummy-Website",
    tags: ["JavaScript", "Bootstrap", "API"],
  },
  {
    title: "Weather Dashboard",
    desc: "Live weather forecasts powered by external weather APIs.",
    repo: "https://github.com/nouranes/Weather-Dashboard",
    tags: ["JavaScript", "API", "CSS"],
  },
  {
    title: "Bookmark Website",
    desc: "Personal bookmark manager with validation and persistence.",
    repo: "https://github.com/nouranes/Bookmark-website-route",
    tags: ["JavaScript", "Bootstrap"],
  },
  {
    title: "Daniels Website",
    desc: "Polished landing page with modern layout and components.",
    repo: "https://github.com/nouranes/Daniels-website",
    tags: ["HTML", "CSS"],
  },
  {
    title: "Plants Website",
    desc: "Botanical-themed responsive site showcasing plant collections.",
    repo: "https://github.com/nouranes/plants-website",
    tags: ["HTML", "CSS", "JS"],
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Portfolio"
      title="Selected projects"
      description="A handful of things I've built — open source on GitHub."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl glass border border-border p-6 shadow-card overflow-hidden hover:border-accent-violet/60 transition"
          >
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-[0.04] transition" />
            <div className="relative">
              <div className="aspect-[16/9] rounded-xl mb-5 bg-gradient-to-br from-accent-cyan/20 via-accent-violet/20 to-accent-pink/20 border border-border flex items-center justify-center">
                <span className="text-3xl font-bold text-gradient">
                  {p.title.charAt(0)}
                </span>
              </div>
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {p.desc}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-secondary/60 border border-border text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-cyan hover:gap-3 transition-all"
              >
                <Github size={16} /> View on GitHub <ExternalLink size={14} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
