import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/content/profile";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { CursorGlow } from "@/components/kit/CursorGlow";
import { About, Achievements, AiTools, Contact, Education, Experience, Footer, Projects, Skills } from "@/components/sections/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — ${profile.title}` },
      { name: "description", content: `Portfolio of ${profile.name}, ${profile.title} based in ${profile.location}.` },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <Navbar />
      <CursorGlow />
      <main className="bg-background">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <AiTools />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
