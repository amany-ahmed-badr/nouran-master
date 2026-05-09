import { motion } from "framer-motion";
import { GraduationCap, MapPin, Award } from "lucide-react";
import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Building thoughtful digital experiences"
    >
      <div className="grid md:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3 glass border border-border rounded-2xl p-8 shadow-card"
        >
          <p className="text-lg leading-relaxed text-foreground/90">
            I'm an{" "}
            <span className="text-accent-cyan font-semibold">
              AI graduate from Benha University
            </span>{" "}
            with a GPA of 3.66, specializing in building responsive user
            interfaces and integrating Firebase-powered backends.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            I'm passionate about lifelong learning and independent skill
            acquisition — constantly exploring the intersection of frontend
            craft, mobile development, and artificial intelligence to ship
            products that feel effortless to use.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Self-taught", "Detail-oriented", "Curious", "Collaborative"].map(
              (t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs bg-secondary text-secondary-foreground border border-border"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-2 space-y-4"
        >
          <div className="glass border border-border rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-gradient-primary text-primary-foreground">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="font-semibold">Education</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  B.Sc. Computer Science & AI
                </p>
                <p className="text-xs text-muted-foreground/80">
                  Benha University · 2020–2024
                </p>
              </div>
            </div>
          </div>
          <div className="glass border border-border rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-gradient-accent text-primary-foreground">
                <Award size={20} />
              </div>
              <div>
                <h3 className="font-semibold">GPA</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  3.66 / 4.00
                </p>
              </div>
            </div>
          </div>
          <div className="glass border border-border rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-secondary border border-border">
                <MapPin size={20} className="text-accent-cyan" />
              </div>
              <div>
                <h3 className="font-semibold">Based in</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Qalubia, Egypt
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
