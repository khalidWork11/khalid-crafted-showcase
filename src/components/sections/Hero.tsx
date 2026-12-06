import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { GlowButton } from "@/components/kit/GlowButton";
import { ComingSoon } from "@/components/kit/ComingSoon";
import { GithubIcon, LinkedinIcon } from "@/components/kit/BrandIcons";
import { HeroCanvas } from "@/components/three/HeroCanvas";

const icons: Record<string, typeof GithubIcon> = { GitHub: GithubIcon, LinkedIn: LinkedinIcon };

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-svh items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-90">
        <HeroCanvas />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.p {...rise(0)} className="glass mb-6 rounded-full px-4 py-1.5 text-xs tracking-widest text-muted-foreground uppercase">
          {profile.location}
        </motion.p>
        <motion.h1 {...rise(0.1)} id="hero-title" className="text-5xl leading-[1.05] font-bold sm:text-7xl lg:text-8xl">
          <span className="text-glow-heading">Hi, I'm {profile.name}</span>
        </motion.h1>
        <motion.p {...rise(0.25)} className="mt-5 text-lg text-muted-foreground sm:text-2xl">
          {profile.title}
        </motion.p>
        <motion.div {...rise(0.35)} className="mt-6">
          {profile.intro ? <p className="max-w-xl text-muted-foreground">{profile.intro}</p> : <ComingSoon label="Intro coming soon" />}
        </motion.div>
        <motion.div {...rise(0.45)} className="mt-10 flex flex-wrap justify-center gap-4">
          <GlowButton href="#projects">View Projects</GlowButton>
          <GlowButton variant="outline" href={`mailto:${profile.email}`}>
            <Mail className="h-4 w-4" aria-hidden="true" /> Contact Me
          </GlowButton>
        </motion.div>
        <motion.ul {...rise(0.55)} className="mt-8 flex gap-3" aria-label="Social profiles">
          {profile.socials.map((s) => {
            const Icon = icons[s.label];
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-foreground transition hover:shadow-glow-cyan"
                >
                  {Icon ? <Icon className="h-4 w-4" /> : s.label}
                </a>
              </li>
            );
          })}
        </motion.ul>
      </div>

      <a href="#projects" aria-label="Scroll down" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground transition hover:text-foreground">
        <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
