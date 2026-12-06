import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/content/profile";
import { Hero } from "@/components/sections/Hero";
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
