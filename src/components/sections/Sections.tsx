import { ArrowUpRight, Award, Bot, BriefcaseBusiness, GraduationCap, Languages, Mail, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { Section } from "@/components/kit/Section";
import { GlassCard } from "@/components/kit/GlassCard";
import { GlowButton } from "@/components/kit/GlowButton";
import { ComingSoon } from "@/components/kit/ComingSoon";
import { Reveal } from "@/components/kit/Reveal";
import { Marquee } from "@/components/kit/Marquee";
import { GithubIcon, LinkedinIcon } from "@/components/kit/BrandIcons";

const chip = "rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-secondary-foreground";

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Who I am">
      <div className="grid gap-6 md:grid-cols-3">
        <Reveal className="md:col-span-2"><GlassCard glow="purple" tilt className="h-full">
          <h3 className="text-xl font-semibold">{profile.title}</h3>
          <div className="mt-4">
            {profile.intro ? <p className="text-muted-foreground">{profile.intro}</p> : <ComingSoon label="Intro coming soon" />}
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" /> Approach: {profile.aiWorkflow}
          </p>
        </GlassCard></Reveal>
        <Reveal delay={0.12}><GlassCard glow="cyan" tilt className="h-full space-y-5">
          <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-accent" aria-hidden="true" />{profile.location}</p>
          <div>
            <p className="mb-2 flex items-center gap-3"><Languages className="h-5 w-5 text-accent" aria-hidden="true" />Languages</p>
            <ul className="space-y-1 pl-8 text-sm text-muted-foreground">
              {profile.languages.map((l) => <li key={l.name}>{l.name} — {l.level}</li>)}
            </ul>
          </div>
        </GlassCard></Reveal>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technologies I work with">
      <Reveal className="mb-12 space-y-4">
        <Marquee label="All skills" items={Object.values(profile.skills).flat()} />
        <Marquee label="All skills, reversed" reverse items={[...Object.values(profile.skills).flat()].reverse()} />
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2">
        {Object.entries(profile.skills).map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.08} scale={0.94}><GlassCard glow="purple" tilt className="h-full">
            <h3 className="mb-4 text-lg font-semibold">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((s) => <li key={s} className={`${chip} transition hover:scale-110 hover:border-accent`}>{s}</li>)}
            </ul>
          </GlassCard></Reveal>
        ))}
      </div>
    </Section>
  );
}

function LinkOrPending({ href, label }: { href: string | null; label: string }) {
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">
      {label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  ) : (
    <ComingSoon label={`${label} coming soon`} />
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've worked on">
      <div className="grid gap-6 md:grid-cols-2">
        {profile.projects.map((p) => (
          <Reveal key={p.name} className="md:col-span-2"><GlassCard glow="purple" tilt className="flex h-full flex-col">
            <div className="mb-5 flex aspect-[16/6] items-center justify-center rounded-xl border border-dashed border-border bg-ambient">
              {p.image ? <img src={p.image} alt={`${p.name} preview`} className="h-full w-full rounded-xl object-cover" /> : <ComingSoon label="Preview coming soon" />}
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-bold">{p.name}</h3>
              {p.period && <span className="text-sm text-muted-foreground">{p.period}</span>}
            </div>
            {p.role && <p className="mt-1 text-accent">{p.role}</p>}
            {p.description && <p className="mt-3 text-muted-foreground">{p.description}</p>}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 text-sm font-semibold">My responsibilities</h4>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">{p.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
              <div>
                <h4 className="mb-2 text-sm font-semibold">Features</h4>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">{p.tech.map((t) => <li key={t} className={chip}>{t}</li>)}</ul>
            <div className="mt-6 flex flex-wrap gap-4">
              <LinkOrPending href={p.repoUrl} label="GitHub" />
              <LinkOrPending href={p.liveUrl} label="Live demo" />
            </div>
          </GlassCard></Reveal>
        ))}
        {Array.from({ length: profile.pendingProjectSlots }, (_, i) => (
          <Reveal key={i} delay={i * 0.1}><GlassCard tilt className="flex h-full min-h-40 flex-col items-center justify-center gap-3 border-dashed text-center">
            <p className="font-semibold text-muted-foreground">More projects</p>
            <ComingSoon />
          </GlassCard></Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative space-y-6 border-l border-border pl-8">
        {profile.experience.map((e) => (
          <li key={e.role + e.org} className="relative">
            <span className="absolute top-6 -left-[41px] h-4 w-4 rounded-full bg-primary shadow-glow" aria-hidden="true" />
            <Reveal><GlassCard glow="purple" tilt>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="flex items-center gap-2 text-lg font-semibold"><BriefcaseBusiness className="h-5 w-5 text-accent" aria-hidden="true" />{e.role}</h3>
                <span className="text-sm text-muted-foreground">{e.period}</span>
              </div>
              <p className="mt-1 text-muted-foreground">{e.org}</p>
            </GlassCard></Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.08}><GlassCard glow="cyan" tilt className="h-full">
            <GraduationCap className="mb-3 h-6 w-6 text-accent" aria-hidden="true" />
            <h3 className="text-lg font-semibold">{e.degree}</h3>
            {e.institution && <p className="mt-1 text-muted-foreground">{e.institution}</p>}
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {e.status && <span className={chip}>{e.status}</span>}
              {e.grade && <span className={chip}>{e.grade}</span>}
            </div>
          </GlassCard></Reveal>
        ))}
      </div>
    </Section>
  );
}

export function AiTools() {
  return (
    <Section id="ai-tools" eyebrow="AI tools & workflow" title="Tools I use">
      <p className="mb-8 max-w-2xl text-muted-foreground">
        I use {profile.aiWorkflow.toLowerCase()}. These are tools I use in that workflow.
      </p>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {profile.aiTools.map((t, i) => (
          <li key={t}>
            <Reveal delay={i * 0.05} scale={0.9}><GlassCard glow="cyan" tilt className="group flex items-center gap-3 p-4">
              <Bot className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125" aria-hidden="true" />
              <span className="truncate font-medium">{t}</span>
            </GlassCard></Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Milestones">
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.achievements.map((a) => (
          <Reveal key={a.title}><GlassCard glow="purple" tilt className="flex items-start gap-4">
            <Award className="h-7 w-7 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="text-sm text-muted-foreground">{a.year}</p>
            </div>
          </GlassCard></Reveal>
        ))}
      </div>
    </Section>
  );
}

const socialIcons: Record<string, typeof GithubIcon> = { GitHub: GithubIcon, LinkedIn: LinkedinIcon };

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <Reveal scale={0.96}><GlassCard glow="purple" className="relative overflow-hidden p-10 text-center sm:p-14">
        <div className="absolute inset-0 -z-10 bg-ambient" aria-hidden="true" />
        <p className="mx-auto max-w-xl text-muted-foreground">Have a project or opportunity in mind? Send me an email.</p>
        <a href={`mailto:${profile.email}`} className="mt-6 inline-block text-2xl font-bold break-all text-glow-heading sm:text-4xl">
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <GlowButton href={`mailto:${profile.email}`}><Mail className="h-4 w-4" aria-hidden="true" /> Email me</GlowButton>
          {profile.socials.map((s) => {
            const Icon = socialIcons[s.label];
            return (
              <GlowButton key={s.label} variant="outline" href={s.href} target="_blank" rel="noreferrer">
                {Icon && <Icon className="h-4 w-4" />} {s.label}
              </GlowButton>
            );
          })}
        </div>
      </GlassCard></Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} {profile.fullName} · {profile.location}
    </footer>
  );
}
