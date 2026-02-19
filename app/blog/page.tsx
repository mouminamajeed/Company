"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
    Search,
    Calendar,
    Clock,
    User,
    ArrowRight,
    Filter
} from "lucide-react"

// Types
interface BlogPost {
    id: number
    title: string
    excerpt: string
    date: string
    author: string
    readTime: string
    category: string
    image: string
    slug: string
}

const BLOG_POSTS: BlogPost[] = [
    {
        id: 1,
        title: "The Evolution of Digital Product Design in 2024",
        excerpt: "How AI and immersive technologies are reshaping the way we think about user experience and interface design.",
        date: "March 15, 2024",
        author: "Elena Sorokina",
        readTime: "8 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&q=80",
        slug: "evolution-digital-product-design-2024"
    },
    {
        id: 2,
        title: "Optimizing Next.js for Core Web Vitals",
        excerpt: "A comprehensive guide to boosting your application performance using the latest features in Next.js 14.",
        date: "March 12, 2024",
        author: "Marco Rossi",
        readTime: "12 min read",
        category: "Development",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
        slug: "optimizing-nextjs-core-web-vitals"
    },
    {
        id: 3,
        title: "Why Accessibility is Your Secret Competitive Advantage",
        excerpt: "Beyond compliance: how inclusive design leads to better products for everyone and higher conversion rates.",
        date: "March 8, 2024",
        author: "Sarah Jenkins",
        readTime: "6 min read",
        category: "UX",
        image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80",
        slug: "accessibility-competitive-advantage"
    },
    {
        id: 4,
        title: "The Rise of Vertical SaaS: Lessons from the Field",
        excerpt: "Why specialized software-as-a-service platforms are winning against horizontal giants in 2024.",
        date: "March 5, 2024",
        author: "James Wilson",
        readTime: "10 min read",
        category: "SaaS",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        slug: "rise-vertical-saas-2024"
    },
    {
        id: 5,
        title: "Mastering Large-Scale Design Systems",
        excerpt: "Strategies for maintaining consistency and scaling design operations in enterprise-level organizations.",
        date: "March 1, 2024",
        author: "Elena Sorokina",
        readTime: "15 min read",
        category: "Design",
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=800&q=80",
        slug: "mastering-large-scale-design-systems"
    },
    {
        id: 6,
        title: "Edge Computing and the Future of Web Apps",
        excerpt: "Exploring how distributed computing at the edge is reducing latency and enabling new real-time experiences.",
        date: "Feb 26, 2024",
        author: "Marco Rossi",
        readTime: "9 min read",
        category: "Performance",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
        slug: "edge-computing-future-web-apps"
    }
]

const CATEGORIES = ["All", "Design", "Development", "UX", "SaaS", "Performance"]

export default function BlogListingPage() {
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("All")

    const filteredPosts = BLOG_POSTS.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    return (
        <div className="min-h-screen bg-background pb-24 md:pb-32">
            {/* Hero Section */}
            <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                            Insights, Ideas & <br />
                            <span className="gradient-text">Engineering</span> Stories
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Exploring the intersections of design, high-performance engineering, and the future of digital product experiences.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filters & Search */}
            <section className="container mb-12">
                <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-card border border-border/50 p-4 rounded-3xl shadow-sm">
                    {/* Categories */}
                    <div className="flex flex-wrap items-center gap-2">
                        {CATEGORIES.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === category
                                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                        : "hover:bg-muted"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative w-full md:w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-muted/50 border border-transparent focus:border-primary focus:bg-background h-12 pl-11 pr-4 rounded-2xl outline-none transition-all text-sm"
                        />
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="container">
                <AnimatePresence mode="popLayout">
                    {filteredPosts.length > 0 ? (
                        <motion.div
                            layout
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {filteredPosts.map((post, index) => (
                                <motion.article
                                    key={post.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="group flex flex-col h-full bg-card border border-border/50 rounded-3xl overflow-hidden hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5"
                                >
                                    {/* Featured Image */}
                                    <Link href={`/blog/${post.slug}`} className="relative h-56 overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                        <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-primary">
                                            {post.category}
                                        </span>
                                    </Link>

                                    {/* Content */}
                                    <div className="flex flex-col flex-1 p-6 md:p-8">
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3 h-3" />
                                                <span>{post.date}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-3 h-3" />
                                                <span>{post.readTime}</span>
                                            </div>
                                        </div>

                                        <h2 className="text-xl md:text-2xl font-bold mb-4 line-clamp-2 transition-colors">
                                            <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                                                {post.title}
                                            </Link>
                                        </h2>

                                        <p className="text-muted-foreground text-sm line-clamp-3 mb-6 leading-relaxed">
                                            {post.excerpt}
                                        </p>

                                        <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-xs text-primary">
                                                    {post.author.charAt(0)}
                                                </div>
                                                <span className="text-sm font-medium">{post.author}</span>
                                            </div>
                                            <Link
                                                href={`/blog/${post.slug}`}
                                                className="w-10 h-10 rounded-full flex items-center justify-center border border-border group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all"
                                            >
                                                <ArrowRight className="w-5 h-5" />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-24"
                        >
                            <h3 className="text-2xl font-bold mb-2">No articles found</h3>
                            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        </div>
    )
}
