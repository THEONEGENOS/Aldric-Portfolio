"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Code2,
  Contact2,
  Facebook,
  FileBadge2,
  FolderKanban,
  Github,
  GraduationCap,
  Instagram,
  Mail,
  PencilRuler,
  Phone,
  Trophy,
} from "lucide-react";

export default function Home() {
  const navItems = [
    { label: "About Me", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Certificates", href: "#certificates" },
    { label: "Experience and Education", href: "#experience" },
    { label: "Contact Me", href: "#contact" },
  ];
  const aboutItems = [
    {
      title: "Information Technology",
      subtitle: "4th Year",
      icon: GraduationCap,
    },
    {
      title: "Frontend Dev.",
      subtitle: "React.js",
      icon: Code2,
    },
    {
      title: "UI/UX Design",
      subtitle: "Skilled in Modern Web Design",
      icon: PencilRuler,
    },
    {
      title: "Problem Solving",
      subtitle: "Strong Analytical Skills",
      icon: Trophy,
    },
  ];
  const projectItems = [
    {
      title: "God's Gift Water Station",
      category: "Web Application",
      description: "A production-style website for a local water station, built to showcase services, streamline inquiries, and present the brand with a clean responsive layout.",
      tech: "Next.js, Tailwind CSS, Vercel",
      href: "https://gods-gift-water-station.vercel.app/",
      image: "/GOD'S GIFT.png",
    },
    {
      title: "Explore Camiguin",
      category: "Travel Website",
      description: "A destination-focused website built to highlight Camiguin's attractions, experiences, and visual identity through a clean and engaging web presentation.",
      tech: "Responsive Web Design, UI/UX, Frontend",
      href: "https://explorecamiguin.poolreno.com/",
      image: "/Explore Camiguin.png",
    },
    {
      title: "DCIPC",
      category: "Web Project",
      description: "A web-based project presented with a structured interface, visual clarity, and a layout designed to support content and user navigation.",
      tech: "Frontend, UI Design, Responsive Layout",
      href: "#",
      image: "/DCIPC.png",
    },
    {
      title: "UPMIN",
      category: "Web Project",
      description: "A modern interface project focused on presenting information clearly through responsive structure, clean visual balance, and accessible design patterns.",
      tech: "Frontend, Responsive Design, UI/UX",
      href: "#",
      image: "/UPMIN.png",
    },
  ];
  const certificateItems = [
    {
      title: "Frontend Development Training",
      issuer: "Udemy",
      year: "2024",
      href: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-b339ef94-5651-4081-b274-aea5c6ad9e90.pdf",
    },
    {
      title: "Responsive Web Design",
      issuer: "Udemy",
      year: "2024",
      href: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-c8868969-5978-4efa-949c-e54c39deaaeb.pdf",
    },
    {
      title: "UI/UX Design Fundamentals",
      issuer: "Design Learning Program",
      year: "2023",
    },
  ];
  const timelineItems = [
    {
      period: "2022 - Present",
      title: "Bachelor of Science in Information Technology",
      subtitle: "Holy Cross of Davao College",
      description: "Focused on web development, frontend systems, and building practical user-centered applications.",
    },
    {
      period: "2024",
      title: "Frontend and Design Practice",
      subtitle: "Academic and Personal Projects",
      description: "Worked on responsive interfaces, portfolio concepts, and project-based design implementations.",
    },
    {
      period: "2025",
      title: "System Integration Experience",
      subtitle: "Capstone and Applied Development",
      description: "Expanded experience in connecting user interfaces, workflows, and structured application features.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <GalaxyBackdrop density="soft" />

      <div className="relative z-10">
          <section className="relative grid min-h-[520px] grid-cols-1 overflow-hidden bg-[#070707]/12 md:grid-cols-2">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_56%,rgba(255,0,93,0.07),transparent_42%)]" />
            <CircuitLines />
            <CodeComet />

            <div className="absolute inset-x-0 top-0 z-40 px-5 py-5 md:px-8">
              <div className="flex items-center justify-between gap-4 rounded-full border border-[#1a1a1a] bg-[#090909]/95 px-4 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.35)] backdrop-blur">
                <a
                  href="#"
                  className="flex items-center"
                  aria-label="Aldric home"
                >
                  <Image
                    src="/Aldric Logo.png"
                    alt="Aldric logo"
                    width={76}
                    height={28}
                    priority
                    className="h-7 w-auto object-contain"
                  />
                </a>

                <nav className="hidden items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f1f1f1] md:flex">
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="transition hover:text-[#ff0066]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="flex items-center gap-2">
                  <SocialLink label="Facebook" href="https://www.facebook.com/X.GENOS.X">
                    <Facebook className="h-4 w-4" />
                  </SocialLink>
                  <SocialLink label="GitHub" href="https://github.com/THEONEGENOS">
                    <Github className="h-4 w-4" />
                  </SocialLink>
                  <SocialLink label="Instagram" href="https://www.instagram.com/arc_genos/?hl=en">
                    <Instagram className="h-4 w-4" />
                  </SocialLink>
                </div>
              </div>
            </div>

            <div className="relative flex items-center px-8 py-28 md:px-14 md:pt-32">
              <div className="max-w-[420px]">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#d9d9d9]">
                  HELLO
                </p>

                <h1 className="text-4xl font-bold leading-tight text-[#efefef] md:text-6xl">
                  I&apos;m Aldric
                  <br />
                  <span className="text-[#ff0066]">Web Designer</span>
                </h1>

                <p className="mt-5 text-sm leading-relaxed text-[#7e7e7e] md:max-w-[360px]">
                  Crafting modern, user-friendly websites with attention to detail
                  and performance.
                </p>
              </div>
            </div>

            <div className="relative flex items-end justify-center overflow-hidden">
              <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_75%_18%,rgba(255,0,93,0.22),transparent_44%)]" />

              <div className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center">
                <div className="v-beam v-beam-outer" />
              </div>

              <div className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center">
                <div className="v-beam v-beam-inner" />
              </div>
              <div className="pointer-events-none absolute inset-0 z-[4] flex items-center justify-center">
                <div className="v-beam v-beam-glow" />
              </div>

              <span className="pointer-events-none absolute top-[34%] z-10 text-5xl font-black uppercase tracking-wide text-white md:text-7xl">
                WEB DESIGNER
              </span>

              <div className="relative z-20 h-[430px] w-[300px] md:h-[500px] md:w-[360px]">
                <Image
                  src="/IMTHEONEG.png"
                  alt="Aldric"
                  fill
                  priority
                  className="object-contain object-bottom scale-105 md:scale-130"
                />
              </div>

              <span
                className="pointer-events-none absolute bottom-[15%] z-30 text-4xl font-black uppercase tracking-tight text-transparent md:text-6xl"
                style={{ WebkitTextStroke: "1.8px rgba(127,132,146,0.42)" }}
              >
                WEB DESIGNER
              </span>
            </div>
          </section>

          <section id="about" className="relative overflow-hidden border-t border-[#181018] bg-[#070707]/10 px-5 pb-12 pt-2 md:px-8 md:pb-14 md:pt-3">
            <div className="relative z-10 px-5 pb-5 pt-3 md:px-8 md:pb-8 md:pt-4">
              <div className="mb-6 flex justify-center">
                <SectionPill>About Me</SectionPill>
              </div>

              <div className="grid gap-7 md:grid-cols-[200px_1fr] md:items-start">
                <div className="mx-auto flex flex-col items-center text-center md:mx-0">
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-[#ff86bf9c] bg-[#22101ab8] p-1 shadow-[0_0_28px_rgba(255,46,133,0.42)]">
                    <div className="relative h-full w-full overflow-hidden rounded-full border border-[#ffd0e68f]">
                      <Image src="/Profile.jpg" alt="Aldric profile" fill className="object-cover" />
                    </div>
                  </div>
                  <p className="mt-3 text-3xl font-semibold text-[#fff0f7]">Aldric</p>
                </div>

                <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-[#e6d7df] md:mx-0 md:pl-1 md:text-left">
                  I am a 4th-year Information Technology student from Holy Cross of Davao College, specializing in building modern,
                  responsive web applications using React.js, with solid experience in frontend development and system integration.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {aboutItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-[#ff5fa26e] bg-[linear-gradient(180deg,rgba(32,14,28,0.86),rgba(18,11,21,0.93))] px-4 py-5 text-center shadow-[0_0_18px_rgba(255,66,146,0.18)] transition hover:border-[#ff8bbcc7]"
                    >
                      <Icon className="mx-auto h-6 w-6 text-[#ff9bc9]" />
                      <h3 className="mt-3 text-lg font-semibold text-[#ffe7f2]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#d1aebf]">{item.subtitle}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="projects" className="relative overflow-hidden border-t border-[#181018] bg-[#090814]/10 px-5 py-14 md:px-8 md:py-16">
            <div className="relative z-10 px-5 md:px-8">
              <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <SectionPill>Projects</SectionPill>
                  <h2 className="mt-5 text-3xl font-bold text-[#fff4fa] md:text-5xl">Selected Work and Builds</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#d4c1cb] md:text-base">
                    A few projects that reflect my focus on responsive interfaces, frontend structure, and clean modern visuals.
                  </p>
                </div>
                <div className="rounded-full border border-[#ff6da84d] bg-[#160a15]/65 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffbad7]">
                  04 Featured Projects
                </div>
              </div>

              <ProjectCarousel items={projectItems} />
            </div>
          </section>

          <section id="certificates" className="relative overflow-hidden border-t border-[#181018] bg-[#070707]/8 px-5 py-14 md:px-8 md:py-16">
            <div className="relative z-10 px-5 md:px-8">
              <div className="mb-10">
                <SectionPill>Certificates</SectionPill>
                <h2 className="mt-5 text-3xl font-bold text-[#fff4fa] md:text-5xl">Training and Certifications</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#d4c1cb] md:text-base">
                  Swipe through my learning milestones and training highlights. I can replace these previews with your real certificate images anytime.
                </p>
              </div>

              <CertificateCarousel items={certificateItems} />
            </div>
          </section>

          <section id="experience" className="relative overflow-hidden border-t border-[#181018] bg-[#090814]/10 px-5 py-14 md:px-8 md:py-16">
            <div className="relative z-10 px-5 md:px-8">
              <div className="mb-10">
                <SectionPill>Experience and Education</SectionPill>
                <h2 className="mt-5 text-3xl font-bold text-[#fff4fa] md:text-5xl">Learning Journey and Growth</h2>
              </div>

              <div className="grid gap-5">
                {timelineItems.map((item) => (
                  <article
                    key={item.title}
                    className="grid gap-4 rounded-[28px] border border-[#ff73af3b] bg-[linear-gradient(180deg,rgba(20,12,22,0.92),rgba(10,11,19,0.84))] p-6 md:grid-cols-[180px_1fr]"
                  >
                    <div className="flex items-start gap-3 text-[#ffb5d4]">
                      <CalendarDays className="mt-0.5 h-5 w-5 shrink-0" />
                      <span className="text-sm font-semibold uppercase tracking-[0.2em]">{item.period}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <Briefcase className="h-5 w-5 text-[#ff91c1]" />
                        <h3 className="text-xl font-semibold text-[#fff0f7]">{item.title}</h3>
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#ffb8d5]">{item.subtitle}</p>
                      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#d7c4ce]">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="relative overflow-hidden border-t border-[#181018] bg-[#070707]/10 px-5 py-16 md:px-8 md:py-20">
            <div className="relative z-10 px-5 md:px-8">
              <div className="overflow-hidden rounded-[32px] border border-[#ff73af52] bg-[linear-gradient(135deg,rgba(31,10,24,0.94),rgba(10,14,24,0.86))] p-8 shadow-[0_0_34px_rgba(255,64,145,0.12)] md:p-12">
                <div className="grid gap-8 md:grid-cols-[1.3fr_0.9fr] md:items-center">
                  <div>
                    <SectionPill>Contact Me</SectionPill>
                    <h2 className="mt-5 text-3xl font-bold text-[#fff4fa] md:text-5xl">Let&apos;s Build Something Clean and Modern</h2>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#dcc8d3] md:text-base">
                      I&apos;m open to collaborations, project opportunities, and creative frontend work. If you want a responsive and visually polished website, let&apos;s connect.
                    </p>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-2xl border border-[#ffffff14] bg-[#0f0b14]/65 p-4">
                      <div className="flex items-center gap-3 text-[#fff0f7]">
                        <Mail className="h-5 w-5 text-[#ff98c7]" />
                        <span className="font-semibold">imtheonerholen@email.com</span>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[#ffffff14] bg-[#0f0b14]/65 p-4">
                      <div className="flex items-center gap-3 text-[#fff0f7]">
                        <Phone className="h-5 w-5 text-[#ff98c7]" />
                        <span className="font-semibold">+63 9919674714</span>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[#ffffff14] bg-[#0f0b14]/65 p-4">
                      <div className="flex items-center gap-3 text-[#fff0f7]">
                        <Contact2 className="h-5 w-5 text-[#ff98c7]" />
                        <span className="font-semibold">Davao Del Norte, Island Garden City Of Samal</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
      </div>
    </main>
  );
}

function ProjectCarousel({
  items,
}: {
  items: Array<{
    title: string;
    category: string;
    description: string;
    tech: string;
    href: string;
    image: string;
  }>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");

  if (!items.length) {
    return null;
  }

  const activeItem = items[activeIndex];
  const previousIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  const moveProject = (direction: "left" | "right") => {
    setSlideDirection(direction);
    setActiveIndex((current) =>
      direction === "right"
        ? (current + 1) % items.length
        : (current - 1 + items.length) % items.length
    );
  };

  const showProject = (index: number) => {
    setSlideDirection(index > activeIndex ? "right" : "left");
    setActiveIndex(index);
  };

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-[38px] border border-[#ff7eb347] bg-[linear-gradient(180deg,rgba(31,11,28,0.92),rgba(10,9,18,0.98))] px-4 py-8 shadow-[0_24px_70px_rgba(0,0,0,0.34)] md:px-8 md:py-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,142,197,0.1),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_25%)]" />

        <div className="relative mb-6 flex justify-center">
          <div className="flex items-center gap-2">
            {items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => showProject(index)}
                aria-label={`Show ${item.title}`}
                className={`rounded-full transition ${
                  index === activeIndex
                    ? "h-2.5 w-9 bg-[#ffe1ee] shadow-[0_0_14px_rgba(255,180,214,0.42)]"
                    : "h-2.5 w-2.5 bg-[#ffffff3a] hover:bg-[#ffffff70]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => moveProject("left")}
            aria-label="Show previous project"
            className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#ff8ab84f] bg-[#160b15]/88 text-[#ffe0ec] shadow-[0_0_24px_rgba(255,72,146,0.14)] transition hover:-translate-x-0.5 hover:border-[#ffb0d2] hover:text-white md:left-[18%]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative flex h-[220px] w-full max-w-[920px] items-center justify-center md:h-[320px]">
            <button
              key={`left-${items[previousIndex].title}`}
              type="button"
              onClick={() => moveProject("left")}
              aria-label={`Preview ${items[previousIndex].title}`}
              className="absolute left-[2%] hidden h-[140px] w-[24%] overflow-hidden rounded-[24px] border border-[#ffffff21] bg-[#140d16] opacity-45 blur-[0.2px] transition md:block"
              style={{ animation: slideDirection === "right" ? "projectSideLeft 460ms ease" : "projectSideLeftSoft 460ms ease" }}
            >
              <Image
                src={items[previousIndex].image}
                alt={items[previousIndex].title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,7,14,0.28),rgba(9,7,14,0.56))]" />
            </button>

            <a
              key={`active-${activeItem.title}`}
              href={activeItem.href}
              target={activeItem.href.startsWith("http") ? "_blank" : undefined}
              rel={activeItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group absolute z-10 block h-[180px] w-[72%] overflow-hidden rounded-[26px] border-2 border-[#ff8fbe] bg-[#10101a] shadow-[0_22px_60px_rgba(0,0,0,0.45)] transition duration-500 hover:-translate-y-1 hover:border-[#ffb6d2] hover:shadow-[0_28px_80px_rgba(0,0,0,0.52)] md:h-[250px] md:w-[48%]"
              style={{
                animation:
                  slideDirection === "right"
                    ? "projectCenterFromRight 620ms cubic-bezier(0.22, 1, 0.36, 1)"
                    : "projectCenterFromLeft 620ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                priority={activeIndex === 0}
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_20%,rgba(9,7,14,0.26)_74%,rgba(9,7,14,0.44))]" />
            </a>

            <button
              key={`right-${items[nextIndex].title}`}
              type="button"
              onClick={() => moveProject("right")}
              aria-label={`Preview ${items[nextIndex].title}`}
              className="absolute right-[2%] hidden h-[140px] w-[24%] overflow-hidden rounded-[24px] border border-[#ffffff21] bg-[#140d16] opacity-45 blur-[0.2px] transition md:block"
              style={{ animation: slideDirection === "left" ? "projectSideRight 620ms ease" : "projectSideRightSoft 620ms ease" }}
            >
              <Image
                src={items[nextIndex].image}
                alt={items[nextIndex].title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,7,14,0.28),rgba(9,7,14,0.56))]" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => moveProject("right")}
            aria-label="Show next project"
            className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#ff8ab84f] bg-[#160b15]/88 text-[#ffe0ec] shadow-[0_0_24px_rgba(255,72,146,0.14)] transition hover:translate-x-0.5 hover:border-[#ffb0d2] hover:text-white md:right-[18%]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <a
        key={`details-${activeItem.title}`}
        href={activeItem.href}
        target={activeItem.href.startsWith("http") ? "_blank" : undefined}
        rel={activeItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="group relative block overflow-hidden rounded-[28px] border border-[#ff7eb34d] bg-[linear-gradient(180deg,rgba(30,11,27,0.92),rgba(11,10,19,0.96))] p-6 shadow-[0_16px_48px_rgba(0,0,0,0.26)] transition hover:-translate-y-1 hover:border-[#ff9bc78a] md:p-7"
        style={{
          animation:
            slideDirection === "right"
              ? "projectDetailsFromRight 560ms ease"
              : "projectDetailsFromLeft 560ms ease",
        }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,177,212,0.42),transparent)]" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffffff1a] bg-[#130c16] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ffd8e8]">
                <FolderKanban className="h-3.5 w-3.5" />
                {activeItem.category}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#a68597]">
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-[#fff0f6] md:text-[2rem]">{activeItem.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#d8c3ce] md:text-[15px]">{activeItem.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-[320px] lg:justify-end">
            {activeItem.tech.split(", ").map((techItem) => (
              <span
                key={techItem}
                className="rounded-full border border-[#ffffff14] bg-[#140d17] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff9bc9]"
              >
                {techItem}
              </span>
            ))}
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff97c254] bg-[#1a0d19] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffe1ee]">
              Open Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </a>

      <div className="flex items-center justify-center gap-2 md:hidden">
        {items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => showProject(index)}
            aria-label={`Show ${item.title}`}
            className={`h-2.5 rounded-full transition ${
              index === activeIndex
                ? "w-9 bg-[#ffe1ee] shadow-[0_0_14px_rgba(255,180,214,0.42)]"
                : "w-2.5 bg-[#ffffff3a] hover:bg-[#ffffff70]"
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes projectCenterFromRight {
          0% {
            opacity: 0;
            transform: translateX(120px) scale(0.92);
          }
          60% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes projectCenterFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-120px) scale(0.92);
          }
          60% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes projectSideLeft {
          0% {
            opacity: 0;
            transform: translateX(72px) scale(0.9);
          }
          100% {
            opacity: 0.45;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes projectSideLeftSoft {
          0% {
            opacity: 0;
            transform: translateX(36px) scale(0.94);
          }
          100% {
            opacity: 0.45;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes projectSideRight {
          0% {
            opacity: 0;
            transform: translateX(-72px) scale(0.9);
          }
          100% {
            opacity: 0.45;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes projectSideRightSoft {
          0% {
            opacity: 0;
            transform: translateX(-36px) scale(0.94);
          }
          100% {
            opacity: 0.45;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes projectDetailsFromRight {
          0% {
            opacity: 0;
            transform: translateX(70px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes projectDetailsFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-70px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

function CertificateCarousel({
  items,
}: {
  items: Array<{
    title: string;
    issuer: string;
    year: string;
    href?: string;
  }>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) {
    return null;
  }

  const activeItem = items[activeIndex];
  const previousIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  const moveCertificate = (direction: "left" | "right") => {
    setActiveIndex((current) =>
      direction === "right"
        ? (current + 1) % items.length
        : (current - 1 + items.length) % items.length
    );
  };

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-[34px] border border-[#ff7fb84d] bg-[linear-gradient(180deg,rgba(29,12,27,0.94),rgba(12,10,20,0.98))] px-4 py-8 shadow-[0_18px_56px_rgba(0,0,0,0.28)] md:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(255,132,193,0.11),transparent_26%)]" />

        <div className="relative mb-6 flex justify-center gap-2">
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${item.title}`}
              className={`rounded-full transition ${
                index === activeIndex
                  ? "h-2.5 w-9 bg-[#ffe1ee] shadow-[0_0_14px_rgba(255,180,214,0.42)]"
                  : "h-2.5 w-2.5 bg-[#ffffff36] hover:bg-[#ffffff66]"
              }`}
            />
          ))}
        </div>

        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => moveCertificate("left")}
            aria-label="Show previous certificate"
            className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#ff8ab84f] bg-[#160b15]/88 text-[#ffe0ec] shadow-[0_0_24px_rgba(255,72,146,0.14)] transition hover:-translate-x-0.5 hover:border-[#ffb0d2] hover:text-white md:left-[16%]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative flex h-[260px] w-full max-w-[940px] items-center justify-center md:h-[360px]">
            <button
              type="button"
              onClick={() => moveCertificate("left")}
              aria-label={`Preview ${items[previousIndex].title}`}
              className="absolute left-[2%] hidden h-[170px] w-[22%] overflow-hidden rounded-[24px] border border-[#ffffff1f] bg-[linear-gradient(180deg,rgba(35,18,31,0.96),rgba(15,12,22,0.96))] opacity-45 md:block"
            >
              <CertificatePreviewCard item={items[previousIndex]} compact />
            </button>

            <div className="absolute z-10 h-[220px] w-[78%] overflow-hidden rounded-[28px] border border-[#ff9ecb80] bg-[linear-gradient(145deg,rgba(255,244,250,0.98),rgba(245,232,240,0.94))] p-3 shadow-[0_22px_60px_rgba(0,0,0,0.34)] md:h-[300px] md:w-[54%]">
              <CertificatePreviewCard item={activeItem} />
            </div>

            <button
              type="button"
              onClick={() => moveCertificate("right")}
              aria-label={`Preview ${items[nextIndex].title}`}
              className="absolute right-[2%] hidden h-[170px] w-[22%] overflow-hidden rounded-[24px] border border-[#ffffff1f] bg-[linear-gradient(180deg,rgba(35,18,31,0.96),rgba(15,12,22,0.96))] opacity-45 md:block"
            >
              <CertificatePreviewCard item={items[nextIndex]} compact />
            </button>
          </div>

          <button
            type="button"
            onClick={() => moveCertificate("right")}
            aria-label="Show next certificate"
            className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#ff8ab84f] bg-[#160b15]/88 text-[#ffe0ec] shadow-[0_0_24px_rgba(255,72,146,0.14)] transition hover:translate-x-0.5 hover:border-[#ffb0d2] hover:text-white md:right-[16%]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <article className="relative overflow-hidden rounded-[28px] border border-[#ff7eb34d] bg-[linear-gradient(180deg,rgba(28,11,25,0.92),rgba(11,10,19,0.96))] p-6 shadow-[0_16px_48px_rgba(0,0,0,0.24)] md:p-7">
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,177,212,0.42),transparent)]" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffffff1a] bg-[#130c16] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ffd8e8]">
                <FileBadge2 className="h-3.5 w-3.5" />
                Certificate
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#a68597]">
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-[#fff0f6] md:text-[2rem]">{activeItem.title}</h3>
            <p className="mt-2 text-sm text-[#e3cfd8]">{activeItem.issuer}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#d8c3ce]">
              This showcase is ready for swipe navigation now, and I can replace the preview card with your actual certificate image later without changing the layout.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-[320px] lg:justify-end">
            <span className="rounded-full border border-[#ffffff14] bg-[#140d17] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff9bc9]">
              {activeItem.year}
            </span>
            {activeItem.href ? (
              <a
                href={activeItem.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#ff97c254] bg-[#1a0d19] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffe1ee] transition hover:border-[#ffbfd9] hover:text-white"
              >
                View Certificate
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}

function CertificatePreviewCard({
  item,
  compact = false,
}: {
  item: {
    title: string;
    issuer: string;
    year: string;
  };
  compact?: boolean;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[22px] ${
        compact
          ? "bg-[linear-gradient(145deg,rgba(255,244,250,0.16),rgba(255,255,255,0.06))] p-3"
          : "bg-[linear-gradient(145deg,#fff7fb,#f6edf2)] p-4 md:p-5"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(255,132,193,0.12),transparent_22%)]" />
      <div className={`relative flex h-full flex-col rounded-[18px] border ${compact ? "border-[#ffffff12] bg-[#1a1320]/82" : "border-[#e8c2d4] bg-white/78"} p-4`}>
        <div className="flex items-center justify-between gap-3">
          <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] ${compact ? "bg-[#f59ac33d] text-[#ffe6f1]" : "bg-[#f8dce9] text-[#9d4f74]"}`}>
            <FileBadge2 className="h-3.5 w-3.5" />
            Certificate
          </div>
          <span className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${compact ? "text-[#f1d7e4]" : "text-[#9d7086]"}`}>
            {item.year}
          </span>
        </div>

        <div className={`mt-5 flex-1 rounded-[16px] border border-dashed ${compact ? "border-[#ffffff1a] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]" : "border-[#efcfe0] bg-[linear-gradient(180deg,#fffdfd,#fff5fa)]"} p-4`}>
          <div className={`h-2.5 w-24 rounded-full ${compact ? "bg-[#ffffff24]" : "bg-[#f2c7db]"}`} />
          <h4 className={`mt-4 font-semibold leading-snug ${compact ? "text-sm text-white/90" : "text-xl text-[#55273f]"}`}>
            {item.title}
          </h4>
          <p className={`mt-3 text-sm ${compact ? "text-[#eddbe4]" : "text-[#946679]"}`}>{item.issuer}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className={`rounded-xl p-3 ${compact ? "bg-white/5" : "bg-[#fff0f6]"}`}>
              <div className={`h-2 w-14 rounded-full ${compact ? "bg-[#ffffff1f]" : "bg-[#efbfd5]"}`} />
              <div className={`mt-3 h-2 w-20 rounded-full ${compact ? "bg-[#ffffff14]" : "bg-[#f5d8e5]"}`} />
            </div>
            <div className={`rounded-xl p-3 ${compact ? "bg-white/5" : "bg-[#fff0f6]"}`}>
              <div className={`h-2 w-12 rounded-full ${compact ? "bg-[#ffffff1f]" : "bg-[#efbfd5]"}`} />
              <div className={`mt-3 h-2 w-16 rounded-full ${compact ? "bg-[#ffffff14]" : "bg-[#f5d8e5]"}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-[#ff76b0a8] bg-[linear-gradient(90deg,#2a0d1b,#4b132b)] px-7 py-2 text-sm font-semibold uppercase tracking-[0.26em] text-[#ffd8ea] shadow-[0_0_24px_rgba(255,72,146,0.32)]">
      {children}
    </span>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1c1c1c] bg-[#111111] text-[#f5f5f5] transition hover:border-[#ff0066] hover:bg-[#18040d] hover:text-[#ff0066]"
    >
      {children}
    </a>
  );
}

function GalaxyBackdrop({ density = "normal" }: { density?: "normal" | "soft" }) {
  const dotLayer =
    density === "soft"
      ? "pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(circle,rgba(255,255,255,0.62)_0.7px,transparent_1px)] [background-position:0_0,30px_20px] [background-size:34px_34px]"
      : "pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(circle,rgba(255,255,255,0.9)_0.8px,transparent_1px)] [background-position:0_0,18px_14px] [background-size:22px_22px]";

  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,54,144,0.16),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(140,88,255,0.16),transparent_20%),radial-gradient(circle_at_50%_70%,rgba(255,0,93,0.08),transparent_34%),linear-gradient(180deg,#140512_0%,#0b0410_48%,#07070b_100%)]" />
      <div className={dotLayer} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_36%_26%,rgba(255,255,255,0.18),transparent_2%),radial-gradient(circle_at_62%_18%,rgba(255,255,255,0.18),transparent_1.6%),radial-gradient(circle_at_73%_36%,rgba(255,255,255,0.14),transparent_1.8%),radial-gradient(circle_at_85%_22%,rgba(255,255,255,0.18),transparent_1.6%)]" />
    </>
  );
}

function CircuitLines() {
  return (
    <>
      <div className="pointer-events-none absolute left-0 top-[18%] h-px w-[54%] bg-[linear-gradient(90deg,rgba(173,80,255,0.05),rgba(190,92,255,0.95),rgba(255,255,255,0.3),transparent)]" />
      <span className="pointer-events-none absolute left-[37%] top-[18%] h-2 w-2 -translate-y-1/2 rounded-full bg-[#d98cff] shadow-[0_0_14px_rgba(217,140,255,0.85)]" />

      <div className="pointer-events-none absolute right-0 top-[12%] h-px w-[28%] bg-[linear-gradient(90deg,transparent,rgba(255,79,160,0.5),rgba(255,79,160,0.95))]" />
      <div className="pointer-events-none absolute right-[16%] top-[12%] h-[16%] w-px bg-[linear-gradient(180deg,rgba(255,79,160,0.95),rgba(255,79,160,0.25),transparent)]" />

      <div className="pointer-events-none absolute right-0 top-[27%] h-px w-[34%] bg-[linear-gradient(90deg,transparent,rgba(255,65,146,0.35),rgba(255,65,146,0.95))]" />
      <span className="pointer-events-none absolute right-[26%] top-[27%] h-2 w-2 -translate-y-1/2 rounded-full bg-[#ff5aa7] shadow-[0_0_12px_rgba(255,90,167,0.8)]" />

      <div className="pointer-events-none absolute right-[8%] top-[42%] h-px w-[18%] bg-[linear-gradient(90deg,transparent,rgba(255,65,146,0.2),rgba(255,65,146,0.8))]" />
      <span className="pointer-events-none absolute right-[21%] top-[42%] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#ff7fbd]" />
    </>
  );
}

function CodeComet() {
  return (
    <div className="pointer-events-none absolute left-[38%] top-[17%] z-[6] hidden md:block">
      <div className="code-comet relative flex items-center gap-3">
        <div className="h-px w-32 bg-[linear-gradient(90deg,rgba(191,107,255,0),rgba(191,107,255,0.7),rgba(255,255,255,0.95))]" />
        <div className="rounded-full border border-white/15 bg-[#14071a]/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#ffd6ee] shadow-[0_0_22px_rgba(255,96,176,0.22)]">
          {'</>'}
        </div>
      </div>
    </div>
  );
}
  
