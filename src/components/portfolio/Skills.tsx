import { motion } from "framer-motion";
import { Code2, Smartphone, Brain, Sparkles } from "lucide-react";
import { Section } from "./Section";

const groups = [
  {
    icon: Code2,
    title: "Frontend",
    color: "from-cyan-400 to-blue-500",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "React"],
  },
  {
    icon: Smartphone,
    title: "Mobile",
    color: "from-violet-400 to-purple-600",
    skills: ["Dart", "Flutter", "State Management", "Firebase"],
  },
  {
    icon: Brain,
    title: "AI & Data",
    color: "from-pink-400 to-rose-500",
    skills: ["Machine Learning", "Deep Learning", "NLP", "Python", "TensorFlow"],
  },
  {
    icon: Sparkles,
    title: "Soft Skills",
    color: "from-amber-400 to-orange-500",
    skills: ["Communication", "Time Management", "Researching", "Figma"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="My toolkit"
      description="A versatile mix spanning the web, mobile, and AI."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {groups.map((g, i) => {
          const Icon = g.icon;
          return (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative glass border border-border rounded-2xl p-6 shadow-card hover:border-accent-violet/50 transition-colors"
            >
              <div
                className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${g.color} text-white mb-4 shadow-lg`}
              >
                <Icon size={22} />
              </div>
              <h3 className="font-semibold text-lg mb-3">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-md bg-secondary/60 text-secondary-foreground border border-border"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
