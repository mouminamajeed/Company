"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, Search, TrendingUp, Target, BarChart, Globe, Zap, Users } from "lucide-react"

export default function SeoPage() {
    const services = [
        "Technical SEO Audits",
        "On-Page Optimization",
        "Content Strategy & Marketing",
        "Link Building Campaigns",
        "Local SEO",
        "E-commerce SEO",
        "Keyword Research",
        "Competitor Analysis"
    ]

    const results = [
        { metric: "150%", label: "Average Traffic Increase" },
        { metric: "3x", label: "Organic Leads Growth" },
        { metric: "Top 10", label: "Rankings Achieved" },
        { metric: "40%", label: "Conversion Rate Boost" },
    ]

    const process = [
        { icon: Search, title: "Audit", description: "We analyze your current SEO performance and identify opportunities." },
        { icon: Target, title: "Strategy", description: "We create a customized roadmap based on your goals and market." },
        { icon: TrendingUp, title: "Execute", description: "We implement on-page, off-page, and technical optimizations." },
        { icon: BarChart, title: "Measure", description: "We track rankings, traffic, and conversions with monthly reports." },
    ]

    return (
        <div className="flex flex-col gap-20 md:gap-32 pb-20">
            {/* Hero */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-primary/5 -z-10" />
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-600 text-sm font-medium">
                                SEO & Digital Marketing
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                                Get Found, Get <span className="text-orange-600">Customers</span>
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Data-driven SEO and digital marketing strategies that drive organic traffic, leads, and revenue growth.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <Button size="lg" asChild>
                                    <Link href="/contact">Boost Rankings</Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <Link href="/portfolio">Case Studies</Link>
                                </Button>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20 flex items-center justify-center">
                                <TrendingUp className="w-32 h-32 text-orange-600/30" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Results */}
            <section className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {results.map((result, i) => (
                        <motion.div
                            key={result.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center p-6 rounded-2xl bg-orange-500/5 border border-orange-500/20"
                        >
                            <h3 className="text-4xl font-bold text-orange-600 mb-2">{result.metric}</h3>
                            <p className="text-muted-foreground">{result.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Process */}
            <section className="bg-muted/30 py-20">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold mb-4">Our SEO Process</h2>
                        <p className="text-muted-foreground text-lg">
                            A proven methodology that delivers sustainable results
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {process.map((step, i) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative p-8 rounded-2xl bg-card border text-center hover:shadow-lg transition-shadow"
                            >
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold text-sm">
                                    {i + 1}
                                </div>
                                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mx-auto mb-6 mt-2">
                                    <step.icon className="w-8 h-8 text-orange-600" />
                                </div>
                                <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                                <p className="text-muted-foreground">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="container">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-8">SEO Services</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {services.map((service, i) => (
                                <motion.div
                                    key={service}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-center gap-3 p-4 rounded-lg bg-muted/50"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                                    <span className="font-medium">{service}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold">Why SEO Matters</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            93% of online experiences begin with a search engine. If you&apos;re not ranking on the first page, you&apos;re losing potential customers to your competitors every day.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-card border">
                                <Globe className="w-8 h-8 text-orange-600 mb-3" />
                                <h4 className="font-bold mb-1">Organic Traffic</h4>
                                <p className="text-sm text-muted-foreground">Free, sustainable traffic</p>
                            </div>
                            <div className="p-4 rounded-xl bg-card border">
                                <Users className="w-8 h-8 text-orange-600 mb-3" />
                                <h4 className="font-bold mb-1">Quality Leads</h4>
                                <p className="text-sm text-muted-foreground">High-intent visitors</p>
                            </div>
                            <div className="p-4 rounded-xl bg-card border">
                                <Zap className="w-8 h-8 text-orange-600 mb-3" />
                                <h4 className="font-bold mb-1">Brand Authority</h4>
                                <p className="text-sm text-muted-foreground">Trust and credibility</p>
                            </div>
                            <div className="p-4 rounded-xl bg-card border">
                                <BarChart className="w-8 h-8 text-orange-600 mb-3" />
                                <h4 className="font-bold mb-1">ROI</h4>
                                <p className="text-sm text-muted-foreground">Long-term value</p>
                            </div>
                        </div>
                    </div>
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
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-yellow-600 -z-10" />
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Rank Higher?</h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
                        Get a free SEO audit and discover opportunities for growth.
                    </p>
                    <Button size="lg" variant="secondary" className="h-12 px-8 text-lg rounded-full" asChild>
                        <Link href="/contact">Get Free Audit</Link>
                    </Button>
                </motion.div>
            </section>
        </div>
    )
}
