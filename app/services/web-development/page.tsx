"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, Code2, Layers, Zap, Globe, Server } from "lucide-react"

export default function WebDevelopmentPage() {
    const features = [
        "Custom Front-End Development (React, Next.js, Vue)",
        "Robust Back-End Services (Node.js, Python, Go)",
        "E-commerce Solutions (Shopify, WooCommerce, Custom)",
        "Progressive Web Apps (PWA)",
        "API Development & Integration",
        "Performance Optimization",
        "SEO-Friendly Architecture",
        "Responsive Design"
    ]

    const technologies = [
        { name: "React", category: "Frontend" },
        { name: "Next.js", category: "Frontend" },
        { name: "Vue.js", category: "Frontend" },
        { name: "Node.js", category: "Backend" },
        { name: "Python", category: "Backend" },
        { name: "PostgreSQL", category: "Database" },
        { name: "MongoDB", category: "Database" },
        { name: "AWS", category: "Cloud" },
        { name: "Docker", category: "DevOps" },
        { name: "GraphQL", category: "API" },
    ]

    const benefits = [
        { icon: Zap, title: "Lightning Fast", description: "Optimized for speed with lazy loading, code splitting, and CDN delivery." },
        { icon: Globe, title: "SEO Optimized", description: "Built with search engines in mind for maximum organic visibility." },
        { icon: Layers, title: "Scalable", description: "Architecture designed to grow with your business needs." },
        { icon: Server, title: "Secure", description: "Best practices for security, including HTTPS, CSRF protection, and more." },
    ]

    return (
        <div className="flex flex-col gap-20 md:gap-32 pb-20">
            {/* Hero */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-primary/5 -z-10" />
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-600 text-sm font-medium">
                                Web Development
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                                Custom Web Solutions That <span className="text-blue-600">Perform</span>
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                We build high-performance, scalable, and secure websites that drive business growth. From landing pages to complex web applications.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <Button size="lg" asChild>
                                    <Link href="/contact">Get a Quote</Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <Link href="/portfolio">View Projects</Link>
                                </Button>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-500/20 to-primary/20 flex items-center justify-center">
                                <Code2 className="w-32 h-32 text-blue-600/30" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="container">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-8">What We Offer</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {features.map((feature, i) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-center gap-3 p-4 rounded-lg bg-muted/50"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                    <span className="font-medium">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-muted/30 p-8 rounded-2xl">
                        <h3 className="text-2xl font-bold mb-4">Why Next.js?</h3>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            We specialize in Next.js because it offers the best of both worlds: static site generation for incredible speed and SEO, and server-side rendering for dynamic features.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-green-500" /> Automatic code splitting
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-green-500" /> Built-in image optimization
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-green-500" /> API routes included
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-green-500" /> SEO-friendly by default
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="bg-muted/30 py-20">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
                        <p className="text-muted-foreground text-lg">
                            We don&apos;t just build websites—we build digital experiences that convert.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, i) => (
                            <motion.div
                                key={benefit.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center p-6"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                                    <benefit.icon className="w-8 h-8 text-blue-600" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                                <p className="text-muted-foreground">{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technologies */}
            <section className="container">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-bold mb-4">Technologies We Use</h2>
                    <p className="text-muted-foreground text-lg">
                        We work with the best tools in the industry
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                    {technologies.map((tech, i) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="px-5 py-2.5 rounded-full bg-muted hover:bg-blue-500/10 transition-colors"
                        >
                            <span className="font-medium">{tech.name}</span>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-3xl overflow-hidden p-12 md:p-20 text-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary -z-10" />
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Build Your Website?</h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
                        Get a free consultation and detailed quote for your project.
                    </p>
                    <Button size="lg" variant="secondary" className="h-12 px-8 text-lg rounded-full" asChild>
                        <Link href="/contact">Start Your Project</Link>
                    </Button>
                </motion.div>
            </section>
        </div>
    )
}
