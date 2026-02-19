"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, MonitorSmartphone, Plug, ShoppingCart, Zap, Shield, Wrench, Code2 } from "lucide-react"

export default function WordpressPage() {
    const services = [
        "Custom Theme Development",
        "Plugin Development",
        "WooCommerce Integration",
        "Site Speed Optimization",
        "Security Hardening",
        "Migration Services",
        "Maintenance & Support",
        "Headless WordPress"
    ]

    const benefits = [
        { icon: Zap, title: "Lightning Fast", description: "Optimized themes that load in under 2 seconds" },
        { icon: Shield, title: "Secure", description: "Hardened security against common vulnerabilities" },
        { icon: Wrench, title: "Maintainable", description: "Clean code that&apos;s easy to update and extend" },
        { icon: Code2, title: "Custom", description: "Tailored solutions, not cookie-cutter templates" },
    ]

    const features = [
        { icon: MonitorSmartphone, title: "Responsive Design", description: "Perfect on all devices and screen sizes" },
        { icon: Plug, title: "Plugin Integration", description: "Seamless integration with any WordPress plugin" },
        { icon: ShoppingCart, title: "E-Commerce Ready", description: "Full WooCommerce development expertise" },
    ]

    return (
        <div className="flex flex-col gap-20 md:gap-32 pb-20">
            {/* Hero */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-primary/5 -z-10" />
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 text-sky-600 text-sm font-medium">
                                WordPress Development
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                                WordPress That <span className="text-sky-600">Performs</span>
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Custom WordPress solutions that are fast, secure, and built to scale. From themes to plugins, we do it all.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <Button size="lg" asChild>
                                    <Link href="/contact">Get Started</Link>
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
                            <div className="aspect-square rounded-3xl bg-gradient-to-br from-sky-500/20 to-blue-500/20 flex items-center justify-center">
                                <span className="text-9xl font-bold text-sky-600/20">W</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="container">
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-2xl bg-card border text-center hover:shadow-lg transition-shadow"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center mx-auto mb-6">
                                <feature.icon className="w-8 h-8 text-sky-600" />
                            </div>
                            <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Services */}
            <section className="bg-muted/30 py-20">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-8">WordPress Services</h2>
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
                                        <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0" />
                                        <span className="font-medium">{service}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold">Why WordPress?</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                WordPress powers over 40% of the web. It&apos;s flexible, extensible, and perfect for businesses of all sizes. Our custom development takes it to the next level.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-sky-500" /> Easy content management
                                </li>
                                <li className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-sky-500" /> Massive plugin ecosystem
                                </li>
                                <li className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-sky-500" /> SEO-friendly by nature
                                </li>
                                <li className="flex items-center gap-2 text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-sky-500" /> Cost-effective solution
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
                    <p className="text-muted-foreground text-lg">
                        We don&apos;t use templates—we build custom solutions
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
                            <div className="w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center mx-auto mb-4">
                                <benefit.icon className="w-8 h-8 text-sky-600" />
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
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-blue-600 -z-10" />
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Need a WordPress Expert?</h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
                        Let&apos;s discuss your WordPress project and create something amazing.
                    </p>
                    <Button size="lg" variant="secondary" className="h-12 px-8 text-lg rounded-full" asChild>
                        <Link href="/contact">Start Your Project</Link>
                    </Button>
                </motion.div>
            </section>
        </div>
    )
}
