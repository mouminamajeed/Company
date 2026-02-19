"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, Palette, MousePointer, Users, Smartphone, BarChart, Heart, Eye } from "lucide-react"

export default function UiUxPage() {
    const services = [
        "User Research & Personas",
        "Information Architecture",
        "Wireframing & Prototyping",
        "Visual Design Systems",
        "Interaction Design",
        "Usability Testing",
        "Accessibility Audits",
        "Brand Identity"
    ]

    const process = [
        { icon: Users, title: "Research", description: "We study your users to understand their needs and pain points." },
        { icon: Palette, title: "Design", description: "We create beautiful, intuitive interfaces that users love." },
        { icon: MousePointer, title: "Prototype", description: "Interactive prototypes to test ideas before development." },
        { icon: BarChart, title: "Test & Iterate", description: "Data-driven improvements based on user feedback." },
    ]

    const benefits = [
        { icon: Heart, title: "User-Centric", description: "Every design decision is backed by user research" },
        { icon: Eye, title: "Accessible", description: "WCAG compliant designs for all users" },
        { icon: Smartphone, title: "Responsive", description: "Perfect experience on every device" },
        { icon: BarChart, title: "Data-Driven", description: "Designs optimized for conversions" },
    ]

    return (
        <div className="flex flex-col gap-20 md:gap-32 pb-20">
            {/* Hero */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-primary/5 -z-10" />
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-600 text-sm font-medium">
                                UI/UX Design
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                                Design That <span className="text-purple-600">Delights</span>
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                We create intuitive, beautiful interfaces that convert visitors into customers and keep them coming back.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <Button size="lg" asChild>
                                    <Link href="/contact">Start Designing</Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <Link href="/portfolio">View Portfolio</Link>
                                </Button>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                                <Palette className="w-32 h-32 text-purple-600/30" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4">Our Design Process</h2>
                    <p className="text-muted-foreground text-lg">
                        A proven methodology that delivers results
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
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm">
                                {i + 1}
                            </div>
                            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-6 mt-2">
                                <step.icon className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Services */}
            <section className="bg-muted/30 py-20">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Design Services</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {services.map((service, i) => (
                                    <motion.div
                                        key={service}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex items-center gap-3 p-4 rounded-lg bg-card"
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-purple-500 shrink-0" />
                                        <span className="font-medium">{service}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold">Design Systems That Scale</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                We create comprehensive design systems that ensure consistency across your entire product. From typography and colors to components and patterns, everything is documented and reusable.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-purple-500" /> Component libraries in Figma
                                </li>
                                <li className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-purple-500" /> Style guides and documentation
                                </li>
                                <li className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-purple-500" /> Developer handoff ready
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4">Why Great Design Matters</h2>
                    <p className="text-muted-foreground text-lg">
                        Good design isn&apos;t just pretty—it drives business results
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
                            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                                <benefit.icon className="w-8 h-8 text-purple-600" />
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
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 -z-10" />
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready for a Design Upgrade?</h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
                        Let&apos;s create an experience your users will love.
                    </p>
                    <Button size="lg" variant="secondary" className="h-12 px-8 text-lg rounded-full" asChild>
                        <Link href="/contact">Get Started</Link>
                    </Button>
                </motion.div>
            </section>
        </div>
    )
}
