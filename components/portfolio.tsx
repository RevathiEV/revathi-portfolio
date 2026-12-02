"use client";

import emailjs from "@emailjs/browser";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { FormEvent, PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";
import { experience, projects, recognition, skills, type Project } from "@/lib/portfolio-data";

type ProjectFilter = "all" | Project["category"];

type StackBrand = { slug?: string; color?: string; logo?: string };
const stackBrands: Record<string, StackBrand> = {
  Python: { slug: "python", color: "3776AB" }, Java: { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  JavaScript: { slug: "javascript", color: "F7DF1E" }, C: { slug: "c", color: "A8B9CC" }, "C#": { slug: "csharp", color: "512BD4" },
  HTML: { slug: "html5", color: "E34F26" }, CSS: { slug: "css3", color: "1572B6" }, PHP: { slug: "php", color: "777BB4" },
  "React.js": { slug: "react", color: "61DAFB" }, "Next.js": { slug: "nextdotjs", color: "181717" }, TypeScript: { slug: "typescript", color: "3178C6" }, "Tailwind CSS": { slug: "tailwindcss", color: "06B6D4" },
  "Hugging Face Transformers": { slug: "huggingface", color: "FFD21E" }, "Node.js": { slug: "nodedotjs", color: "5FA04E" }, "Express.js": { slug: "express", color: "000000" }, ".NET": { slug: "dotnet", color: "512BD4" }, "ASP.NET Core": { slug: "dotnet", color: "512BD4" }, "VS Code": { slug: "visualstudiocode", color: "007ACC" },
  Swagger: { slug: "swagger", color: "85EA2D" }, OpenAPI: { slug: "openapiinitiative", color: "6BA539" },
  MySQL: { slug: "mysql", color: "4479A1" }, MongoDB: { slug: "mongodb", color: "47A248" }, "Firebase Realtime DB": { slug: "firebase", color: "DD2C00" }, Firestore: { slug: "firebase", color: "DD2C00" },
  "Microsoft Azure": { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" }, "Azure Networking": { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
  "AWS S3": { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" }, "AWS CloudWatch": { slug: "amazoncloudwatch", color: "FF4F8B", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" },
  Firebase: { slug: "firebase", color: "DD2C00" }, Terraform: { slug: "terraform", color: "844FBA" }, "Stable Diffusion": { slug: "stabilityai", color: "000000" },
  Git: { slug: "git", color: "F05032" }, GitHub: { slug: "github", color: "181717" }, Jenkins: { slug: "jenkins", color: "D24939" }, ArgoCD: { slug: "argo", color: "EF7B4D" }, Docker: { slug: "docker", color: "2496ED" }, Kubernetes: { slug: "kubernetes", color: "326CE5" }, Helm: { slug: "helm", color: "0F1689" }, "Apache Server": { slug: "apache", color: "D22128" }, SonarQube: { slug: "sonarqube", color: "4E9BCD" },
  Selenium: { slug: "selenium", color: "43B02A" }, Playwright: { slug: "playwright", color: "2EAD33" }, "Apache Kafka": { slug: "apachekafka", color: "231F20" },
  "Power BI": { slug: "powerbi", color: "F2C811" }, Tableau: { slug: "tableau", color: "E97627" }, Excel: { slug: "microsoftexcel", color: "217346" }, Rasa: { slug: "rasa", color: "5A17EE" }, UiPath: { slug: "uipath", color: "FA4616" },
};
const stackMarks: Record<string, string> = {
  SQL: "🗄️", "Generative AI": "🤖", "Large Language Models (LLMs)": "🧠", "AI Agents": "🦾", "Agentic AI": "🧭",
  "Retrieval-Augmented Generation (RAG)": "📚", "Prompt Engineering": "✍️", Embeddings: "🔢", "Natural Language Processing (NLP)": "💬",
  "Machine Learning": "📈", "Deep Learning": "🧠", "Model Context Protocol (MCP)": "🔌", "LLM APIs": "🔗", "REST APIs": "🔗",
  "RAG Pipelines": "🛤️", "AI Agent Frameworks": "🧩", "AI Automation Tools": "⚙️", "REST API Development": "🛠️", HTTP: "🌐",
  "API Security": "🛡️", Logging: "📋", NoSQL: "🗂️", "Cloud Platforms": "☁️", "Role-Based Access Control (RBAC)": "🔐",
  "CI/CD Pipelines": "🔄", "Kafka Fundamentals": "📡", WAMP: "🖥️", "Random Forest": "🌳", Regression: "📉", VAE: "🖼️",
};
const stackTicker = skills.slice(0, 8).flatMap((group) => group.items).map((name) => ({
  name,
  ...stackBrands[name],
  mark: stackMarks[name] ?? "⚙️",
}));

function moveCardSpotlight(event: ReactPointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
}

function StackTickerBadge({ item }: { item: (typeof stackTicker)[number] }) {
  const [imageFailed, setImageFailed] = useState(false);
  const src = item.logo ?? (item.slug && item.color ? `https://cdn.simpleicons.org/${item.slug}/${item.color}` : undefined);

  return <span className={`stack-marquee-icon${!src || imageFailed ? " stack-marquee-icon-related" : ""}`}>
    {src && !imageFailed ? <img src={src} alt="" loading="lazy" onError={() => setImageFailed(true)} /> : <span className="stack-marquee-mark" aria-hidden="true">{item.mark}</span>}
  </span>;
}

const emailConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_zvg39xf",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_juajzvp",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "jxnI0dLYxPlSVJDMz",
};

const sectionReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] as const } },
};

const skillGridReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.08 } },
};

const skillCardReveal = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: [0.2, 0.8, 0.2, 1] as const },
  },
};

function TypewriterHeadline({ reduceMotion }: { reduceMotion: boolean }) {
  const firstLine = "Software with";
  const secondLine = "an AI edge.";
  const total = firstLine.length + secondLine.length;
  const [visibleCharacters, setVisibleCharacters] = useState(reduceMotion ? total : 0);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleCharacters(total);
      return;
    }
    if (visibleCharacters >= total) return;

    const timer = window.setTimeout(() => setVisibleCharacters((count) => count + 1), 72);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, total, visibleCharacters]);

  return (
    <h1 className="max-w-3xl text-[clamp(3.1rem,8vw,6.1rem)] font-bold leading-[.99] tracking-[-.075em] text-slate-50" aria-label="Software with an AI edge.">
      <span aria-hidden="true">
        {firstLine.slice(0, Math.min(visibleCharacters, firstLine.length))}
        {visibleCharacters > firstLine.length && <><br /><span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">{secondLine.slice(0, visibleCharacters - firstLine.length)}</span></>}
        <span className="typing-cursor" />
      </span>
    </h1>
  );
}

type HeadingPart = { text: string; accent?: boolean };

function TypewriterSectionTitle({
  lines,
  reduceMotion,
}: {
  lines: HeadingPart[][];
  reduceMotion: boolean;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [hasEntered, setHasEntered] = useState(reduceMotion);
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const totalCharacters = lines.flat().reduce((total, part) => total + part.text.length, 0);
  const accessibleLabel = lines.map((line) => line.map((part) => part.text).join("")).join(" ");

  useEffect(() => {
    if (reduceMotion) {
      setHasEntered(true);
      setVisibleCharacters(totalCharacters);
      return;
    }
    const heading = headingRef.current;
    if (!heading || hasEntered) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.35, rootMargin: "0px 0px -8% 0px" });

    observer.observe(heading);
    return () => observer.disconnect();
  }, [hasEntered, reduceMotion, totalCharacters]);

  useEffect(() => {
    if (!hasEntered || reduceMotion || visibleCharacters >= totalCharacters) return;
    const timer = window.setTimeout(() => setVisibleCharacters((count) => count + 1), 42);
    return () => window.clearTimeout(timer);
  }, [hasEntered, reduceMotion, totalCharacters, visibleCharacters]);

  let lineOffset = 0;
  return (
    <h2 ref={headingRef} className="section-title text-[clamp(1.8rem,5vw,3rem)] font-bold sm:text-5xl leading-[1.12]" style={{ minHeight: `${lines.length * 1.12}em` }} aria-label={accessibleLabel}>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => {
          const lineText = line.map((part) => part.text).join("");
          const start = lineOffset;
          const end = start + lineText.length;
          lineOffset = end;
          let partOffset = start;
          const typedLine = line.map((part, partIndex) => {
            const visibleLength = Math.max(0, Math.min(part.text.length, visibleCharacters - partOffset));
            partOffset += part.text.length;
            return <span className={part.accent ? "section-heading-accent" : undefined} key={`${part.text}-${partIndex}`}>{part.text.slice(0, visibleLength)}</span>;
          });
          const cursorOnLine = visibleCharacters >= start && (visibleCharacters < end || (lineIndex === lines.length - 1 && visibleCharacters === totalCharacters));
          return <span className="typing-heading-line" key={`${lineText}-${lineIndex}`}>{typedLine}{hasEntered && cursorOnLine && <span className="typing-cursor" />}{lineIndex < lines.length - 1 && <br />}</span>;
        })}
      </span>
    </h2>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[19px] w-[19px] fill-current">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.13c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15 1 .1.75 2.55 3.59 1.82.1-.73.39-1.23.7-1.51-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function SocialLinks({ footer = false }: { footer?: boolean }) {
  if (footer) {
    return (
      <div className="flex flex-wrap items-center gap-5 text-[11px]">
        <a className="footer-link" href="https://github.com/RevathiEV" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a className="footer-link" href="https://www.linkedin.com/in/revathi-ev" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <a className="icon-button text-base font-bold" href="https://www.linkedin.com/in/revathi-ev" target="_blank" rel="noreferrer" aria-label="Revathi on LinkedIn">in</a>
      <a className="icon-button" href="https://github.com/RevathiEV" target="_blank" rel="noreferrer" aria-label="Revathi on GitHub"><GitHubMark /></a>
    </div>
  );
}

function ProjectGallery({ reduceMotion }: { reduceMotion: boolean }) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [hasEntered, setHasEntered] = useState(false);
  const filters: { label: string; value: ProjectFilter }[] = [
    { label: "All work", value: "all" },
    { label: "AI & data", value: "ai" },
    { label: "Web", value: "web" },
    { label: "Cloud & IoT", value: "cloud" },
  ];
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <div className="mb-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              className="filter-chip rounded-full px-4 py-2 font-mono text-[10px]"
              type="button"
              key={item.value}
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="mono text-[10px] text-slate-500" aria-live="polite">
          {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
        </span>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
        onViewportEnter={() => setHasEntered(true)}
        viewport={{ once: true, amount: 0.08 }}
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              layout
              key={project.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={reduceMotion ? { opacity: 1, y: 0, scale: 1 } : hasEntered ? { opacity: 1, y: 0, scale: 1 } : undefined}
              exit={{ opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.18 } }}
              transition={{ duration: 0.2, delay: hasEntered && !reduceMotion ? index * 0.2 : 0, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={reduceMotion ? undefined : { y: -6, transition: { duration: 0.2 } }}
              onPointerMove={moveCardSpotlight}
              className="project-card flex flex-col"
            >
              <div className="project-image">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-slate-950/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-100 backdrop-blur">{project.category}</span>
              </div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold leading-snug tracking-tight text-slate-100">{project.title}</h3>
                  {project.link ? <a href={project.link} target="_blank" rel="noreferrer" className="shrink-0 text-lg text-violet-300 transition hover:text-pink-300" aria-label={`Open ${project.title} demo`}>↗</a> : <span aria-hidden="true" className="text-lg text-violet-300">✳</span>}
                </div>
                <p className="mt-2.5 flex-1 text-sm leading-7 text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => <span className="project-chip px-2.5 py-1" key={technology}>{technology}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form || status === "sending") return;
    setStatus("sending");
    setErrorMessage("");
    try {
      const emailField = form.elements.namedItem("from_email") as HTMLInputElement | null;
      const replyToField = form.elements.namedItem("reply_to") as HTMLInputElement | null;
      if (emailField && replyToField) replyToField.value = emailField.value;
      await emailjs.sendForm(emailConfig.serviceId, emailConfig.templateId, form, {
        publicKey: emailConfig.publicKey,
      });
      setStatus("sent");
      form.reset();
    } catch (error) {
      const details = typeof error === "object" && error !== null ? error as { text?: unknown; message?: unknown; status?: unknown } : undefined;
      const providerMessage = typeof details?.text === "string" ? details.text
        : typeof details?.message === "string" ? details.message
        : details?.status ? `Email service error (${String(details.status)}). Check the EmailJS service, template, public key, and allowed website origin.`
        : "Email service request failed. Check the EmailJS service, template, public key, and allowed website origin.";
      setErrorMessage(providerMessage);
      setStatus("error");
    }
  }

  return (
    <form ref={formRef} onSubmit={sendMessage} className="surface-card rounded-2xl p-5 sm:p-7">
      <input type="hidden" name="reply_to" />
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold tracking-tight">Send a message</h3>
          <p className="mt-1 text-xs text-slate-400">I’ll get back to you as soon as I can.</p>
        </div>
        <span className="rounded-full border border-emerald-300/20 bg-emerald-300/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-200">Open to connect</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-xs text-slate-300">Your name<input className="contact-input px-3.5 py-3 text-sm" type="text" name="from_name" autoComplete="name" placeholder="Jane Doe" required /></label>
        <label className="grid gap-1.5 text-xs text-slate-300">Email address<input className="contact-input px-3.5 py-3 text-sm" type="email" name="from_email" autoComplete="email" placeholder="jane@example.com" required /></label>
        <label className="grid gap-1.5 text-xs text-slate-300 sm:col-span-2">Message<textarea className="contact-input min-h-32 resize-y px-3.5 py-3 text-sm" name="message" placeholder="What would you like to discuss?" required /></label>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button className="primary-button inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : status === "sent" ? "Message sent ✓" : "Send message ↗"}
        </button>
        <p className="min-h-5 text-xs text-slate-400" role="status" aria-live="polite">
          {status === "sent" && "Thanks for reaching out!"}
          {status === "error" && <>Couldn’t send: {errorMessage} <a className="text-violet-300 underline underline-offset-4" href="https://mail.google.com/mail/?view=cm&fs=1&to=revathieedalavenkatesulu%40gmail.com" target="_blank" rel="noreferrer">Open Gmail instead</a>.</>}
        </p>
      </div>
    </form>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.25 });
  const reveal = reduceMotion ? {} : { initial: "hidden" as const, whileInView: "visible" as const, viewport: { once: true, amount: 0.12 }, variants: sectionReveal };

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("revathi-portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    window.localStorage.setItem("revathi-portfolio-theme", nextTheme);
  }

  return (
    <div className="portfolio-app" data-theme={theme}>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <header className="glass-nav sticky top-0 z-50">
        <nav className="page-container mx-auto flex h-[68px] items-center justify-between" aria-label="Main navigation">
          <a className="text-[12px] font-extrabold tracking-[.1em] text-white sm:text-sm" href="#top">REVATHI <span className="text-violet-300">EEDALA VENKATESULU</span></a>
          <button className="grid h-10 w-10 place-content-center gap-[5px] rounded-lg border border-slate-700 bg-slate-900/70 lg:hidden" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`h-px w-4 bg-slate-100 transition ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-4 bg-slate-100 transition ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </button>
          <div className="hidden items-center gap-7 font-mono text-[10px] text-slate-400 lg:flex">
            <a className="transition hover:text-violet-200" href="#about">About</a><a className="transition hover:text-violet-200" href="#experience">Experience</a><a className="transition hover:text-violet-200" href="#skills">Skills</a><a className="transition hover:text-violet-200" href="#projects">Projects</a><a className="rounded-lg border border-slate-700 px-3 py-2 text-slate-100 transition hover:border-violet-400 hover:text-violet-200" href="#contact">Contact ↗</a>
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span><span>{theme === "dark" ? "Light" : "Dark"}</span></button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-slate-800 bg-slate-950/95 px-[18px] lg:hidden">
            <div className="mx-auto grid w-full max-w-[1160px] py-2 font-mono text-xs text-slate-300">
              {["about", "experience", "skills", "projects", "contact"].map((section) => <a className="border-b border-slate-800/70 py-3 capitalize last:border-0" href={`#${section}`} onClick={() => setMenuOpen(false)} key={section}>{section}</a>)}
              <button className="theme-toggle my-3 justify-self-start" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span><span>Switch to {theme === "dark" ? "light" : "dark"} mode</span></button>
            </div>
          </motion.div>}
        </AnimatePresence>
      </header>

      <main id="top" className="overflow-hidden">
        <section className="relative isolate border-b border-slate-800/80">
          <div className="hero-glow" />
          <div className="page-container mx-auto grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.85fr)] lg:items-center lg:gap-16 lg:py-24">
            <motion.div {...(reduceMotion ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: .65 } })}>
              <div className="status-pill mb-6 inline-flex max-w-full items-center gap-3 rounded-full px-3.5 py-2 font-mono text-[9px] uppercase tracking-[.12em] text-violet-100 sm:text-[10px]">
                <span className="study-dot" /> MSCS, Long Beach, California
              </div>
              <TypewriterHeadline reduceMotion={Boolean(reduceMotion)} />
              <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                I build software that connects strong engineering with practical AI. I’m <strong className="font-semibold text-white">Revathi Eedala Venkatesulu</strong>, a computer science graduate student at <strong className="font-semibold text-white">California State University, Long Beach</strong>, with software development experience at <strong className="font-semibold text-white">IBM</strong>. My work spans Python automation, backend systems, APIs, and cloud—turning real workflows into tools people can rely on.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a className="primary-button inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-bold text-white" href="/Revathi_EV.pdf" target="_blank" rel="noreferrer">View Resume <span aria-hidden="true">↗</span></a>
                <a className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-600 px-5 text-sm font-bold text-slate-100 transition hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-400/5" href="#contact">Contact me <span aria-hidden="true">↗</span></a>
                <SocialLinks />
                <a className="ml-1 text-xs text-violet-200 transition hover:text-pink-200" href="#projects">Explore projects ↓</a>
              </div>
              <div className="mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="study-card rounded-xl px-4 py-3 transition hover:-translate-y-1 hover:border-violet-400/60"><span className="mono text-[10px] uppercase tracking-wider text-slate-400">Current role</span><strong className="mt-1 block text-sm font-semibold leading-5 text-slate-100">Student Assistant · CSULB</strong></div>
                <div className="study-card rounded-xl px-4 py-3 transition hover:-translate-y-1 hover:border-violet-400/60"><span className="mono text-[10px] uppercase tracking-wider text-slate-400">Graduate study</span><strong className="mt-1 block text-sm font-semibold leading-5 text-slate-100">Master’s in Computer Science</strong></div>
                <div className="study-card rounded-xl px-4 py-3 transition hover:-translate-y-1 hover:border-violet-400/60"><span className="mono text-[10px] uppercase tracking-wider text-slate-400">Previous role</span><strong className="mt-1 block text-sm font-semibold leading-5 text-slate-100">Software Developer Intern · IBM</strong></div>
              </div>
            </motion.div>

            <motion.aside className="mx-auto w-full max-w-[460px] lg:ml-auto" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={reduceMotion ? undefined : { opacity: 1, y: [0, -7, 0] }} transition={reduceMotion ? undefined : { opacity: { duration: .7, delay: .12 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}>
              <motion.div className="portrait-frame" whileHover={reduceMotion ? undefined : { y: -5, scale: 1.008 }} transition={{ type: "spring", stiffness: 210, damping: 20 }}>
                <Image src="/images/revathi.jpg" alt="Portrait of Revathi Eedala Venkatesulu" fill priority sizes="(max-width: 1024px) 85vw, 380px" className="object-cover object-[center_34%]" />
                <div className="portrait-caption"><p className="text-sm font-bold tracking-tight text-white">Revathi Eedala Venkatesulu</p><p className="font-mono text-[9px] uppercase tracking-[.12em] text-slate-300">Software · AI · Cloud</p></div>
              </motion.div>
            </motion.aside>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-b border-slate-800/80">
          <motion.div {...reveal} className="page-container mx-auto py-16 sm:py-20">
            <div className="mb-10 grid min-w-0 gap-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
              <p className="section-kicker pt-2">01 / About <span className="section-rule" /></p>
              <div><TypewriterSectionTitle reduceMotion={Boolean(reduceMotion)} lines={[[{ text: "Software experience." }], [{ text: "Graduate perspective.", accent: true }]]} /><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">My path has taken me from enterprise software and automation in India to graduate study and campus work in California.</p></div>
            </div>
            <div className="grid min-w-0 gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
              <span className="mono text-[10px] uppercase tracking-wider text-slate-500">Background</span>
              <div className="max-w-4xl text-sm leading-7 text-slate-300">
                <p>I’m pursuing a <strong className="text-white">Master’s in Computer Science and Engineering at California State University, Long Beach</strong>. My professional experience includes a Software Developer Internship at IBM, a current Student Assistant role supporting the Joint Training and Certification Program, and backend analytics work at RenderEase.</p>
                <p className="mt-4">I enjoy building reliable software and automation, improving developer workflows, and exploring how generative AI and agentic systems can solve practical problems. My toolkit spans Python, backend APIs, cloud platforms, CI/CD, testing, and modern AI systems.</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[{ degree: "Master’s in Computer Science & Engineering", school: "California State University, Long Beach · California, USA", date: "PRESENT", image: "/images/csulb.png", imageAlt: "California State University, Long Beach logo" }, { degree: "Bachelor’s in Computer Science & Engineering", school: "BNM Institute of Technology, Bengaluru · Karnataka, India", date: "JUL 2026", image: "/images/bnmit.png", imageAlt: "BNM Institute of Technology logo" }].map((item) => <article className="study-card rounded-2xl p-5 transition hover:-translate-y-1 hover:border-violet-400/60" key={item.degree}><div className="study-card-top"><p className="font-mono text-[10px] tracking-wider text-violet-300">{item.date}</p><div className="study-logo"><Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 767px) 40vw, 180px" className="object-contain" /></div></div><h3 className="mt-2 text-base font-bold leading-6 text-slate-100">{item.degree}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{item.school}</p></article>)}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="experience" className="scroll-mt-24 border-b border-slate-800/80">
          <motion.div {...reveal} className="page-container mx-auto pt-16 pb-8 sm:pt-20 sm:pb-10">
            <div className="mb-9 grid min-w-0 gap-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
              <p className="section-kicker pt-2">02 / Experience <span className="section-rule" /></p>
              <div className="experience-heading">
                <motion.div initial={reduceMotion ? false : { opacity: 0, x: -16 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}>
                  <TypewriterSectionTitle reduceMotion={Boolean(reduceMotion)} lines={[[{ text: "Where I work" }], [{ text: "and where I’ve worked.", accent: true }]]} />
                </motion.div>
                <motion.div className="experience-heading-underline" aria-hidden="true" initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }} whileInView={reduceMotion ? undefined : { scaleX: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.2, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }} />
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Experience in campus technology, enterprise software, backend analytics, and generative AI.</p>
              </div>
            </div>
            <div className="timeline-line min-w-0 space-y-2">
              {experience.map((role, index) => <motion.article key={`${role.company}-${role.date}`} className="timeline-item rounded-2xl border border-slate-800/70 py-5 transition hover:bg-violet-400/[.04]" initial={reduceMotion ? false : { opacity: 0, x: -18, y: 12, scale: .985 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }} whileHover={reduceMotion ? undefined : { y: -3, x: 4, transition: { duration: .2, delay: 0 } }} viewport={{ once: true, amount: .2 }} transition={{ duration: .2, delay: index * .12, ease: [0.2, 0.8, 0.2, 1] }}>
                <div className={`experience-entry${role.image ? " experience-entry-with-logo" : ""}`}>
                  {role.image && <div className="experience-logo"><Image src={role.image} alt={role.imageAlt ?? `${role.company} logo`} fill sizes="(max-width: 640px) 76px, 104px" className="object-contain" /></div>}
                  <div className="experience-entry-content grid min-w-0 gap-2 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5"><time className="mono pt-1 text-[10px] tracking-wider text-violet-300">{role.date}</time><div className="min-w-0"><h3 className="text-base font-bold leading-6 text-slate-100">{role.role}</h3><p className="mt-1 text-sm text-slate-300">{role.company}{role.location ? ` · ${role.location}` : ""}</p><ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-7 text-slate-300 marker:text-violet-300">{role.points.map((point) => <li key={point}>{point}</li>)}</ul></div></div>
                </div>
              </motion.article>)}
            </div>
          </motion.div>
        </section>

        <section id="skills" className="scroll-mt-24 border-b border-slate-800/80">
          <motion.div {...reveal} className="page-container mx-auto pt-16 pb-8 sm:pt-20 sm:pb-10">
            <div className="stack-marquee mb-12" aria-label="Technology stack logos">
              <span className="sr-only">Technologies: {stackTicker.map(({ name }) => name).join(", ")}</span>
              <div className="stack-marquee-track" aria-hidden="true">
                {[0, 1].map((copy) => <div className="stack-marquee-group" key={copy}>
                  {stackTicker.map((item) => <div className="stack-marquee-item" key={`${copy}-${item.name}`}><StackTickerBadge item={item} /><span>{item.name}</span></div>)}
                </div>)}
              </div>
            </div>
            <div className="mb-9 grid min-w-0 gap-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
              <p className="section-kicker pt-2">03 / Toolkit <span className="section-rule" /></p>
              <div><TypewriterSectionTitle reduceMotion={Boolean(reduceMotion)} lines={[[{ text: "Tech stack & " }, { text: "tools.", accent: true }]]} /><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">A broad engineering toolkit, grouped by the work each set of skills supports.</p></div>
            </div>
            <motion.div
              className="tech-masonry"
              variants={skillGridReveal}
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "visible"}
              viewport={{ once: true, amount: .08 }}
            >
              {skills.map((group) => <motion.article key={group.title} className="skill-card" variants={skillCardReveal} whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01, transition: { duration: 0.2 } }} onPointerMove={moveCardSpotlight}>
                <div className="skill-heading"><span className="skill-icon" aria-hidden="true">{group.icon}</span><div><h3 className="text-base font-bold leading-snug tracking-tight text-slate-100">{group.title}</h3><span className="mt-1 block text-sm leading-5 text-slate-300">{group.subtitle}</span></div></div>
                <ul className="skill-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </motion.article>)}
            </motion.div>
            <div className="stack-marquee mt-14" aria-label="Technology stack">
              <span className="sr-only">Technologies: {stackTicker.map(({ name }) => name).join(", ")}</span>
              <div className="stack-marquee-track" aria-hidden="true">
                {[0, 1].map((copy) => <div className="stack-marquee-group" key={copy}>
                  {stackTicker.map((item) => <div className="stack-marquee-item" key={`${copy}-${item.name}`}><StackTickerBadge item={item} /><span>{item.name}</span></div>)}
                </div>)}
              </div>
            </div>
          </motion.div>
        </section>

        <section id="projects" className="scroll-mt-24 border-b border-slate-800/80">
          <motion.div {...reveal} className="page-container mx-auto py-16 sm:py-20">
            <div className="mb-9 grid min-w-0 gap-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
              <p className="section-kicker pt-2">04 / Projects <span className="section-rule" /></p>
              <div><TypewriterSectionTitle reduceMotion={Boolean(reduceMotion)} lines={[[{ text: "Ideas built into" }], [{ text: "real projects.", accent: true }]]} /><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Twelve explorations across AI, data, cloud platforms, and full-stack development.</p></div>
            </div>
            <div><ProjectGallery reduceMotion={Boolean(reduceMotion)} /></div>
          </motion.div>
        </section>

        <section className="border-b border-slate-800/80">
          <motion.div {...reveal} className="page-container mx-auto py-16 sm:py-20">
            <div className="mb-9 grid min-w-0 gap-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12"><p className="section-kicker pt-2">05 / Recognition <span className="section-rule" /></p><div><TypewriterSectionTitle reduceMotion={Boolean(reduceMotion)} lines={[[{ text: "Milestones &" }], [{ text: "continued learning.", accent: true }]]} /></div></div>
            <div className="grid gap-6 md:grid-cols-2">
              {recognition.map((group) => <article className="surface-card rounded-2xl p-5 sm:p-6" key={group.title}><h3 className="mono mb-3 text-xs uppercase tracking-[.12em] text-violet-200 sm:text-sm">{group.title}</h3><div>{group.items.map((item, index) => <motion.div key={item.title} className="group flex items-center gap-4 rounded-xl border-t border-slate-800 px-2 py-4 transition duration-200 hover:border-violet-400/40 hover:bg-violet-400/[.07]" initial={reduceMotion ? false : { opacity: 0, y: 8 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .04 }}><div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950/50 p-2"><Image src={item.image} alt={item.imageAlt} width={56} height={56} sizes="56px" className="max-h-full max-w-full object-contain" /></div><div className="min-w-0"><strong className="block text-sm font-semibold leading-snug text-slate-100 transition-colors group-hover:text-violet-100 sm:text-base">{item.title}</strong><span className="mt-1.5 block text-xs leading-relaxed text-slate-300 sm:text-sm">{item.detail}</span></div></motion.div>)}</div></article>)}
            </div>
          </motion.div>
        </section>

        <section id="contact" className="contact-panel scroll-mt-24">
          <motion.div {...reveal} className="page-container mx-auto grid gap-8 py-16 sm:py-20 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14">
            <div><p className="section-kicker">06 / Contact <span className="section-rule" /></p><div className="mt-4"><TypewriterSectionTitle reduceMotion={Boolean(reduceMotion)} lines={[[{ text: "Let’s build" }], [{ text: "something useful.", accent: true }]]} /></div><p className="mt-4 max-w-md text-sm leading-7 text-slate-400">I’m based in Long Beach, California, and open to connecting about software engineering, AI, automation, and collaboration.</p>
              <div className="mt-7 grid gap-4 text-xs sm:grid-cols-2">
                <div><span className="mono block text-[9px] uppercase tracking-wider text-slate-500">Email</span><a className="mt-1 inline-block font-semibold text-slate-200 transition hover:text-violet-200" href="https://mail.google.com/mail/?view=cm&fs=1&to=revathieedalavenkatesulu%40gmail.com" target="_blank" rel="noreferrer">revathieedalavenkatesulu@gmail.com ↗</a></div>
                <div><span className="mono block text-[9px] uppercase tracking-wider text-slate-500">Phone</span><a className="mt-1 inline-block font-semibold text-slate-200 transition hover:text-violet-200" href="tel:+15625779046">+1 (562) 577-9046</a></div>
                <div><span className="mono block text-[9px] uppercase tracking-wider text-slate-500">Location</span><span className="mt-1 inline-block font-semibold text-slate-200">Long Beach, California, USA</span></div>
              </div>
            </div>
            <ContactForm />
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-800/70">
        <div className="page-container mx-auto flex flex-col justify-between gap-3 py-5 text-[10px] text-slate-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Revathi Eedala Venkatesulu</span><span className="mono">Software · AI · Cloud · Long Beach, CA</span><SocialLinks footer />
        </div>
      </footer>
    </div>
  );
}
