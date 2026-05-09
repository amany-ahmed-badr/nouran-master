import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Services } from "@/components/portfolio/Services";
import { Projects } from "@/components/portfolio/Projects";
import { Certificates } from "@/components/portfolio/Certificates";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nouran Essam Ahmed — Frontend Developer & AI Specialist" },
      {
        name: "description",
        content:
          "Portfolio of Nouran Essam Ahmed — Frontend Developer, AI Specialist and Mobile Developer based in Egypt. Building responsive UIs, Flutter apps, and AI-driven products.",
      },
      { property: "og:title", content: "Nouran Essam Ahmed — Portfolio" },
      {
        property: "og:description",
        content:
          "Frontend Developer · AI Specialist · Mobile Developer. Selected work, services, and contact.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <footer className="py-10 px-6 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Nouran Essam Ahmed · Crafted with care.
      </footer>
    </div>
  );
}
