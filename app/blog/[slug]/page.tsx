"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Clock,
    User,
    Share2,
    Twitter,
    Linkedin,
    Link as LinkIcon,
    CheckCircle2,
    Bookmark
} from "lucide-react"

// Mock Data (In a real app, this would come from a CMS)
const BLOG_POSTS = {
    "evolution-digital-product-design-2024": {
        title: "The Evolution of Digital Product Design in 2024",
        category: "Design",
        date: "March 15, 2024",
        author: {
            name: "Elena Sorokina",
            role: "Head of Design",
            avatar: "E",
            bio: "Elena leads the creative direction at TechNova, focusing on the intersection of human-centered design and emerging technologies."
        },
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=1600&q=80",
        content: `
      <p>Digital product design is entering a new era. In 2024, the boundaries between physical and digital spaces have become more porous than ever, driven by breakthroughs in spatial computing and artificial intelligence.</p>
      
      <h2>The Shift Toward Emotional Intelligence in Design</h2>
      <p>Historically, digital products were judged primarily on their utility—how efficiently they allowed users to complete a task. While efficiency remains critical, we're seeing a massive shift toward emotional resonance. Users are no longer just looking for tools; they're looking for experiences that understand their context and mood.</p>
      
      <blockquote>
        "The future of design isn't just about pixels on a screen; it's about the invisible interactions that happen between humans and their environments."
      </blockquote>

      <p>AI is playing a pivotal role here. Generative design systems are now capable of adapting interfaces in real-time based on individual user behavior, creating a truly unique "UI for one." This means that every user's experience can be optimized for their specific needs and accessibility requirements.</p>

      <h2>Designing for Spatial Computing</h2>
      <p>With the release of advanced spatial computing devices, designers must think beyond the traditional rectangle. We are moving from "flat design" to "environmental design." This requires a deep understanding of depth, lighting, and spatial audio to create immersive experiences that feel natural and intuitive.</p>
      
      <ul>
        <li>Depth as an interactive dimension, not just an aesthetic choice.</li>
        <li>Eye-tracking and gesture-based navigation systems.</li>
        <li>Context-aware interfaces that respond to the user's physical surroundings.</li>
      </ul>

      <p>This transition isn't just about adding a 3D layer to existing apps. It's about rethinking our entire mental model of how we interact with information. The most successful products in 2024 will be those that feel like a companion rather than a destination.</p>

      <code>
        // Example of a conditional spatial interaction
        if (userFocus === 'environment') {
          dimOverlay(0.8);
          projectInterface('workspace');
        }
      </code>

      <h2>Conclusion</h2>
      <p>As we navigate these changes, our core mission as designers remains the same: to solve problems for people. The tools and platforms may evolve, but the human need for clarity, connection, and delight remains constant. Those who master the blend of high-tech and high-touch will lead the next decade of digital innovation.</p>
    `
    }
}

export default function BlogDetailsPage() {
    const { slug } = useParams()
    const [copied, setCopied] = useState(false)
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    const post = BLOG_POSTS[slug as keyof typeof BLOG_POSTS] || BLOG_POSTS["evolution-digital-product-design-2024"]

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="min-h-screen bg-background pb-32">
            {/* Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary z-[110] origin-[0%]"
                style={{ scaleX }}
            />

            {/* Hero Header */}
            <header className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

                <div className="container absolute bottom-0 left-1/2 -translate-x-1/2 pb-12 md:pb-20 z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white mb-6 hover:gap-3 transition-all"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Insights
                        </Link>
                        <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider rounded-full mb-6">
                            {post.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-8 text-white">
                            {post.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm md:text-base text-white/70">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white">
                                    {post.author.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-white leading-none mb-1">{post.author.name}</p>
                                    <p className="text-xs text-white/60">{post.author.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 border-l border-white/20 pl-6">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{post.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </header>

            {/* Article Content */}
            <div className="container mt-12 md:mt-20">
                <div className="grid lg:grid-cols-[1fr_800px_1fr] gap-12">
                    {/* Left Sidebar - Socials */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-32 flex flex-col gap-4 items-end">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-2">Share</span>
                            <button className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Twitter className="w-4 h-4" />
                            </button>
                            <button className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Linkedin className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleCopyLink}
                                className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                {copied ? <CheckCircle2 className="w-4 h-4 text-green-500 group-hover:text-white" /> : <LinkIcon className="w-4 h-4" />}
                            </button>
                            <div className="h-px w-8 bg-border/50 my-4" />
                            <button className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Bookmark className="w-4 h-4" />
                            </button>
                        </div>
                    </aside>

                    {/* Main Article */}
                    <motion.article
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary hover:prose-a:underline prose-img:rounded-3xl prose-blockquote:border-l-primary prose-blockquote:bg-muted/30 prose-blockquote:py-2 prose-blockquote:px-8 prose-blockquote:rounded-r-2xl"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Right Sidebar - Newsletter/Related (optional) */}
                    <aside className="hidden lg:block" />
                </div>

                {/* Author Bio */}
                <section className="max-w-[800px] mx-auto mt-20 p-8 md:p-12 rounded-3xl bg-muted/30 border border-border/50 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                    <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center font-bold text-4xl text-primary shrink-0">
                        {post.author.avatar}
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-3">About {post.author.name}</h3>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            {post.author.bio}
                        </p>
                        <div className="flex gap-4 justify-center md:justify-start">
                            <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                            <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                        </div>
                    </div>
                </section>

                {/* Related Posts */}
                <section className="mt-32 max-w-[1200px] mx-auto">
                    <h2 className="text-3xl font-bold mb-12">Related Insights</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {[1, 2].map((i) => (
                            <div key={i} className="group flex flex-col gap-6 p-6 rounded-3xl border border-border/50 hover:bg-muted/30 transition-all">
                                <div className="h-64 rounded-2xl overflow-hidden">
                                    <img src={`https://images.unsplash.com/photo-${i === 1 ? '1555066931-4365d14bab8c' : '1573164713714-d95e436ab8d6'}?w=800`} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                </div>
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">
                                        {i === 1 ? 'Development' : 'UX Design'}
                                    </span>
                                    <h3 className="text-2xl font-bold mb-4 line-clamp-2">The Hidden Cost of Tech Debt in Fast-Growing Startups</h3>
                                    <Link href="#" className="inline-flex items-center gap-2 text-sm font-bold group-hover:text-primary">
                                        Read Article <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}
