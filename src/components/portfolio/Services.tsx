import { motion } from "framer-motion";
import { Globe, Smartphone, Palette } from "lucide-react";
import { Section } from "./Section";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    desc: "Responsive, accessible, and performant websites built with React and modern tooling.",
  },
  {
    icon: Smartphone,
    title: "Flutter Mobile Apps",
    desc: "Cross-platform mobile applications powered by Flutter and Firebase.",
  },
  {
    icon: Palette,
    title: "UI/UX Implementation",
    desc: "Pixel-perfect translation of Figma designs into delightful, animated interfaces.",
  },
];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="What I can build for you"
    >
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative p-8 rounded-2xl glass border border-border shadow-card overflow-hidden group"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 blur-2xl transition" />
              <div className="inline-flex p-3 rounded-xl bg-gradient-primary text-primary-foreground shadow-glow mb-5">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold text-xl">{s.title}</h3>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
