"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Sparkles,
  Palette,
  Code2,
  Rocket,
  Gauge,
  Wrench,
  MousePointerClick,
  Lightbulb,
  PenTool,
  TestTube,
  Zap,
  MessageSquare,
  Clock,
  Shield,
  Globe,
  CheckCircle2,
  Quote,
  ArrowUpRight,
  Play
} from "lucide-react"
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useRef } from "react"

// ============================================
// ANIMATION VARIANTS
// ============================================

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 }
  }
}

// ============================================
// BACKGROUND COMPONENTS
// ============================================

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient Orbs */}
      <div className="absolute top-0 -left-40 w-[600px] h-[600px] bg-gradient-to-r from-primary/30 to-purple-500/20 rounded-full blur-3xl opacity-50 dark:opacity-30" />
      <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-gradient-to-l from-blue-500/30 to-cyan-500/20 rounded-full blur-3xl opacity-40 dark:opacity-20" />
      <div className="absolute -bottom-40 left-1/3 w-[400px] h-[400px] bg-gradient-to-t from-pink-500/20 to-purple-500/20 rounded-full blur-3xl opacity-30 dark:opacity-15" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40 dark:opacity-20" />

      {/* Radial fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
    </div>
  )
}

function FloatingElement({ children, delay = 0, duration = 6, className = "" }: {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-10, 10, -10],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

function CursorGlow() {
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const springConfig = { damping: 30, stiffness: 200 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [cursorX, cursorY])

  return (
    <motion.div
      className="fixed w-[500px] h-[500px] rounded-full pointer-events-none z-0 hidden lg:block"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-50%",
        background: "radial-gradient(circle, hsl(var(--primary) / 0.06) 0%, transparent 70%)",
      }}
    />
  )
}

// ============================================
// SECTION HEADER COMPONENT
// ============================================

function SectionHeader({
  badge,
  title,
  description,
  center = true
}: {
  badge: string
  title: string
  description: string
  center?: boolean
}) {
  return (
    <motion.div
      className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-16`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <motion.span
        variants={fadeInUp}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
      >
        <Sparkles className="w-3.5 h-3.5" />
        {badge}
      </motion.span>
      <motion.h2
        variants={fadeInUp}
        className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
      >
        {title}
      </motion.h2>
      <motion.p
        variants={fadeInUp}
        className="text-lg text-muted-foreground leading-relaxed"
      >
        {description}
      </motion.p>
    </motion.div>
  )
}

// ============================================
// HERO SECTION
// ============================================

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <HeroBackground />
      <CursorGlow />

      {/* Floating decorative elements */}
      <FloatingElement
        delay={0}
        duration={8}
        className="absolute top-32 left-[10%] hidden lg:block"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
          <Code2 className="w-7 h-7 text-primary" />
        </div>
      </FloatingElement>

      <FloatingElement
        delay={2}
        duration={7}
        className="absolute top-48 right-[12%] hidden lg:block"
      >
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
          <Palette className="w-6 h-6 text-blue-500" />
        </div>
      </FloatingElement>

      <FloatingElement
        delay={1}
        duration={9}
        className="absolute bottom-32 left-[15%] hidden lg:block"
      >
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
          <Rocket className="w-5 h-5 text-pink-500" />
        </div>
      </FloatingElement>

      <FloatingElement
        delay={1.5}
        duration={6}
        className="absolute bottom-40 right-[18%] hidden lg:block"
      >
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
          <Gauge className="w-6 h-6 text-green-500" />
        </div>
      </FloatingElement>

      <div className="container relative z-10 py-20 md:py-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              Available for new projects — Let's create something exceptional
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block"
            >
              We Design & Build
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="block gradient-text"
            >
              Websites That Convert
            </motion.span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            A design-focused web agency helping startups and growing businesses
            craft stunning, high-performance websites that drive real results.
            From strategy to launch — we handle it all.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                size="lg"
                className="h-14 px-8 text-base rounded-full gradient-bg hover:opacity-90 shadow-lg shadow-primary/25 shine group"
                asChild
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Book a Free Call
                  <motion.span
                    className="inline-flex"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </Link>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-base rounded-full border-2 hover:bg-muted/50 backdrop-blur-sm group"
                asChild
              >
                <Link href="/portfolio" className="flex items-center gap-2">
                  <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  View Our Work
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>50+ Projects Delivered</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>100% Client Satisfaction</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>5★ Average Rating</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-primary"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

// ===========================================
// SERVICES SECTION
// ============================================

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered interfaces that are intuitive, beautiful, and designed to convert visitors into customers.",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: PenTool,
    title: "Web Design",
    description: "Stunning, modern website designs that reflect your brand identity and stand out in your industry.",
    color: "from-purple-500 to-indigo-500"
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Clean, scalable code built with modern technologies like Next.js, React, and TypeScript for optimal performance.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Rocket,
    title: "SaaS & Startup Websites",
    description: "Launch-ready websites tailored for startups and SaaS companies looking to make a strong first impression.",
    color: "from-orange-500 to-amber-500"
  },
  {
    icon: Gauge,
    title: "Performance & SEO",
    description: "Blazing-fast load times, Core Web Vitals optimization, and SEO best practices to help you rank higher.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Ongoing support, updates, and improvements to keep your website secure, fast, and up-to-date.",
    color: "from-slate-500 to-zinc-500"
  }
]

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const Icon = service.icon

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group relative p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
    >
      {/* Gradient hover effect */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>

      <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
        {service.title}
      </h3>

      <p className="text-muted-foreground leading-relaxed">
        {service.description}
      </p>

      <div className="mt-5 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        <span>Learn more</span>
        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  )
}

function ServicesSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeader
          badge="What We Do"
          title="Services Built for Growth"
          description="From concept to launch, we provide end-to-end web solutions designed to help your business thrive in the digital landscape."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ============================================
// PROCESS SECTION
// ============================================

const processSteps = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Discovery & Strategy",
    description: "We start by understanding your goals, audience, and competition. A clear strategy ensures we're building something that truly works for your business."
  },
  {
    step: "02",
    icon: PenTool,
    title: "Design & Prototyping",
    description: "Our designers create stunning, conversion-focused mockups. You'll see your vision come to life before we write a single line of code."
  },
  {
    step: "03",
    icon: TestTube,
    title: "Development & Testing",
    description: "We build your site with clean, maintainable code and rigorously test across all devices and browsers for a flawless user experience."
  },
  {
    step: "04",
    icon: Zap,
    title: "Launch & Support",
    description: "We handle the launch, monitor performance, and provide ongoing support to ensure your website continues to perform at its best."
  }
]

function ProcessSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <SectionHeader
          badge="How We Work"
          title="A Proven Process for Success"
          description="Our streamlined approach ensures every project is delivered on time, on budget, and exceeds expectations."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`inline-block p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 ${isEven ? 'md:ml-auto' : 'md:mr-auto'
                      }`}>
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-primary uppercase tracking-wider">Step {step.step}</span>
                          <h3 className="text-xl font-semibold">{step.title}</h3>
                        </div>
                      </div>
                      <p className={`text-muted-foreground leading-relaxed max-w-md ${isEven ? 'md:ml-auto' : ''}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />

                  {/* Spacer for alignment */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// FEATURED PROJECTS SECTION
// ============================================


const projects = [
  {
    category: "Web Design",
    year: "2024",
    title: "E-Commerce Platform",
    description: "A modern, fully responsive e-commerce platform with real-time inventory management and seamless checkout experience.",
    tags: ["React", "Node.js", "Stripe", "MongoDB"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
  },
  {
    category: "Mobile App",
    year: "2023",
    title: "Fitness Tracking",
    description: "Cross-platform mobile application for tracking workouts, nutrition, and wellness goals with AI-powered insights.",
    tags: ["React Native", "Firebase", "TensorFlow"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
  },
  {
    category: "Brand Identity",
    year: "2024",
    title: "Tech Startup Rebrand",
    description: "Complete brand identity redesign including logo, color palette, typography system, and design guidelines.",
    tags: ["Figma", "Illustrator", "Branding"],
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80"
  }
];
function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  return (
    <div className="group relative">
      {/* Card container with gradient border effect */}
      <div className="relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 transition-all duration-500 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-black/50">

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 via-purple-50/0 to-pink-50/0 dark:from-blue-950/0 dark:via-purple-950/0 dark:to-pink-950/0 group-hover:from-blue-50/30 group-hover:via-purple-50/20 group-hover:to-pink-50/30 dark:group-hover:from-blue-950/30 dark:group-hover:via-purple-950/20 dark:group-hover:to-pink-950/30 transition-all duration-500 pointer-events-none" />

        {/* Image container */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Index number overlay */}
          <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm flex items-center justify-center shadow-lg">
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
        </div>

        {/* Content section */}
        <div className="relative p-6 space-y-4">
          {/* Category and year */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600 dark:text-gray-400 font-medium">{project.category}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700" />
            <span className="text-gray-400 dark:text-gray-500">{project.year}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Arrow button */}
          <div className="pt-4">
            <button className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              View Project
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
    </div>
  );
}


function ProjectsSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeader
          badge="Our Work"
          title="Selected Projects"
          description="A curated selection of our recent work. Each project showcases our commitment to quality and attention to detail."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Button variant="outline" size="lg" className="rounded-full group" asChild>
            <Link href="/portfolio">
              View All Projects
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

// ============================================
// WHY CHOOSE US SECTION
// ============================================

const whyChooseUs = [
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description: "Regular updates, transparent processes, and a dedicated point of contact throughout your project."
  },
  {
    icon: Code2,
    title: "Clean & Scalable Code",
    description: "Maintainable codebase built with best practices, making future updates and scaling effortless."
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We respect deadlines. Your project will be delivered on schedule without compromising quality."
  },
  {
    icon: Gauge,
    title: "Performance-First",
    description: "Every site we build is optimized for speed, accessibility, and search engine visibility."
  },
  {
    icon: Globe,
    title: "Timezone-Friendly",
    description: "Overlapping hours with US/EU clients for real-time collaboration when you need it most."
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Security best practices and reliable hosting recommendations to keep your site safe."
  }
]

function WhyChooseUsSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <SectionHeader
          badge="Why Us"
          title="Built on Trust & Excellence"
          description="We're not just another agency. Here's what sets us apart and why clients choose to work with us."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {whyChooseUs.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="flex gap-4 p-6 rounded-xl bg-card/50 border border-border/30 hover:border-primary/20 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

// ============================================
// TESTIMONIALS SECTION
// ============================================

const testimonials = [
  {
    content: "Working with this team was a game-changer for our startup. They delivered a stunning website that exceeded our expectations, and the attention to detail was remarkable. Our conversion rate increased by 40% within the first month.",
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    company: "Lumina AI"
  },
  {
    content: "The best agency we've partnered with in 10 years. Their design process was collaborative, their development was flawless, and they actually listened to our feedback. Highly recommend for any serious project.",
    name: "James Chen",
    role: "Head of Digital",
    company: "Nexus Ventures"
  },
  {
    content: "Professional, responsive, and incredibly talented. They took our outdated website and transformed it into a modern, high-performing platform. The ROI has been exceptional.",
    name: "Emily Rodriguez",
    role: "Marketing Director",
    company: "GrowthPath"
  }
]

function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeader
          badge="Testimonials"
          title="Trusted by Growing Companies"
          description="Don't just take our word for it. Here's what our clients have to say about working with us."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={fadeInUp}
              className="relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-colors"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ============================================
// FINAL CTA SECTION
// ============================================

function FinalCTASection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 gradient-bg" />
          <div className="absolute inset-0 bg-black/10" />

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Ready to Build Something Exceptional?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10"
            >
              Let's discuss your project and explore how we can help bring your vision to life.
              No pressure, no obligations — just a conversation about your goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="h-14 px-8 text-base rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                  asChild
                >
                  <Link href="/contact">
                    Let's Build Your Website
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  variant="default"
                  className="h-14 px-8 text-base rounded-full border-white/30 text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="mailto:hello@agency.com">
                    hello@agency.com
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================

export default function Home() {
  return (
    <div className="flex flex-col overflow-hidden">
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <ProjectsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FinalCTASection />
    </div>
  )
}
