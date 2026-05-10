"use client"

import Image, { type StaticImageData } from "next/image"
import { useEffect, useEffectEvent, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react"
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  Building2,
  CloudCog,
  Code2,
  Compass,
  Github,
  Globe,
  GraduationCap,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Orbit,
  Shield,
  Sparkles,
  Stars,
  TerminalSquare,
  Twitter,
  Users,
  Workflow,
  Wrench,
} from "lucide-react"
import { cn } from "@/lib/utils"
import sathishImage from "@/sathish.png"

const navigation = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Team", href: "#trainers" },
  { label: "Why SkillSpark", href: "#why-skillspark" },
  { label: "Contact", href: "#contact" },
]

const heroStats = [
  { value: "4", label: "Core technical tracks" },
  { value: "20+", label: "Hands-on labs and builds" },
  { value: "1:1", label: "Mentor-guided support mindset" },
]

const heroSignals = [
  "Red Team Labs",
  "AI Product Workflows",
  "Cloud Delivery Systems",
  "Full Stack Execution",
  "Portfolio-Driven Learning",
  "Mentor Feedback Loops",
]

const programs = [
  {
    title: "Cybersecurity & Ethical Hacking",
    icon: Shield,
    description:
      "Offensive security, web application testing, vulnerability discovery, Linux hardening, and reporting workflows designed for modern red-team foundations.",
    points: ["Beginner to advanced progression", "Attack-defense lab environments", "Certification and portfolio support"],
    metric: "Security labs",
    metricValue: "32",
    accent: "Cyan command",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: BrainCircuit,
    description:
      "Build practical AI systems, machine learning experiments, automation pipelines, and data-driven applications that connect learning to product execution.",
    points: ["Applied model workflows", "Real project implementation", "Data and automation thinking"],
    metric: "Model builds",
    metricValue: "18",
    accent: "Aurora violet",
  },
  {
    title: "DevOps & Cloud Engineering",
    icon: CloudCog,
    description:
      "Learn Linux administration, CI/CD automation, containers, infrastructure workflows, and production-oriented cloud delivery with enterprise discipline.",
    points: ["Pipeline and deployment practice", "Cloud-native tooling exposure", "Operational reliability mindset"],
    metric: "Pipeline flows",
    metricValue: "24",
    accent: "Azure pulse",
  },
  {
    title: "Full Stack Web Development",
    icon: Code2,
    description:
      "Ship polished interfaces, scalable backends, and responsive digital products with a curriculum centered on current frameworks and clean engineering habits.",
    points: ["Frontend and backend depth", "Responsive UI craftsmanship", "Deployment-ready project builds"],
    metric: "Product launches",
    metricValue: "14",
    accent: "Coral spark",
  },
]

type Trainer = {
  name: string
  role: string
  description: string
  initials: string
  image?: StaticImageData
}

const trainers: Trainer[] = [
  {
    name: "Sathish M",
    role: "Cybersecurity Pentester & Security Researcher",
    description:
      "Specialized in penetration testing, vulnerability assessment, web application security, Linux security, and ethical hacking.",
    initials: "SM",
    image: sathishImage,
  },
  {
    name: "Bharani A",
    role: "Cybersecurity Researcher & Pentester",
    description:
      "Focused on cybersecurity operations, ethical hacking methodologies, and advanced security practices.",
    initials: "BA",
  },
  {
    name: "Elangovan P",
    role: "DevOps Engineer & Cloud Specialist",
    description:
      "Experienced in DevOps automation, CI/CD pipelines, Docker, Linux servers, and cloud technologies.",
    initials: "EP",
  },
  {
    name: "Navin K",
    role: "Full Stack Web Development Trainer",
    description:
      "Specialized in frontend and backend web development using modern frameworks and responsive UI design.",
    initials: "NK",
  },
  {
    name: "Shreekanth G K",
    role: "Artificial Intelligence & Machine Learning Trainer",
    description:
      "Focused on AI systems, machine learning models, data-driven applications, and intelligent automation.",
    initials: "SG",
  },
]

const differentiators = [
  {
    title: "Real-world projects",
    description: "Build production-style work instead of stopping at theory or tutorial-only learning.",
    icon: Workflow,
  },
  {
    title: "Industry mentorship",
    description: "Learn with guidance shaped by practitioners who understand real team expectations.",
    icon: Users,
  },
  {
    title: "Practical training",
    description: "Every module is designed to push toward execution, experimentation, and technical confidence.",
    icon: Wrench,
  },
  {
    title: "Hands-on labs",
    description: "Use immersive lab experiences across security, Linux, cloud, and application workflows.",
    icon: TerminalSquare,
  },
  {
    title: "Career-focused learning",
    description: "Projects, communication, and role readiness are aligned with real hiring and freelancing goals.",
    icon: GraduationCap,
  },
  {
    title: "Expert trainers",
    description: "A focused team across cybersecurity, DevOps, web engineering, and artificial intelligence.",
    icon: Building2,
  },
  {
    title: "Startup innovation environment",
    description: "Fast-moving, collaborative, and outcome-driven learning with high standards and real momentum.",
    icon: Sparkles,
  },
]

const testimonials = [
  {
    quote:
      "SkillSpark AI felt like joining a serious product and security learning environment. The projects pushed me to think, communicate, and execute like a professional.",
    name: "Arun Prakash",
    title: "Cybersecurity Learner",
  },
  {
    quote:
      "The DevOps training gave me more than tools. I learned clean workflow habits, infrastructure thinking, and how to present technical work with confidence.",
    name: "Deepika R",
    title: "Cloud & DevOps Trainee",
  },
  {
    quote:
      "The web and AI tracks were polished, current, and practical. It felt closer to a modern startup studio than a traditional training center.",
    name: "Mithun S",
    title: "Full Stack & AI Student",
  },
]

type TiltPanelProps = {
  children: ReactNode
  className?: string
  intensity?: number
}

function TiltPanel({ children, className, intensity = 12 }: TiltPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  const updateTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    const node = panelRef.current
    if (!node) return

    const rect = node.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * intensity * 2
    const rotateX = (0.5 - py) * intensity * 2

    node.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`)
    node.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`)
    node.style.setProperty("--shine-x", `${(px * 100).toFixed(2)}%`)
    node.style.setProperty("--shine-y", `${(py * 100).toFixed(2)}%`)
  }

  const resetTilt = () => {
    const node = panelRef.current
    if (!node) return

    node.style.setProperty("--tilt-x", "0deg")
    node.style.setProperty("--tilt-y", "0deg")
    node.style.setProperty("--shine-x", "50%")
    node.style.setProperty("--shine-y", "50%")
  }

  return (
    <div
      ref={panelRef}
      className={cn("tilt-panel", className)}
      onPointerMove={updateTilt}
      onPointerLeave={resetTilt}
    >
      <div className="tilt-panel__shine" />
      <div className="tilt-panel__inner">{children}</div>
    </div>
  )
}

export function SkillSparkAISite() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorGlowRef = useRef<HTMLDivElement>(null)
  const [hasFinePointer, setHasFinePointer] = useState(false)
  const [activeProgram, setActiveProgram] = useState(0)

  const updatePointerScene = useEffectEvent((clientX: number, clientY: number) => {
    const root = document.documentElement
    root.style.setProperty("--pointer-px", `${(clientX / window.innerWidth) * 100}%`)
    root.style.setProperty("--pointer-py", `${(clientY / window.innerHeight) * 100}%`)
    root.style.setProperty("--pointer-x", `${((clientX / window.innerWidth) - 0.5).toFixed(4)}`)
    root.style.setProperty("--pointer-y", `${((clientY / window.innerHeight) - 0.5).toFixed(4)}`)
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)")
    const syncPointerMode = () => setHasFinePointer(mediaQuery.matches)

    syncPointerMode()
    mediaQuery.addEventListener("change", syncPointerMode)

    return () => mediaQuery.removeEventListener("change", syncPointerMode)
  }, [])

  useEffect(() => {
    if (!hasFinePointer) return

    let animationFrame = 0
    let cursorX = window.innerWidth / 2
    let cursorY = window.innerHeight / 2
    let targetX = cursorX
    let targetY = cursorY

    const render = () => {
      cursorX += (targetX - cursorX) * 0.18
      cursorY += (targetY - cursorY) * 0.18

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`
      }

      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`
      }

      animationFrame = window.requestAnimationFrame(render)
    }

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      updatePointerScene(event.clientX, event.clientY)
    }

    window.addEventListener("pointermove", handleMove, { passive: true })
    animationFrame = window.requestAnimationFrame(render)

    return () => {
      window.removeEventListener("pointermove", handleMove)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [hasFinePointer, updatePointerScene])

  const currentYear = new Date().getFullYear()
  const selectedProgram = programs[activeProgram]
  const SelectedProgramIcon = selectedProgram.icon

  return (
    <main className="skillspark-page">
      {hasFinePointer ? (
        <>
          <div ref={cursorGlowRef} className="cursor-glow" aria-hidden="true" />
          <div ref={cursorRef} className="cursor-dot" aria-hidden="true" />
        </>
      ) : null}

      <div className="page-aurora" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />

      <header className="nav-shell">
        <div className="shell container-shell">
          <a href="#top" className="brandmark">
            <span className="brandmark__icon">
              <Orbit className="h-4 w-4" />
            </span>
            <span>
              <span className="brandmark__title">SkillSpark AI</span>
              <span className="brandmark__subtitle">Enterprise learning studio</span>
            </span>
          </a>

          <nav className="nav-links">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="button button--ghost nav-cta">
            Start a Conversation
          </a>
        </div>
      </header>

      <section id="top" className="hero-section section-shell">
        <div className="shell hero-grid">
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <Stars className="h-4 w-4" />
              Premium technology education for high-agency careers
            </div>

            <h1 className="hero-title">Empowering the Next Generation of Tech Professionals</h1>
            <p className="hero-subtitle">
              Advanced training programs in Cybersecurity, Artificial Intelligence, DevOps, Ethical Hacking, and Web Development.
            </p>

            <div className="hero-actions">
              <a href="#programs" className="button button--primary">
                Explore Programs
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="button button--ghost">
                Contact Us
              </a>
            </div>

            <div className="hero-stats">
              {heroStats.map((item) => (
                <div key={item.label} className="hero-stat reveal">
                  <span className="hero-stat__value">{item.value}</span>
                  <span className="hero-stat__label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-ribbon reveal">
              <div className="hero-ribbon__track">
                {[...heroSignals, ...heroSignals].map((signal, index) => (
                  <span key={`${signal}-${index}`} className="hero-ribbon__item">
                    <span className="hero-ribbon__dot" />
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-scene-wrap reveal">
            <div className="hero-scene">
              <div className="scene-backdrop" />
              <div className="scene-gradient-beam" />
              <div className="scene-orb scene-orb--cyan" />
              <div className="scene-orb scene-orb--violet" />
              <div className="scene-orb scene-orb--coral" />
              <div className="scene-ring scene-ring--one" />
              <div className="scene-ring scene-ring--two" />
              <div className="scene-ring scene-ring--three" />
              <div className="scene-stars" />

              <TiltPanel className="scene-panel scene-panel--core" intensity={9}>
                <div className="scene-panel__badge">SkillSpark AI Platform</div>
                <h3 className="scene-panel__title">Enterprise-grade learning with depth, motion, and mentorship.</h3>
                <div className="scene-panel__grid">
                  <div>
                    <span>Cyber Labs</span>
                    <strong>Attack-defense simulations</strong>
                  </div>
                  <div>
                    <span>AI Systems</span>
                    <strong>Applied model workflows</strong>
                  </div>
                  <div>
                    <span>Cloud Delivery</span>
                    <strong>CI/CD and operations</strong>
                  </div>
                  <div>
                    <span>Product Skills</span>
                    <strong>Portfolio-ready execution</strong>
                  </div>
                </div>
              </TiltPanel>

              <TiltPanel className="scene-card scene-card--left floating-card" intensity={13}>
                <Shield className="h-5 w-5 text-cyan-200" />
                <div>
                  <p>Security Intelligence</p>
                  <span>Live pentest-style workflows</span>
                </div>
              </TiltPanel>

              <TiltPanel className="scene-card scene-card--right floating-card-alt" intensity={13}>
                <BrainCircuit className="h-5 w-5 text-violet-200" />
                <div>
                  <p>Applied AI</p>
                  <span>Intelligent systems and automation</span>
                </div>
              </TiltPanel>

              <TiltPanel className="scene-card scene-card--bottom floating-card" intensity={13}>
                <CloudCog className="h-5 w-5 text-sky-200" />
                <div>
                  <p>DevOps Pipelines</p>
                  <span>Cloud workflows with production thinking</span>
                </div>
              </TiltPanel>

              <TiltPanel className="scene-card scene-card--top floating-card-alt" intensity={13}>
                <Layers3 className="h-5 w-5 text-orange-200" />
                <div>
                  <p>Full Stack Systems</p>
                  <span>Elegant product engineering from UI to deployment</span>
                </div>
              </TiltPanel>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-shell">
        <div className="shell split-layout">
          <div className="section-copy reveal">
            <p className="section-label">About SkillSpark AI</p>
            <h2 className="section-title">A modern technology training company built with startup precision and enterprise polish.</h2>
            <p className="section-body">
              SkillSpark AI is a modern technology training startup focused on practical learning, real-world projects,
              industry mentorship, and career-focused technical education.
            </p>
            <p className="section-body section-body--muted">
              We design learning experiences that feel closer to joining a serious product team than attending a passive
              course. The result is stronger execution, sharper portfolios, and more confidence when entering modern
              tech roles.
            </p>
          </div>

          <div className="about-visual reveal">
            <TiltPanel className="about-stack about-stack--main" intensity={10}>
              <div className="about-stack__content">
                <div className="about-stack__eyebrow">Experience architecture</div>
                <h3>Practical learning systems designed for real technical growth.</h3>
                <p>
                  Cohort rhythm, mentor feedback, lab repetition, and project ownership are woven into a clean,
                  premium learning experience.
                </p>
              </div>
            </TiltPanel>

            <div className="about-constellation" aria-hidden="true">
              <span className="about-node about-node--one" />
              <span className="about-node about-node--two" />
              <span className="about-node about-node--three" />
              <span className="about-node about-node--four" />
            </div>

            <TiltPanel className="about-float about-float--one" intensity={14}>
              <BadgeCheck className="h-5 w-5 text-cyan-200" />
              <div>
                <p>Mentor-led learning</p>
                <span>Feedback, review loops, and guided execution</span>
              </div>
            </TiltPanel>

            <TiltPanel className="about-float about-float--two" intensity={14}>
              <Workflow className="h-5 w-5 text-violet-200" />
              <div>
                <p>Project-first delivery</p>
                <span>Capstones, labs, demos, and portfolio-quality work</span>
              </div>
            </TiltPanel>
          </div>
        </div>
      </section>

      <section id="programs" className="section-shell">
        <div className="shell">
          <div className="section-copy reveal section-copy--narrow">
            <p className="section-label">Programs</p>
            <h2 className="section-title">Four premium learning tracks built for modern tech careers.</h2>
            <p className="section-body section-body--muted">
              Each program is structured with practical progression, contemporary tooling, and premium motion-rich UI
              treatment to match the ambition behind the brand.
            </p>
          </div>

          <div className="program-layout">
            <TiltPanel className="program-spotlight reveal" intensity={10}>
              <div className="program-spotlight__header">
                <div className="program-spotlight__icon">
                  <SelectedProgramIcon className="h-6 w-6" />
                </div>
                <div>
                  <span className="program-spotlight__kicker">Interactive focus</span>
                  <h3>{selectedProgram.title}</h3>
                </div>
              </div>

              <p className="program-spotlight__description">{selectedProgram.description}</p>

              <div className="program-spotlight__stats">
                <div>
                  <span>{selectedProgram.metric}</span>
                  <strong>{selectedProgram.metricValue}</strong>
                </div>
                <div>
                  <span>Experience tone</span>
                  <strong>{selectedProgram.accent}</strong>
                </div>
              </div>

              <div className="program-spotlight__lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <ul className="program-spotlight__list">
                {selectedProgram.points.map((point) => (
                  <li key={point}>
                    <BadgeCheck className="h-4 w-4" />
                    {point}
                  </li>
                ))}
              </ul>
            </TiltPanel>

            <div className="program-grid">
            {programs.map((program, index) => {
              const Icon = program.icon
              return (
                <TiltPanel
                  key={program.title}
                  className={cn(
                    "program-card reveal",
                    index === activeProgram ? "program-card--active" : "",
                    index % 2 === 0 ? "floating-card" : "floating-card-alt",
                  )}
                  intensity={14}
                >
                  <button
                    type="button"
                    className="program-card__button"
                    onMouseEnter={() => setActiveProgram(index)}
                    onFocus={() => setActiveProgram(index)}
                    onClick={() => setActiveProgram(index)}
                    aria-pressed={index === activeProgram}
                  >
                  <div className="program-card__icon">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="program-card__eyebrow">
                    <span>{program.accent}</span>
                    <Compass className="h-4 w-4" />
                  </div>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <ul>
                    {program.points.map((point) => (
                      <li key={point}>
                        <span className="dot" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  </button>
                </TiltPanel>
              )
            })}
            </div>
          </div>
        </div>
      </section>

      <section id="trainers" className="section-shell">
        <div className="shell">
          <div className="section-copy reveal section-copy--narrow">
            <p className="section-label">Trainers</p>
            <h2 className="section-title">A focused team across cybersecurity, cloud, web engineering, and AI systems.</h2>
          </div>

          <div className="trainer-grid">
            {trainers.map((trainer, index) => (
              <TiltPanel key={trainer.name} className={cn("trainer-card reveal", index % 2 === 0 ? "floating-card" : "floating-card-alt")} intensity={12}>
                <div className="trainer-card__media">
                  {trainer.image ? (
                    <Image src={trainer.image} alt={trainer.name} fill className="trainer-card__image" />
                  ) : (
                    <div className="trainer-card__placeholder">
                      <div className="trainer-card__mesh" />
                      <span>{trainer.initials}</span>
                    </div>
                  )}
                </div>

                <div className="trainer-card__content">
                  <div>
                    <h3>{trainer.name}</h3>
                    <p className="trainer-card__role">{trainer.role}</p>
                  </div>
                  <p className="trainer-card__description">{trainer.description}</p>
                  <div className="social-row">
                    {[Linkedin, Github, Twitter].map((Icon, socialIndex) => (
                      <a key={`${trainer.name}-${socialIndex}`} href="#contact" aria-label={`${trainer.name} social`}>
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </TiltPanel>
            ))}
          </div>
        </div>
      </section>

      <section id="why-skillspark" className="section-shell">
        <div className="shell">
          <div className="section-copy reveal section-copy--narrow">
            <p className="section-label">Why Choose SkillSpark AI</p>
            <h2 className="section-title">The training experience is built to feel modern, rigorous, and professionally aligned.</h2>
          </div>

          <div className="feature-grid">
            {differentiators.map((item, index) => {
              const Icon = item.icon
              return (
                <TiltPanel key={item.title} className={cn("feature-card reveal", index % 2 === 0 ? "floating-card" : "floating-card-alt")} intensity={12}>
                  <div className="feature-card__icon">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </TiltPanel>
              )
            })}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-shell">
        <div className="shell">
          <div className="section-copy reveal section-copy--narrow">
            <p className="section-label">Testimonials</p>
            <h2 className="section-title">The experience is remembered for its quality, clarity, and real-world usefulness.</h2>
          </div>

          <div className="testimonial-grid">
            {testimonials.map((item, index) => (
              <TiltPanel key={item.name} className={cn("testimonial-card reveal", index % 2 === 0 ? "floating-card" : "floating-card-alt")} intensity={10}>
                <div className="testimonial-stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Sparkles key={star} className="h-4 w-4" />
                  ))}
                </div>
                <p className="testimonial-quote">“{item.quote}”</p>
                <div className="testimonial-meta">
                  <strong>{item.name}</strong>
                  <span>{item.title}</span>
                </div>
              </TiltPanel>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell">
        <div className="shell contact-grid">
          <TiltPanel className="contact-panel reveal" intensity={8}>
            <p className="section-label">Contact</p>
            <h2 className="section-title">Let’s build the right path for your next technical leap.</h2>
            <p className="section-body section-body--muted">
              Reach out for program details, batch timing, mentorship guidance, or structured learning recommendations.
            </p>

            <div className="contact-list">
              <a href="mailto:hello@skillsparkai.com" className="contact-row">
                <Mail className="h-5 w-5" />
                hello@skillsparkai.com
              </a>
              <a href="https://wa.me/?text=Hello%20SkillSpark%20AI" className="contact-row">
                <MessageCircle className="h-5 w-5" />
                WhatsApp Connect
              </a>
              <div className="contact-row">
                <MapPin className="h-5 w-5" />
                Chennai, India
              </div>
            </div>

            <div className="social-row social-row--large">
              {[Linkedin, Instagram, Twitter, Globe].map((Icon, index) => (
                <a key={index} href="#top" aria-label="social link">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </TiltPanel>

          <TiltPanel className="contact-form reveal floating-card" intensity={8}>
            <div className="contact-form__grid">
              <label>
                <span>Full Name</span>
                <input type="text" placeholder="Your name" />
              </label>
              <label>
                <span>Email</span>
                <input type="email" placeholder="you@example.com" />
              </label>
              <label className="contact-form__wide">
                <span>Program Interest</span>
                <input type="text" placeholder="Cybersecurity, AI, DevOps, Web Development..." />
              </label>
              <label className="contact-form__wide">
                <span>Message</span>
                <textarea placeholder="Tell us about your goals, background, or what you want to build next." />
              </label>
            </div>

            <div className="contact-form__footer">
              <p>We’ll help you choose a practical, career-aligned learning path.</p>
              <a href="mailto:hello@skillsparkai.com" className="button button--primary">
                Send Inquiry
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </TiltPanel>
        </div>
      </section>

      <footer className="footer-shell">
        <div className="shell footer-layout">
          <div className="footer-brand">
            <a href="#top" className="brandmark">
              <span className="brandmark__icon">
                <Orbit className="h-4 w-4" />
              </span>
              <span>
                <span className="brandmark__title">SkillSpark AI</span>
                <span className="brandmark__subtitle">Premium technology training company</span>
              </span>
            </a>
          </div>

          <div className="footer-links">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <p className="footer-copy">Copyright {currentYear} SkillSpark AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
