// Single source of truth for portfolio content. Only verified facts live here.
// `null` means "pending verification" and renders as a "Coming soon" note.

export type Link = { label: string; href: string };

export type Project = {
  name: string;
  role: string | null;
  period: string | null;
  description: string | null;
  responsibilities: string[];
  features: string[];
  tech: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  image: string | null;
};

export type Education = {
  degree: string;
  institution: string | null;
  status: string | null;
  grade: string | null;
};

export const profile = {
  name: "Khalid",
  fullName: "Saifullah Al Khalid",
  title: "Full Stack Developer & AI-Assisted Engineer",
  location: "Dhaka, Bangladesh",
  email: "khalidisatwork@gmail.com",
  intro: null as string | null,
  socials: [
    { label: "GitHub", href: "https://github.com/saifullahalkhalid" },
    { label: "LinkedIn", href: "https://linkedin.com/in/saif-al-khalid-a089b227b" },
  ] satisfies Link[],
  languages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],
  skills: {
    Frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "daisyUI"],
    Backend: ["Node.js", "Express.js"],
    Languages: ["C", "C++", "Java", "Python"],
    Databases: ["MySQL", "PostgreSQL"],
  } as Record<string, string[]>,
  aiTools: ["Claude", "Cursor", "ChatGPT", "GitHub Copilot", "Gemini", "Lovable", "Bolt.new", "Replit AI", "v0", "Windsurf"],
  aiWorkflow: "AI-assisted full-stack development",
  projects: [
    {
      name: "ParkEase",
      role: "Team Manager & Full Stack Developer",
      period: "November 2026 – Present",
      description: null,
      responsibilities: ["Project management", "Team coordination"],
      features: ["Login", "Dashboard", "QR-based tickets", "Parking reservation and management"],
      tech: ["React.js", "Node.js", "Express.js", "MySQL", "HTML5", "Tailwind CSS"],
      repoUrl: null,
      liveUrl: null,
      image: null,
    },
  ] satisfies Project[],
  // More projects exist; shown as "Coming soon" until verified.
  pendingProjectSlots: 3,
  experience: [
    { role: "Team Manager & Full Stack Developer", org: "ParkEase", period: "November 2026 – Present" },
  ],
  education: [
    { degree: "BSc in Computer Science and Engineering", institution: "BUBT", status: "Third year · Expected 2029", grade: "CGPA 3.40" },
    { degree: "BSc in Computer Science", institution: "University of the People", status: "67 / 120 credits", grade: "CGPA 3.20" },
    { degree: "HSC, Science", institution: null, status: "2022", grade: "GPA 4.67" },
    { degree: "SSC, Science", institution: null, status: "2020", grade: "GPA 4.67" },
  ] satisfies Education[],
  achievements: [{ title: "Aspire Leadership Programme — Graduate", year: "2025" }],
};
