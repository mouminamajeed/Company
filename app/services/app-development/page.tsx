"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, Smartphone, Apple, Code2, Zap, Shield, Bell, Layers } from "lucide-react"

export default function AppDevelopmentPage() {
    const features = [
        "Native iOS Development (Swift, SwiftUI)",
        "Native Android Development (Kotlin)",
        "Cross-Platform (React Native, Flutter)",
        "App Store & Play Store Optimization",
        "Push Notifications Integration",
        "In-App Purchases & Subscriptions",
        "Offline-First Architecture",
        "Analytics & Crash Reporting"
    ]

    const platforms = [
        { icon: Apple, name: "iOS", description: "Native Swift/SwiftUI apps for iPhone and iPad" },
        { icon: Smartphone, name: "Android", description: "Native Kotlin apps for all Android devices" },
        { icon: Code2, name: "Cross-Platform", description: "React Native & Flutter for both platforms" },
    ]

    const benefits = [
        { icon: Zap, title: "Fast Performance", description: "Native-level performance for smooth user experience" },
        { icon: Shield, title: "Secure", description: "Enterprise-grade security for sensitive data" },
        { icon: Bell, title: "Engaging", description: "Push notifications to keep users coming back" },
        { icon: Layers, title: "Scalable", description: "Architecture that grows with your user base" },
    ]

    return (
        <div className="flex flex-col gap-20 md:gap-32 pb-20">
            {/* Hero */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-primary/5 -z-10" />
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 text-green-600 text-sm font-medium">
                                App Development
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                                Mobile Apps That Users <span className="text-green-600">Love</span>
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <Button size="lg" asChild>
                                    <Link href="/contact">Start Your App</Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <Link href="/portfolio">See Examples</Link>
                                </Button>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl bg-gradient-to-br from-green-500/20 to-primary/20 flex items-center justify-center">
                                <Smartphone className="w-32 h-32 text-green-600/30" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Platforms */}
            <section className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4">Platforms We Build For</h2>
                    <p className="text-muted-foreground text-lg">
                        We develop for all major mobile platforms
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {platforms.map((platform, i) => (
                        <motion.div
                            key={platform.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-2xl bg-card border text-center hover:shadow-lg transition-shadow"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                                <platform.icon className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="font-bold text-xl mb-2">{platform.name}</h3>
                            <p className="text-muted-foreground">{platform.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="bg-muted/30 py-20">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-8">What We Deliver</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {features.map((feature, i) => (
                                    <motion.div
                                        key={feature}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex items-center gap-3 p-4 rounded-lg bg-card"
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                        <span className="font-medium">{feature}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Our App Development Process</h3>
                            <div className="space-y-6">
                                {["Discovery & Planning", "UI/UX Design", "Development", "Testing & QA", "Launch & Support"].map((step, i) => (
                                    <motion.div
                                        key={step}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center gap-4"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold shrink-0">
                                            {i + 1}
                                        </div>
                                        <span className="font-medium text-lg">{step}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4">Why Our Apps Stand Out</h2>
                    <p className="text-muted-foreground text-lg">
                        Built with best practices for performance, security, and user engagement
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
                            className="text-center p-6 rounded-2xl hover:bg-muted/50 transition-colors"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                                <benefit.icon className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                            <p className="text-muted-foreground">{benefit.description}</p>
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
                    <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-primary -z-10" />
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Build Your App?</h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
                        Get a free consultation and roadmap for your mobile app project.
                    </p>
                    <Button size="lg" variant="secondary" className="h-12 px-8 text-lg rounded-full" asChild>
                        <Link href="/contact">Start Your Project</Link>
                    </Button>
                </motion.div>
            </section>
        </div>
    )
}
