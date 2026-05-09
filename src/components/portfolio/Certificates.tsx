import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Section } from "./Section";

const certs = [
  { title: "Web Design Fundamentals", issuer: "NTI" },
  { title: "Flutter Development Diploma", issuer: "Route Academy" },
  { title: "AI Basics", issuer: "NTI" },
  { title: "AI Training", issuer: "Zewail City" },
];

export function Certificates() {
  return (
    <Section
      id="certificates"
      eyebrow="Credentials"
      title="Certificates"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="glass border border-border rounded-2xl p-6 shadow-card"
          >
            <BadgeCheck className="text-accent-cyan mb-3" size={26} />
            <h3 className="font-semibold leading-snug">{c.title}</h3>
            <p className="text-xs text-muted-foreground mt-2">{c.issuer}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
