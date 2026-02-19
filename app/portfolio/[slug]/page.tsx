"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
    ArrowRight,
    ArrowLeft,
    ArrowUpRight,
    Calendar,
    Building2,
    Briefcase,
    Users,
    Clock,
    CheckCircle2,
    Zap,
    TrendingUp,
    Target,
    Lightbulb,
    Code2,
    Palette,
    Gauge,
    Shield,
    Smartphone
} from "lucide-react"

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

const imageReveal = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8 }
    }
}

// ============================================
// TYPES
// ============================================

interface NavProject {
    slug: string
    title: string
}

interface Project {
    title: string
    tagline: string
    tags: string[]
    heroImage: string
    client: string
    industry: string
    services: string[]
    timeline: string
    role: string
    year: string
    overview: string
    challenge: {
        title: string
        description: string
        points: string[]
    }
    solution: {
        title: string
        description: string
        strategy: string
        design: string
        development: string
    }
    designProcess: {
        wireframes: string
        ui: string
        designSystem: string
    }
    technologies: string[]
    techDetails: {
        performance: string
        responsive: string
        accessibility: string
        scalability: string
    }
    results: {
        value: string
        label: string
        description: string
    }[]
    learnings: string[]
    nextProject: NavProject | null
    prevProject: NavProject | null
}

// ============================================
// PROJECT DATA
// ============================================

const projects: Record<string, Project> = {
    "finova-dashboard": {
        title: "Finova Dashboard",
        tagline: "Redesigning a SaaS platform to improve onboarding and conversions",
        tags: ["SaaS", "UI/UX Design", "Web Development"],
        heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80",
        client: "Finova Technologies",
        industry: "Financial Technology",
        services: ["UI/UX Design", "Frontend Development", "Design System"],
        timeline: "8 weeks",
        role: "Lead Design & Development Partner",
        year: "2024",
        overview: "Finova is a B2B financial analytics platform used by over 500 companies to track revenue, manage forecasts, and visualize financial data. Despite strong product-market fit, their legacy dashboard was causing friction — new users struggled with complex interfaces, and the onboarding drop-off rate was alarmingly high.",
        challenge: {
            title: "The Challenge",
            description: "Finova had a powerful product, but it was becoming harder to use. The dashboard had grown organically over 4 years, accumulating features without a cohesive design system. New users were overwhelmed by the sheer amount of data presented on first login, leading to a 45% drop-off during onboarding. The team needed a complete UX overhaul without disrupting existing power users.",
            points: [
                "45% of new users abandoned the platform during onboarding",
                "No consistent design language — 3 different button styles, 5 chart types",
                "Mobile experience was unusable (80% of users accessed via desktop only)",
                "Support tickets related to 'finding features' increased 30% year-over-year"
            ]
        },
        solution: {
            title: "The Solution",
            description: "We took a phased approach: first understanding the existing user base through interviews and analytics, then redesigning the core experience while building a scalable design system for future growth.",
            strategy: "Before touching a single pixel, we spent two weeks interviewing 12 power users and analyzing session recordings. We identified the 5 most-used features and mapped the ideal first-30-minutes experience for new users.",
            design: "We introduced a progressive disclosure model — showing essential data first and revealing complexity as users needed it. The new dashboard uses a card-based layout that adapts to user preferences, with a guided onboarding flow that highlights key features.",
            development: "Built with React and TypeScript, the new frontend is componentized for reusability. We implemented code-splitting to improve initial load times and integrated Storybook for consistent component documentation."
        },
        designProcess: {
            wireframes: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1200&q=80",
            ui: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
            designSystem: "https://images.unsplash.com/photo-1545235617-7a424c1a60cc?w=1200&q=80"
        },
        technologies: ["React", "TypeScript", "Tailwind CSS", "Storybook", "Recharts", "React Query"],
        techDetails: {
            performance: "Reduced initial bundle size by 40% through code-splitting and lazy loading. Lighthouse performance score improved from 62 to 94.",
            responsive: "Designed a fully responsive experience — mobile usage increased from 5% to 28% post-launch.",
            accessibility: "Achieved WCAG 2.1 AA compliance. Added keyboard navigation, screen reader support, and high-contrast mode.",
            scalability: "Built a component library with 45+ reusable components, reducing development time for new features by 50%."
        },
        results: [
            { value: "+60%", label: "Faster Onboarding", description: "New users now complete onboarding 60% faster" },
            { value: "-35%", label: "Support Tickets", description: "Reduced 'finding features' related tickets" },
            { value: "94", label: "Lighthouse Score", description: "Up from 62 — significant performance gains" },
            { value: "+28%", label: "Mobile Usage", description: "From 5% mobile usage to 28% post-redesign" }
        ],
        learnings: [
            "Progressive disclosure is essential for complex products — show just enough to be useful, with paths to more.",
            "Design systems pay for themselves quickly. The upfront investment saved weeks in later phases.",
            "Involving power users early prevented the redesign from alienating the core user base."
        ],
        nextProject: {
            slug: "bloom-ecommerce",
            title: "Bloom E-Commerce"
        },
        prevProject: null
    },
    "bloom-ecommerce": {
        title: "Bloom E-Commerce",
        tagline: "Building a high-converting online store for a sustainable fashion brand",
        tags: ["E-Commerce", "Web Development", "Branding"],
        heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80",
        client: "Bloom Fashion Co.",
        industry: "Fashion & Retail",
        services: ["Web Design", "E-Commerce Development", "SEO Optimization"],
        timeline: "10 weeks",
        role: "Design & Development Agency",
        year: "2024",
        overview: "Bloom is a sustainable fashion brand targeting environmentally-conscious consumers in Europe and North America. They came to us with an outdated Shopify theme that didn't reflect their premium brand positioning and was underperforming in conversions.",
        challenge: {
            title: "The Challenge",
            description: "Bloom's existing website was generic and didn't communicate their sustainability story. The checkout flow was clunky, leading to a 68% cart abandonment rate — well above industry average. They needed a complete redesign that would elevate their brand and improve conversions.",
            points: [
                "68% cart abandonment rate (industry average: 55%)",
                "Brand story was buried — sustainability messaging wasn't prominent",
                "Slow page load times (7+ seconds on mobile)",
                "Limited product visualization — no lifestyle imagery"
            ]
        },
        solution: {
            title: "The Solution",
            description: "We designed a custom e-commerce experience from scratch, focusing on storytelling, speed, and a frictionless checkout process.",
            strategy: "We positioned sustainability as a core differentiator, weaving it throughout the shopping experience rather than relegating it to an 'About' page. Every product page tells the story of where materials come from.",
            design: "The design uses generous whitespace, warm earth tones, and large lifestyle photography to create a premium feel. We simplified the navigation to just 4 main categories and added a sticky 'Add to Cart' bar on mobile.",
            development: "Built on Next.js with headless Shopify, the new site loads in under 2 seconds. We implemented Stripe for payments, added Apple Pay and Google Pay, and created a one-page checkout flow."
        },
        designProcess: {
            wireframes: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
            ui: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
            designSystem: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80"
        },
        technologies: ["Next.js", "Shopify Headless", "Stripe", "Tailwind CSS", "Sanity CMS", "Vercel"],
        techDetails: {
            performance: "Page load time reduced from 7.2s to 1.8s. Lighthouse score improved to 96.",
            responsive: "Mobile-first design with sticky add-to-cart, simplified filters, and swipe-friendly galleries.",
            accessibility: "Full keyboard navigation, alt text on all images, color contrast compliance.",
            scalability: "Sanity CMS allows the team to manage products and blog content without developer help."
        },
        results: [
            { value: "+45%", label: "Conversion Rate", description: "From 1.2% to 1.74% — significant revenue impact" },
            { value: "-42%", label: "Cart Abandonment", description: "Streamlined checkout reduced drop-offs" },
            { value: "96", label: "Lighthouse Score", description: "Near-perfect performance metrics" },
            { value: "+180%", label: "Mobile Revenue", description: "Mobile now accounts for 60% of sales" }
        ],
        learnings: [
            "Storytelling in e-commerce isn't optional — Bloom's sustainability narrative became a key conversion driver.",
            "One-page checkout can dramatically reduce abandonment when done right.",
            "Investing in real photography (vs. stock) makes a measurable difference in perception."
        ],
        nextProject: {
            slug: "nexus-health",
            title: "Nexus Health"
        },
        prevProject: {
            slug: "finova-dashboard",
            title: "Finova Dashboard"
        }
    },
    "nexus-health": {
        title: "Nexus Health",
        tagline: "Designing a patient-centric healthcare platform with telehealth integration",
        tags: ["Healthcare", "UI/UX Design", "Web Application"],
        heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1600&q=80",
        client: "Nexus Healthcare Solutions",
        industry: "Healthcare & Telemedicine",
        services: ["UI/UX Design", "Web Application", "User Research"],
        timeline: "12 weeks",
        role: "UX Design Partner",
        year: "2023",
        overview: "Nexus is a healthcare startup building a platform to connect patients with specialists for virtual consultations. They had a working MVP but needed a complete UX overhaul to improve patient trust and reduce no-show rates for telehealth appointments.",
        challenge: {
            title: "The Challenge",
            description: "The existing platform felt clinical and cold — patients didn't trust it for sensitive health consultations. The appointment booking flow was confusing, leading to a 25% no-show rate. The platform also lacked accessibility features, excluding patients with disabilities.",
            points: [
                "25% no-show rate for telehealth appointments",
                "Low NPS score (18) indicating trust issues",
                "Accessibility non-compliant — excluding many potential users",
                "Complex booking flow with 7+ steps"
            ]
        },
        solution: {
            title: "The Solution",
            description: "We redesigned the platform with empathy at the core — creating a warm, trustworthy experience that guides patients through every step of their healthcare journey.",
            strategy: "We conducted user research with 20 patients to understand their fears and frustrations. The key insight: patients wanted to feel 'cared for' before their appointment, not just 'processed.'",
            design: "We introduced warm colors, rounded shapes, and friendly illustrations. Doctor profiles now include video introductions. The booking flow was reduced to 3 steps with clear progress indicators.",
            development: "Integrated with existing backend APIs, we built a responsive React frontend. Added real-time availability updates, automated reminder SMS, and calendar integration."
        },
        designProcess: {
            wireframes: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80",
            ui: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1200&q=80",
            designSystem: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&q=80"
        },
        technologies: ["React", "TypeScript", "Node.js", "Twilio", "Google Calendar API", "HIPAA Compliance"],
        techDetails: {
            performance: "Optimized for low-bandwidth connections — critical for patients in rural areas.",
            responsive: "Tested on 15+ device types including tablets commonly used in clinic waiting rooms.",
            accessibility: "WCAG 2.1 AA compliant with screen reader support, high contrast mode, and large touch targets.",
            scalability: "Designed to handle 10x current load as Nexus expands to new regions."
        },
        results: [
            { value: "-60%", label: "No-Show Rate", description: "From 25% to 10% with automated reminders" },
            { value: "4.8★", label: "App Store Rating", description: "Up from 3.2 stars pre-redesign" },
            { value: "+45", label: "NPS Score", description: "From 18 to 63 — patients now actively recommend" },
            { value: "100%", label: "WCAG Compliant", description: "Full accessibility for all patients" }
        ],
        learnings: [
            "In healthcare, trust is built through small details — doctor video intros made a huge difference.",
            "Accessibility isn't just compliance — it's about serving all patients with dignity.",
            "Automated reminders are table stakes for reducing no-shows in telehealth."
        ],
        nextProject: null,
        prevProject: {
            slug: "bloom-ecommerce",
            title: "Bloom E-Commerce"
        }
    }
}

// ============================================
// SECTION COMPONENTS
// ============================================

function HeroSection({ project }: { project: Project }) {
    return (
        <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
            <div className="container">
                {/* Back link */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Portfolio
                    </Link>
                </motion.div>

                {/* Content */}
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex flex-wrap gap-2 mb-4"
                    >
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
                    >
                        {project.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl md:text-2xl text-muted-foreground"
                    >
                        {project.tagline}
                    </motion.p>
                </div>

                {/* Hero Image */}
                <motion.div
                    variants={imageReveal}
                    initial="hidden"
                    animate="visible"
                    className="mt-12 rounded-2xl overflow-hidden border border-border/50"
                >
                    <img
                        src={project.heroImage}
                        alt={project.title}
                        className="w-full h-[400px] md:h-[500px] object-cover"
                    />
                </motion.div>
            </div>
        </section>
    )
}

function ProjectOverview({ project }: { project: Project }) {
    const details = [
        { icon: Building2, label: "Client", value: project.client },
        { icon: Briefcase, label: "Industry", value: project.industry },
        { icon: Palette, label: "Services", value: project.services.join(", ") },
        { icon: Clock, label: "Timeline", value: project.timeline },
        { icon: Users, label: "Role", value: project.role },
        { icon: Calendar, label: "Year", value: project.year }
    ]

    return (
        <section className="py-16 md:py-24 border-b border-border/50">
            <div className="container">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Details */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="lg:col-span-1"
                    >
                        <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-6">
                            Project Details
                        </h2>
                        <div className="space-y-4">
                            {details.map((detail) => {
                                const Icon = detail.icon
                                return (
                                    <motion.div
                                        key={detail.label}
                                        variants={fadeInUp}
                                        className="flex items-start gap-3"
                                    >
                                        <Icon className="w-5 h-5 text-muted-foreground mt-0.5" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">{detail.label}</p>
                                            <p className="font-medium">{detail.value}</p>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </motion.div>

                    {/* Overview */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2"
                    >
                        <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-6">
                            Overview
                        </h2>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            {project.overview}
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

function ChallengeSection({ project }: { project: Project }) {
    return (
        <section className="py-16 md:py-24">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">{project.challenge.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                        {project.challenge.description}
                    </p>

                    <ul className="space-y-4">
                        {project.challenge.points.map((point, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-3"
                            >
                                <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-destructive text-sm font-bold">!</span>
                                </div>
                                <span className="text-muted-foreground">{point}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    )
}

function SolutionSection({ project }: { project: Project }) {
    const approaches = [
        { icon: Target, title: "Strategy", content: project.solution.strategy },
        { icon: Palette, title: "Design", content: project.solution.design },
        { icon: Code2, title: "Development", content: project.solution.development }
    ]

    return (
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">{project.solution.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        {project.solution.description}
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-3 gap-6"
                >
                    {approaches.map((approach) => {
                        const Icon = approach.icon
                        return (
                            <motion.div
                                key={approach.title}
                                variants={fadeInUp}
                                className="p-6 rounded-xl bg-card border border-border/50"
                            >
                                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{approach.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{approach.content}</p>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}

function DesignProcessSection({ project }: { project: Project }) {
    const stages = [
        { title: "Wireframes & Information Architecture", image: project.designProcess.wireframes, description: "Low-fidelity wireframes helped us validate the structure before investing in visual design." },
        { title: "UI Design & Visual Direction", image: project.designProcess.ui, description: "High-fidelity mockups brought the experience to life with refined typography, color, and spacing." },
        { title: "Design System & Components", image: project.designProcess.designSystem, description: "A scalable component library ensures consistency and speeds up future development." }
    ]

    return (
        <section className="py-16 md:py-24">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Design Process</h2>
                    <p className="text-lg text-muted-foreground">
                        From research to final designs, here's how we approached the visual experience.
                    </p>
                </motion.div>

                <div className="space-y-16">
                    {stages.map((stage, index) => (
                        <motion.div
                            key={stage.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="grid lg:grid-cols-2 gap-8 items-center"
                        >
                            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                                <span className="text-sm font-medium text-primary uppercase tracking-wider">
                                    Step {index + 1}
                                </span>
                                <h3 className="text-2xl font-semibold mt-2 mb-4">{stage.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{stage.description}</p>
                            </div>
                            <motion.div
                                variants={imageReveal}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className={`rounded-xl overflow-hidden border border-border/50 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                            >
                                <img
                                    src={stage.image}
                                    alt={stage.title}
                                    className="w-full h-64 md:h-80 object-cover"
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function TechSection({ project }: { project: Project }) {
    const techDetails = [
        { icon: Gauge, title: "Performance", content: project.techDetails.performance },
        { icon: Smartphone, title: "Responsive", content: project.techDetails.responsive },
        { icon: Shield, title: "Accessibility", content: project.techDetails.accessibility },
        { icon: Zap, title: "Scalability", content: project.techDetails.scalability }
    ]

    return (
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Development & Implementation</h2>
                    <p className="text-lg text-muted-foreground mb-6">
                        Built with modern technologies for performance, maintainability, and scale.
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-2 text-sm font-medium bg-card border border-border/50 rounded-full"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 gap-6"
                >
                    {techDetails.map((detail) => {
                        const Icon = detail.icon
                        return (
                            <motion.div
                                key={detail.title}
                                variants={fadeInUp}
                                className="flex gap-4 p-6 rounded-xl bg-card border border-border/50"
                            >
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-2">{detail.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{detail.content}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}

function ResultsSection({ project }: { project: Project }) {
    return (
        <section className="py-16 md:py-24">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Results & Impact</h2>
                    <p className="text-lg text-muted-foreground">
                        The redesign delivered measurable improvements across key metrics.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {project.results.map((result) => (
                        <motion.div
                            key={result.label}
                            variants={fadeInUp}
                            className="p-6 rounded-xl bg-card border border-border/50 text-center"
                        >
                            <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">{result.value}</p>
                            <h3 className="font-semibold mb-1">{result.label}</h3>
                            <p className="text-sm text-muted-foreground">{result.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

function LearningsSection({ project }: { project: Project }) {
    return (
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                            <Lightbulb className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold">Key Learnings</h2>
                    </div>

                    <ul className="space-y-4">
                        {project.learnings.map((learning, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-3"
                            >
                                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                <span className="text-muted-foreground leading-relaxed">{learning}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    )
}

function ProjectNavigation({ project }: { project: Project }) {
    return (
        <section className="py-12 border-y border-border/50">
            <div className="container">
                <div className="flex justify-between items-center">
                    {project.prevProject ? (
                        <Link
                            href={`/portfolio/${project.prevProject.slug}`}
                            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <div>
                                <p className="text-xs uppercase tracking-wider">Previous</p>
                                <p className="font-medium">{project.prevProject.title}</p>
                            </div>
                        </Link>
                    ) : (
                        <div />
                    )}

                    {project.nextProject ? (
                        <Link
                            href={`/portfolio/${project.nextProject.slug}`}
                            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-right"
                        >
                            <div>
                                <p className="text-xs uppercase tracking-wider">Next</p>
                                <p className="font-medium">{project.nextProject.title}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    ) : (
                        <div />
                    )}
                </div>
            </div>
        </section>
    )
}

function CTASection() {
    return (
        <section className="py-16 md:py-24">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-3xl overflow-hidden"
                >
                    <div className="absolute inset-0 gradient-bg" />
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

                    <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                            Want Similar Results for Your Project?
                        </h2>
                        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
                            Let's discuss how we can help you achieve your goals.
                            Book a free consultation — no strings attached.
                        </p>
                        <Button
                            size="lg"
                            className="h-14 px-8 text-base rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                            asChild
                        >
                            <Link href="/contact">
                                Let's Build Something Similar
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================

export default function CaseStudyPage() {
    const params = useParams()
    const slug = params.slug as string

    const project = projects[slug as keyof typeof projects]

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                    <p className="text-muted-foreground mb-8">The case study you're looking for doesn't exist.</p>
                    <Button asChild>
                        <Link href="/portfolio">Back to Portfolio</Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col overflow-hidden">
            <HeroSection project={project} />
            <ProjectOverview project={project} />
            <ChallengeSection project={project} />
            <SolutionSection project={project} />
            <DesignProcessSection project={project} />
            <TechSection project={project} />
            <ResultsSection project={project} />
            <LearningsSection project={project} />
            <ProjectNavigation project={project} />
            <CTASection />
        </div>
    )
}
