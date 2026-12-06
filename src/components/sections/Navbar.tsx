import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/content/profile";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "ai-tools", label: "AI Tools" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const l of [{ id: "home" }, ...links]) {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled || open ? "glass border-x-0 border-t-0 py-3" : "border-transparent py-5")}>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-display text-xl font-bold">
          <span className="text-glow-heading">{profile.name}</span>
          <span className="text-accent">.</span>
        </a>
        <ul className="hidden gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-sm transition-colors hover:text-foreground",
                  active === l.id ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {l.label}
                <span className={cn("absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-linear-to-r from-primary to-accent transition-transform duration-300", active === l.id ? "scale-x-100" : "scale-x-0")} />
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="glass flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="mx-auto mt-3 grid max-w-6xl gap-1 px-6 pb-4 lg:hidden">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={cn("block rounded-xl px-4 py-3 text-base", active === l.id ? "bg-secondary text-foreground" : "text-muted-foreground")}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
