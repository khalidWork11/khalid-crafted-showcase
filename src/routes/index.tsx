import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/kit/BrandIcons";
import { profile } from "@/content/profile";
import { GlassCard } from "@/components/kit/GlassCard";
import { GlowButton } from "@/components/kit/GlowButton";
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
      <div className="mx-auto max-w-6xl px-6 py-24">
        <header className="flex flex-col items-center text-center">
        <p className="mb-4 text-sm text-muted-foreground">{profile.location}</p>
        <h1 className="text-5xl font-bold leading-tight sm:text-7xl">
          <span className="text-glow-heading">Hi, I'm {profile.name}</span>
        </h1>
        <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">{profile.title}</p>
        <div className="mt-6">{profile.intro ? <p>{profile.intro}</p> : <ComingSoon label="Intro coming soon" />}</div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <GlowButton href="#kit">View Projects</GlowButton>
          <GlowButton variant="outline" href={`mailto:${profile.email}`}>
            <Mail className="h-4 w-4" aria-hidden="true" /> Contact Me
          </GlowButton>
        </div>
        </header>

        <section id="kit" aria-labelledby="kit-title" className="mt-32">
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
