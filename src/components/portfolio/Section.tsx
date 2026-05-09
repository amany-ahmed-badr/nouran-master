import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative py-24 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          {eyebrow && (
            <div className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-widest text-accent-cyan border border-accent-cyan/30 bg-accent-cyan/5 mb-4">
              {eyebrow}
            </div>
          )}
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient">{title}</span>
          </h2>
          {description && (
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
