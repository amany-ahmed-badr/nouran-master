import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Section } from "./Section";

const items = [
  {
    role: "Web Development Member",
    org: "GDSC Benha University",
    year: "2023",
    desc: "Contributed to web initiatives, attended hands-on workshops, and collaborated on student-led projects.",
  },
  {
    role: "Logistics Member",
    org: "IEEE Benha University",
    year: "2022",
    desc: "Coordinated event logistics and supported the operations of technical chapter activities.",
  },
];

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Activities & roles">
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan via-accent-violet to-accent-pink opacity-40" />
        <div className="space-y-10">
          {items.map((it, i) => (
            <motion.div
              key={it.org}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-6 ${
                i % 2 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 w-3 h-3 rounded-full bg-gradient-primary shadow-glow" />
              <div className="md:w-1/2 pl-12 md:pl-0 md:px-8">
                <div className="glass border border-border rounded-2xl p-6 shadow-card hover:border-accent-cyan/50 transition">
                  <div className="flex items-center gap-2 text-xs text-accent-cyan font-medium mb-2">
                    <Briefcase size={14} /> {it.year}
                  </div>
                  <h3 className="font-semibold text-lg">{it.role}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{it.org}</p>
                  <p className="text-sm text-foreground/80 mt-3 leading-relaxed">
                    {it.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
