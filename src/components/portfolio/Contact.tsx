import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Github, CheckCircle2 } from "lucide-react";
import { Section } from "./Section";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:nouranesam189@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const items = [
    { icon: Mail, label: "Email", value: "nouranesam189@gmail.com", href: "mailto:nouranesam189@gmail.com" },
    { icon: Phone, label: "Phone", value: "+20 102 753 2464", href: "tel:+201027532464" },
    { icon: MapPin, label: "Address", value: "Al-Rihan St, Kafr-Shokr, Qalubia, Egypt" },
    { icon: Github, label: "GitHub", value: "github.com/nouranes", href: "https://github.com/nouranes" },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's build something"
      description="Have an idea, role, or collaboration in mind? Drop a message."
    >
      <div className="grid lg:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-4"
        >
          {items.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <div className="flex items-start gap-4 p-5 rounded-2xl glass border border-border hover:border-accent-cyan/40 transition">
                <div className="p-2.5 rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                  <p className="text-sm font-medium mt-0.5 wrap-break-word">{value}</p>
                </div>
              </div>
            );
            return href ? (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block">
                {inner}
              </a>
            ) : (
              <div key={label}>{inner}</div>
            );
          })}
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3 glass border border-border rounded-2xl p-7 shadow-card space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Name
              </label>
              <input
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full px-4 py-3 rounded-xl bg-secondary/40 border border-border focus:border-accent-violet focus:outline-none focus:ring-2 focus:ring-accent-violet/30 transition text-sm"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Email
              </label>
              <input
                required
                type="email"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full px-4 py-3 rounded-xl bg-secondary/40 border border-border focus:border-accent-violet focus:outline-none focus:ring-2 focus:ring-accent-violet/30 transition text-sm"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Message
            </label>
            <textarea
              required
              rows={5}
              maxLength={1000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-2 w-full px-4 py-3 rounded-xl bg-secondary/40 border border-border focus:border-accent-violet focus:outline-none focus:ring-2 focus:ring-accent-violet/30 transition text-sm resize-none"
              placeholder="Tell me about your project..."
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:scale-[1.02] active:scale-[0.99] transition"
          >
            {sent ? <CheckCircle2 size={18} aria-hidden /> : <Send size={18} aria-hidden />}
            {sent ? "Opening your mail app..." : "Send message"}
          </button>
          {sent ? (
            <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
              If your mail app did not open, use the email address on the left.
            </p>
          ) : null}
        </motion.form>
      </div>
    </Section>
  );
}
