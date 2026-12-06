import { createFileRoute } from "@tanstack/react-router";
import { GithubIcon, LinkedinIcon } from "@/components/kit/BrandIcons";
import { profile } from "@/content/profile";
import { GlassCard } from "@/components/kit/GlassCard";
import { GlowButton } from "@/components/kit/GlowButton";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { ComingSoon } from "@/components/kit/ComingSoon";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — ${profile.title}` },
      { name: "description", content: `Portfolio of ${profile.name}, ${profile.title} based in ${profile.location}.` },
    ],
  }),
  component: Index,
});

// Phase 4 preview: design-system showcase. Replaced by real sections in Phases 5–6.
function Index() {
  return (
    <main className="min-h-screen bg-background bg-ambient bg-no-repeat">
      <Hero />
      <div className="mx-auto max-w-6xl px-6 py-24">
        <section id="projects" aria-labelledby="kit-title" className="">
          <SectionHeading eyebrow="Design system" title="Building blocks" id="kit-title" />
          <div className="grid gap-6 md:grid-cols-3">
            <GlassCard glow="purple">
              <h3 className="text-lg font-semibold">Glass card</h3>
              <p className="mt-2 text-sm text-muted-foreground">Hover for a purple glow.</p>
            </GlassCard>
            <GlassCard glow="cyan">
              <h3 className="text-lg font-semibold">Cyan variant</h3>
              <p className="mt-2 text-sm text-muted-foreground">Hover for a cyan glow.</p>
            </GlassCard>
            <GlassCard>
              <h3 className="text-lg font-semibold">Pending content</h3>
              <div className="mt-3"><ComingSoon /></div>
            </GlassCard>
          </div>
          <div className="mt-10 flex gap-3">
            <GlowButton variant="outline" href={profile.socials[0]?.href} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon className="h-4 w-4" />
            </GlowButton>
            <GlowButton variant="outline" href={profile.socials[1]?.href} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon className="h-4 w-4" />
            </GlowButton>
          </div>
        </section>
      </div>
    </main>
  );
}
