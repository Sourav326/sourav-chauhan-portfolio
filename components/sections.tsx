import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Mail,
  Map,
  Rocket,
  Server
} from "lucide-react";
import {
  aboutHighlights,
  awsCapabilities,
  journey,
  profile,
  projects,
  responsibilities,
  skillGroups,
  socialLinks,
  stats,
  timeline
} from "@/data/portfolio";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import type { BlogPost } from "@/lib/blogs";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)]" id="home">
      <div className="absolute inset-0">
        <Image
          alt="Modern developer workspace with code and cloud architecture screens"
          className="h-full w-full object-cover"
          fill
          priority
          sizes="100vw"
          src="/images/hero-workspace.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_srgb,var(--background)_88%,transparent)_42%,color-mix(in_srgb,var(--background)_28%,transparent)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_72%,var(--background)_100%)]" />
      </div>

      <div className="container relative grid min-h-[calc(100svh-4rem)] items-center gap-10 pb-24 pt-16 md:grid-cols-[1fr_280px] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="max-w-3xl reveal">
          <p className="eyebrow">{profile.headline}</p>
          <h1 className="mt-5 text-5xl font-black leading-[1.02] tracking-normal text-[var(--foreground)] sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-2xl font-extrabold text-[var(--primary-strong)] sm:text-3xl">
            {profile.title}
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
            5+ Years Experience | Laravel | React.js | Next.js | Node.js | AWS
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-black text-white transition hover:bg-[var(--primary-strong)]"
              href="#projects"
            >
              View Projects
              <ArrowRight size={17} />
            </a>
            <a
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-5 py-3 text-sm font-black transition hover:border-[var(--primary)]"
              download
              href={profile.resume}
            >
              <Download size={17} />
              Download Resume
            </a>
            <a
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-5 py-3 text-sm font-black transition hover:border-[var(--primary)]"
              href="#contact"
            >
              <Mail size={17} />
              Contact Me
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                aria-label={social.label}
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] transition hover:border-[var(--primary)] hover:text-[var(--primary-strong)]"
                href={social.href}
                key={social.label}
              >
                <social.icon size={19} />
              </a>
            ))}
          </div>
        </div>

        <div className="reveal justify-self-center md:justify-self-end">
          <div className="surface relative w-[min(260px,72vw)] overflow-hidden rounded-lg p-3 lg:w-[min(360px,34vw)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[var(--background)]">
              <Image
                alt="Professional portrait placeholder for Sourav Chauhan"
                className="h-full w-full object-cover"
                height={1100}
                priority
                src="/images/profile-photo.svg"
                unoptimized
                width={900}
              />
            </div>
            <div className="absolute bottom-7 left-7 right-7 rounded-md border border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_88%,transparent)] p-4 backdrop-blur">
              <p className="text-sm font-black">{profile.name}</p>
              <p className="mt-1 text-xs font-bold text-[var(--muted)]">Backend depth. Full stack direction.</p>
            </div>
          </div>
        </div>

        <a
          aria-label="Scroll to about section"
          className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 rounded-full border border-[var(--line)] bg-[var(--card)] p-3 text-[var(--muted)] sm:inline-flex"
          href="#about"
        >
          <ArrowDown size={19} />
        </a>
      </div>
    </section>
  );
}

export function StatsSection() {
  return (
    <section className="border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_54%,transparent)] py-8">
      <div className="container grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div className="surface rounded-lg p-5 text-center" key={stat.label}>
            <p className="text-3xl font-black text-[var(--primary-strong)]">{stat.value}</p>
            <p className="mt-1 text-sm font-bold text-[var(--muted)]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          description="A backend-strong engineer growing into product-grade full stack development, cloud delivery, and AI-enabled application design."
          eyebrow="About"
          title="Engineering Depth With A Modern Full Stack Direction"
        />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="surface rounded-lg p-6">
            <p className="text-lg leading-8 text-[var(--muted)]">
              I am a Software Engineer with 5+ years of experience in Laravel and PHP development.
              I have worked on large-scale enterprise and government projects involving complex business
              workflows, APIs, authentication systems, database optimization, and application maintenance.
            </p>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              Currently, I am expanding into React.js, Next.js, Node.js, TypeScript, AWS, and AI
              integrations with the goal of building scalable SaaS products and AI-powered applications.
            </p>
            <div className="mt-6 grid gap-3">
              {aboutHighlights.map((item) => (
                <div className="flex gap-3" key={item}>
                  <CheckCircle2 className="mt-1 shrink-0 text-[var(--primary)]" size={18} />
                  <span className="text-sm font-semibold leading-6 text-[var(--muted)]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {timeline.map((item) => (
              <div className="surface rounded-lg p-5" key={item.title}>
                <p className="eyebrow">{item.year}</p>
                <h3 className="mt-2 text-xl font-black">{item.title}</h3>
                <p className="mt-2 leading-7 text-[var(--muted)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="section border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_46%,transparent)]" id="skills">
      <div className="container">
        <SectionHeading
          description="A practical skill stack built around Laravel delivery, modern frontend growth, APIs, databases, AWS deployment, and AI productivity."
          eyebrow="Skills"
          title="Tools For Building And Shipping Scalable Products"
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <div className="surface rounded-lg p-5" key={group.title}>
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-[var(--primary-strong)]">
                  <group.icon size={21} />
                </span>
                <h3 className="text-xl font-black">{group.title}</h3>
              </div>
              <div className="grid gap-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold">
                      <span>{skill.name}</span>
                      <span className="text-[var(--muted)]">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)]">
                      <div
                        className="h-full rounded-full bg-[linear-gradient(90deg,var(--primary),var(--accent))]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          description="Current Software Engineer responsibilities across backend delivery, application reliability, API design, data work, and deployment ownership."
          eyebrow="Experience"
          title="5+ Years Building Business-Critical Web Applications"
        />
        <div className="surface mx-auto max-w-4xl rounded-lg p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
            <div>
              <p className="eyebrow">Current Role</p>
              <h3 className="mt-2 text-3xl font-black">Software Engineer</h3>
            </div>
            <div className="rounded-md bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] px-4 py-3 text-right">
              <p className="text-2xl font-black text-[var(--primary-strong)]">5+ Years</p>
              <p className="text-sm font-bold text-[var(--muted)]">Professional Experience</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {responsibilities.map((item) => (
              <div className="flex gap-3 rounded-md border border-[var(--line)] p-4" key={item}>
                <CheckCircle2 className="mt-1 shrink-0 text-[var(--primary)]" size={18} />
                <span className="font-semibold text-[var(--muted)]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section className="section border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_46%,transparent)]" id="projects">
      <div className="container">
        <SectionHeading
          description="Project cards focused on applied product thinking, implementation detail, and the technologies used to ship each experience."
          eyebrow="Projects"
          title="Selected Work And Product Directions"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <article className="surface overflow-hidden rounded-lg" key={project.title}>
              <div className="grid aspect-[16/8] place-items-center bg-[linear-gradient(135deg,color-mix(in_srgb,var(--primary)_22%,transparent),color-mix(in_srgb,var(--accent)_22%,transparent))] p-6">
                <div className="w-full rounded-lg border border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_80%,transparent)] p-5 shadow-xl">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-black">0{index + 1}</span>
                    <span className="rounded-full bg-[var(--background)] px-3 py-1 text-xs font-black text-[var(--primary-strong)]">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-black">{project.title}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="leading-7 text-[var(--muted)]">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-black" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-5 grid gap-2">
                  {project.features.map((feature) => (
                    <div className="flex gap-2 text-sm font-semibold text-[var(--muted)]" key={feature}>
                      <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--primary)]" size={16} />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a className="focus-ring inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-4 py-2 text-sm font-black hover:border-[var(--primary)]" href={project.github}>
                    <Github size={16} />
                    GitHub
                  </a>
                  <a className="focus-ring inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-black text-white hover:bg-[var(--primary-strong)]" href={project.live}>
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogsSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="section" id="blogs">
      <div className="container">
        <SectionHeading
          description="Technical writing on Laravel modernization, full stack engineering, AWS deployment, SaaS architecture, and AI-enabled product development."
          eyebrow="Blogs"
          title="Engineering Notes And Practical Articles"
        />
        <div className="mb-6 flex justify-center">
          <a className="focus-ring inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-sm font-black hover:border-[var(--primary)]" href="/admin">
            <BookOpen size={17} />
            Write Blog
          </a>
        </div>
        {posts.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {posts.map((post) => (
              <article className="surface rounded-lg p-6" key={post.id}>
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--muted)]">
                  <Calendar size={16} />
                  {new Date(post.createdAt).toLocaleDateString("en", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                  })}
                </div>
                <h3 className="mt-4 text-2xl font-black">{post.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{post.excerpt}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-black" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <a className="focus-ring mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-black text-white hover:bg-[var(--primary-strong)]" href={`/blog/${post.slug}`}>
                  Read Article
                  <ArrowRight size={16} />
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="surface mx-auto max-w-2xl rounded-lg p-6 text-center">
            <p className="font-bold text-[var(--muted)]">No published blogs yet. Log in to the admin panel and publish your first article.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export function AwsSection() {
  const flow = ["User", "Domain", "Nginx", "Next.js / Node.js", "Database"];

  return (
    <section className="section" id="aws">
      <div className="container">
        <SectionHeading
          description="Deployment experience across EC2, Linux operations, process management, reverse proxies, SSL, and production domain setup."
          eyebrow="AWS & Deployment"
          title="From Local Build To Cloud-Hosted Application"
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="grid gap-3 sm:grid-cols-2">
            {awsCapabilities.map((item) => (
              <div className="surface rounded-lg p-5" key={item.label}>
                <item.icon className="text-[var(--primary-strong)]" size={22} />
                <p className="mt-4 font-black">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="surface rounded-lg p-6">
            <div className="mb-5 flex items-center gap-3">
              <Map className="text-[var(--primary-strong)]" size={24} />
              <h3 className="text-xl font-black">Deployment Architecture</h3>
            </div>
            <div className="grid gap-3">
              {flow.map((step, index) => (
                <div key={step}>
                  <div className="flex items-center gap-3 rounded-md border border-[var(--line)] p-4">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--primary)] text-sm font-black text-white">
                      {index + 1}
                    </span>
                    <span className="font-black">{step}</span>
                  </div>
                  {index < flow.length - 1 ? (
                    <div className="mx-8 h-5 w-px bg-[var(--line)]" aria-hidden="true" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JourneySection() {
  return (
    <section className="section border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_46%,transparent)]" id="journey">
      <div className="container">
        <SectionHeading
          description="A clear roadmap from strong Laravel foundations toward deeper full stack architecture, advanced AWS, system design, and AI-powered products."
          eyebrow="Learning Journey"
          title="Roadmap For The Next Engineering Level"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {journey.map((column) => (
            <div className="surface rounded-lg p-6" key={column.title}>
              <column.icon className="text-[var(--primary-strong)]" size={25} />
              <h3 className="mt-4 text-xl font-black">{column.title}</h3>
              <div className="mt-5 grid gap-3">
                {column.items.map((item) => (
                  <div className="flex items-center gap-3" key={item}>
                    <Rocket className="text-[var(--accent)]" size={17} />
                    <span className="font-semibold text-[var(--muted)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          description="Open to full stack roles, Laravel modernization work, SaaS product teams, and cloud-backed application development."
          eyebrow="Contact"
          title="Let’s Build Reliable Product Systems"
        />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface rounded-lg p-6">
            <Server className="text-[var(--primary-strong)]" size={28} />
            <h3 className="mt-4 text-2xl font-black">Available For Product-Focused Engineering</h3>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              Strongest in Laravel backend engineering, API workflows, database-backed products, AWS
              deployment, and modern full stack development with React and Next.js.
            </p>
            <div className="mt-6 grid gap-3">
              {socialLinks.map((social) => (
                <a className="focus-ring flex items-center gap-3 rounded-md border border-[var(--line)] p-4 font-bold hover:border-[var(--primary)]" href={social.href} key={social.label}>
                  <social.icon size={18} />
                  {social.label === "Email" ? profile.email : social.label}
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
