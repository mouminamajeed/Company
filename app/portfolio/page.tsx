"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import {
    ArrowRight,
    ArrowUpRight,
    Sparkles,
    TrendingUp,
    Zap,
    Users,
    BarChart3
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
            staggerChildren: 0.08,
            delayChildren: 0.1
        }
    }
}

// ============================================
// PROJECT DATA
// ============================================

const projects = [
    {
        id: 1,
        title: "Finova Dashboard",
        slug: "finova-dashboard",
        description: "Redesigned a complex financial analytics platform, simplifying data visualization and reducing user onboarding time by 60%.",
        category: "SaaS",
        tags: ["SaaS", "Dashboard", "UI/UX"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        color: "from-blue-600 to-indigo-600",
        results: "+60% faster onboarding"
    },
    {
        id: 2,
        title: "Bloom E-Commerce",
        slug: "bloom-ecommerce",
        description: "Built a high-converting online store for a sustainable fashion brand, featuring custom checkout flow and inventory management.",
        category: "Web Development",
        tags: ["E-Commerce", "Next.js", "Stripe"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        color: "from-emerald-500 to-teal-600",
        results: "+45% conversion rate"
    },
    {
        id: 3,
        title: "Nexus Health",
        slug: "nexus-health",
        description: "Designed a patient-centric healthcare platform with telehealth integration, appointment scheduling, and secure messaging.",
        category: "UI/UX",
        tags: ["Healthcare", "UI/UX", "Web App"],
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&q=80",
        color: "from-rose-500 to-pink-600",
        results: "4.8★ user rating"
    },
    {
        id: 4,
        title: "Atlas Marketing",
        slug: "atlas-marketing",
        description: "Created a bold, conversion-focused marketing website for a B2B SaaS company entering the European market.",
        category: "Web Design",
        tags: ["Marketing", "Branding", "Web Design"],
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
        color: "from-purple-500 to-violet-600",
        results: "+120% lead generation"
    },
    {
        id: 5,
        title: "Velocity Startup",
        slug: "velocity-startup",
        description: "Launched an MVP for a logistics startup in 6 weeks, including real-time tracking, driver app, and admin dashboard.",
        category: "SaaS",
        tags: ["Startup", "MVP", "Full Stack"],
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
        color: "from-orange-500 to-amber-500",
        results: "6-week launch"
    },
    {
        id: 6,
        title: "Zenith Academy",
        slug: "zenith-academy",
        description: "Developed an interactive e-learning platform with course management, progress tracking, and video streaming.",
        category: "Web Development",
        tags: ["EdTech", "Platform", "React"],
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
        color: "from-cyan-500 to-blue-500",
        results: "10K+ active users"
    },
    {
        id: 7,
        title: "Craft Studio",
        slug: "craft-studio",
        description: "Designed a portfolio and booking system for a creative agency, showcasing their work with immersive animations.",
        category: "Web Design",
        tags: ["Portfolio", "Animation", "Branding"],
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
        color: "from-fuchsia-500 to-purple-600",
        results: "+80% engagement"
    },
    {
        id: 8,
        title: "PropTech Platform",
        slug: "proptech-platform",
        description: "Built a modern real estate platform with property listings, virtual tours, and mortgage calculator integration.",
        category: "Web Development",
        tags: ["Real Estate", "Platform", "Next.js"],
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
        color: "from-slate-600 to-zinc-700",
        results: "+200% property views"
    },
    {
        id: 9,
        title: "CloudOps Dashboard",
        slug: "cloudops-dashboard",
        description: "Redesigned a DevOps monitoring dashboard, improving alert visibility and reducing incident response time.",
        category: "UI/UX",
        tags: ["DevOps", "Dashboard", "Enterprise"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        color: "from-green-500 to-emerald-600",
        results: "-40% response time"
    }
]

const categories = ["All", "Web Design", "Web Development", "SaaS", "UI/UX"]

// ============================================
// HERO SECTION
// ============================================

function HeroSection() {
    return (
        <section className="relative py-24 md:py-32 overflow-hidden">
            {/* Subtle background */}
            <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-transparent to-transparent -z-10" />

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto text-center space-y-6"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        Our Work
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
                    >
                        Projects That Deliver{" "}
                        <span className="gradient-text">Real Results</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                    >
                        A curated selection of our work showcasing how we help startups and
                        growing businesses solve real problems through design and development.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    )
}

// ============================================
// FILTER TABS
// ============================================

function FilterTabs({
    activeFilter,
    setActiveFilter
}: {
    activeFilter: string
    setActiveFilter: (filter: string) => void
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
        >
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === category
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                        }`}
                >
                    {activeFilter === category && (
                        <motion.div
                            layoutId="activeFilter"
                            className="absolute inset-0 gradient-bg rounded-full"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    <span className="relative z-10">{category}</span>
                </button>
            ))}
        </motion.div>
    )
}

// ============================================
// PROJECT CARD
// ============================================

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group relative"
        >
            <div className="relative bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                {/* Image container */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Results badge */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm text-xs font-semibold text-primary shadow-lg">
                        {project.results}
                    </div>

                    {/* Hover CTA */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <Link href={`/portfolio/${project.slug}`}>
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-900 font-medium shadow-xl"
                            >
                                View Case Study
                                <ArrowUpRight className="w-4 h-4" />
                            </motion.div>
                        </Link>
                    </div>

                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                    {/* Category */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-primary uppercase tracking-wider">
                            {project.category}
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">
                        {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2.5 py-1 text-xs font-medium text-muted-foreground bg-muted rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
            </div>
        </motion.div>
    )
}

// ============================================
// PROJECT GRID
// ============================================

function ProjectGrid({ activeFilter }: { activeFilter: string }) {
    const filteredProjects = activeFilter === "All"
        ? projects
        : projects.filter(p => p.category === activeFilter)

    return (
        <section className="container pb-16 md:pb-24">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeFilter}
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {filteredProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </motion.div>
            </AnimatePresence>
        </section>
    )
}

// ============================================
// RESULTS SECTION
// ============================================

const results = [
    {
        icon: TrendingUp,
        value: "+40%",
        label: "Average Conversion Increase",
        description: "Our clients see significant improvements in conversion rates after launch."
    },
    {
        icon: Zap,
        value: "2.5s",
        label: "Average Load Time",
        description: "We build fast, optimized websites that pass Core Web Vitals."
    },
    {
        icon: Users,
        value: "50+",
        label: "Satisfied Clients",
        description: "From startups to established brands across 15+ countries."
    },
    {
        icon: BarChart3,
        value: "100%",
        label: "On-Time Delivery",
        description: "We set realistic deadlines and stick to them — every single time."
    }
]

function ResultsSection() {
    return (
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        Results That Matter
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Measurable Impact, Every Project
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        We don't just deliver websites — we deliver outcomes. Here's what our clients experience.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {results.map((result) => {
                        const Icon = result.icon
                        return (
                            <motion.div
                                key={result.label}
                                variants={fadeInUp}
                                className="p-6 rounded-xl bg-card border border-border/50 text-center"
                            >
                                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-4">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <p className="text-4xl font-bold text-primary mb-1">{result.value}</p>
                                <h3 className="font-semibold mb-2">{result.label}</h3>
                                <p className="text-sm text-muted-foreground">{result.description}</p>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}

// ============================================
// CTA SECTION
// ============================================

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
                    {/* Background */}
                    <div className="absolute inset-0 gradient-bg" />
                    <div className="absolute inset-0 bg-black/10" />

                    {/* Decorative elements */}
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

                    <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
                        >
                            Ready to Add Your Project Here?
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10"
                        >
                            Let's discuss how we can help you achieve results like these.
                            Book a free consultation — no strings attached.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <Button
                                size="lg"
                                className="h-14 px-8 text-base rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                                asChild
                            >
                                <Link href="/contact">
                                    Start a Project
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Link>
                            </Button>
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

export default function PortfolioPage() {
    const [activeFilter, setActiveFilter] = useState("All")

    return (
        <div className="flex flex-col overflow-hidden">
            <HeroSection />
            <div className="container">
                <FilterTabs activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
            </div>
            <ProjectGrid activeFilter={activeFilter} />
            <ResultsSection />
            <CTASection />
        </div>
    )
}
