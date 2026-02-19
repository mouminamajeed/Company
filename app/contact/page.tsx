"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Mail,
    Phone,
    MapPin,
    Linkedin,
    Twitter,
    Github,
    Dribbble,
    Send,
    CheckCircle2,
    Loader2,
    ChevronDown,
    Copy,
    Clock,
    ShieldCheck,
    Zap,
    Globe,
    Plus,
    Minus,
    MessageSquare,
    BarChart,
    Code2,
    Rocket,
    Search
} from "lucide-react"

// Types
interface FormState {
    name: string
    email: string
    company: string
    projectType: string
    budget: string
    timeline: string
    message: string
}

const PROJECT_TYPES = ["Website", "Web App", "SaaS", "UI/UX", "Other"]
const BUDGET_RANGES = ["$5k - $10k", "$10k - $25k", "$25k - $50k", "$50k - $100k", "$100k+"]
const TIMELINES = ["< 1 Month", "1-3 Months", "3-6 Months", "6+ Months"]

const TRUST_INDICATORS = [
    { icon: ShieldCheck, label: "2+ Years Experience", value: "2+" },
    { icon: Globe, label: "Global Clients", value: "30+" },
    { icon: Zap, label: "Modern Tech Stack", value: "Latest" },
    { icon: Clock, label: "Fast Turnaround", value: "24h" }
]

const PROCESS_STEPS = [
    {
        icon: Search,
        title: "Discovery Call",
        desc: "We dive deep into your goals, audience, and technical requirements."
    },
    {
        icon: BarChart,
        title: "Strategy & Proposal",
        desc: "A tailored roadmap and transparent pricing based on your needs."
    },
    {
        icon: Code2,
        title: "Design & Development",
        desc: "Iterative building with regular updates and feedback loops."
    },
    {
        icon: Rocket,
        title: "Launch & Support",
        desc: "Smooth deployment and ongoing optimization for growth."
    }
]

const FAQS = [
    {
        q: "How long does a typical project take?",
        a: "Timelines vary by complexity. A standard high-end website usually takes 4-8 weeks, while complex SaaS platforms or Web Apps can range from 3-6 months. We prioritize quality without sacrificing speed."
    },
    {
        q: "Do you work with international clients?",
        a: "Absolutely! 90% of our clients are international. We are set up for remote collaboration across all time zones using tools like Slack, Zoom, and Figma."
    },
    {
        q: "What is your pricing model?",
        a: "We primarily work on a project-based fixed pricing model to give you budget certainty. For ongoing partnerships, we also offer monthly retainer options."
    },
    {
        q: "Do you offer post-launch support?",
        a: "Yes, we don't just 'hand over' and disappear. We offer maintenance packages and continuous improvement retainers to ensure your product stays ahead of the curve."
    }
]

export default function ContactPage() {
    const [formState, setFormState] = useState<FormState>({
        name: "",
        email: "",
        company: "",
        projectType: "",
        budget: "",
        timeline: "",
        message: ""
    })
    const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle")
    const [copied, setCopied] = useState(false)
    const [activeFaq, setActiveFaq] = useState<number | null>(0)

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus("submitting")
        await new Promise(resolve => setTimeout(resolve, 2000))
        setStatus("success")
    }

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden border-b border-border/50">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 dark:from-primary/10" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                </div>

                <div className="container relative">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20"
                        >
                            Get in Touch
                        </motion.span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
                            Let&apos;s Build Something <br />
                            <span className="gradient-text">Exceptional</span> Together
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
                            We help startups and global businesses design and build fast, scalable, high-quality digital products that define their competitive edge.
                        </p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col items-center gap-6"
                        >
                            <div className="flex flex-wrap justify-center gap-4">
                                <button className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold hover:scale-[1.02] transition-all shadow-lg shadow-primary/25">
                                    Start Your Project
                                </button>
                                <button className="px-8 py-4 bg-transparent border border-border rounded-2xl font-bold hover:bg-muted transition-all">
                                    Book a Free Consultation
                                </button>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground animate-pulse">
                                <Clock className="w-4 h-4 text-green-500" />
                                <span>We usually respond within 24 hours.</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Trust Indicators Section */}
            <section className="py-12 border-b border-border/50 bg-muted/20">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {TRUST_INDICATORS.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col items-center text-center gap-2"
                            >
                                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-1">
                                    <stat.icon className="w-5 h-5 text-primary" />
                                </div>
                                <span className="text-2xl font-bold">{stat.value}</span>
                                <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="py-24 md:py-32">
                <div className="container">
                    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
                        {/* LEFT COLUMN: Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div>
                                <h2 className="text-3xl font-bold mb-6">Connect with us</h2>
                                <p className="text-muted-foreground leading-relaxed md:text-lg max-w-md">
                                    We&apos;re currently accepting new projects. Send us your ideas and let&apos;s see how we can help your company grow.
                                </p>
                            </div>

                            <div className="space-y-4">
                                {/* Email Card */}
                                <div
                                    className="group p-6 rounded-3xl bg-card border border-border/50 shadow-sm hover:border-primary/50 transition-all cursor-pointer relative"
                                    onClick={() => copyToClipboard("hello@agency.com")}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                            <Mail className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <button className="text-muted-foreground hover:text-primary transition-colors">
                                            {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Email our team</p>
                                    <p className="text-xl font-bold">hello@agency.com</p>
                                    <AnimatePresence>
                                        {copied && (
                                            <motion.span
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute right-6 bottom-6 text-xs font-bold text-green-500"
                                            >
                                                Copied!
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Phone Card */}
                                <div className="p-6 rounded-3xl bg-card border border-border/50 shadow-sm hover:border-primary/50 transition-all">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                                        <Phone className="w-5 h-5 text-green-500" />
                                    </div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Call or WhatsApp</p>
                                    <p className="text-xl font-bold">+1 (234) 567-890</p>
                                </div>

                                {/* Location Card */}
                                <div className="p-6 rounded-3xl bg-card border border-border/50 shadow-sm hover:border-primary/50 transition-all">
                                    <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
                                        <MapPin className="w-5 h-5 text-red-500" />
                                    </div>
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Our Studio</p>
                                    <p className="text-xl font-bold">Remote / Worldwide</p>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="pt-8">
                                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Find us on</p>
                                <div className="flex gap-4">
                                    {[
                                        { icon: Linkedin, label: "LinkedIn" },
                                        { icon: Twitter, label: "Twitter" },
                                        { icon: Github, label: "GitHub" },
                                        { icon: Dribbble, label: "Dribbble" }
                                    ].map((social) => (
                                        <a
                                            key={social.label}
                                            href="#"
                                            className="w-12 h-12 rounded-2xl bg-muted/50 border border-border/50 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all group"
                                            aria-label={social.label}
                                        >
                                            <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* RIGHT COLUMN: Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-card border border-border/50 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-primary/5 relative overflow-hidden"
                        >
                            <AnimatePresence mode="wait">
                                {status !== "success" ? (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-8"
                                    >
                                        <div className="grid md:grid-cols-2 gap-8">
                                            {/* Full Name */}
                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    id="name"
                                                    required
                                                    value={formState.name}
                                                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                                    className="peer w-full bg-transparent border-b-2 border-border/50 py-3 px-0 focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                                                    placeholder="Full Name"
                                                />
                                                <label
                                                    htmlFor="name"
                                                    className="absolute left-0 top-3 text-muted-foreground transition-all duration-300 peer-focus:-top-4 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:text-sm cursor-text"
                                                >
                                                    Full Name
                                                </label>
                                            </div>

                                            {/* Work Email */}
                                            <div className="relative group">
                                                <input
                                                    type="email"
                                                    id="email"
                                                    required
                                                    value={formState.email}
                                                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                    className="peer w-full bg-transparent border-b-2 border-border/50 py-3 px-0 focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                                                    placeholder="Work Email"
                                                />
                                                <label
                                                    htmlFor="email"
                                                    className="absolute left-0 top-3 text-muted-foreground transition-all duration-300 peer-focus:-top-4 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:text-sm cursor-text"
                                                >
                                                    Work Email
                                                </label>
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-8">
                                            {/* Company */}
                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    id="company"
                                                    value={formState.company}
                                                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                                                    className="peer w-full bg-transparent border-b-2 border-border/50 py-3 px-0 focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                                                    placeholder="Company"
                                                />
                                                <label
                                                    htmlFor="company"
                                                    className="absolute left-0 top-3 text-muted-foreground transition-all duration-300 peer-focus:-top-4 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:text-sm cursor-text"
                                                >
                                                    Company / Startup (Optional)
                                                </label>
                                            </div>

                                            {/* Project Type */}
                                            <div className="relative group">
                                                <select
                                                    id="projectType"
                                                    required
                                                    value={formState.projectType}
                                                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                                                    className="peer w-full bg-transparent border-b-2 border-border/50 py-3 px-0 focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                                                >
                                                    <option value="" disabled className="bg-background">Project Type</option>
                                                    {PROJECT_TYPES.map(t => <option key={t} value={t} className="bg-background">{t}</option>)}
                                                </select>
                                                <ChevronDown className="absolute right-0 top-3.5 w-4 h-4 text-muted-foreground pointer-events-none transition-transform group-focus-within:rotate-180" />
                                                <label htmlFor="projectType" className="absolute left-0 -top-4 text-primary text-xs font-bold uppercase tracking-wider">
                                                    What are we building?
                                                </label>
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-8">
                                            {/* Budget */}
                                            <div className="relative group">
                                                <select
                                                    id="budget"
                                                    required
                                                    value={formState.budget}
                                                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                                                    className="peer w-full bg-transparent border-b-2 border-border/50 py-3 px-0 focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                                                >
                                                    <option value="" disabled className="bg-background">Budget Range</option>
                                                    {BUDGET_RANGES.map(r => <option key={r} value={r} className="bg-background">{r}</option>)}
                                                </select>
                                                <ChevronDown className="absolute right-0 top-3.5 w-4 h-4 text-muted-foreground pointer-events-none group-focus-within:rotate-180 transition-transform" />
                                                <label htmlFor="budget" className="absolute left-0 -top-4 text-primary text-xs font-bold uppercase tracking-wider">
                                                    Project Budget
                                                </label>
                                            </div>

                                            {/* Timeline */}
                                            <div className="relative group">
                                                <select
                                                    id="timeline"
                                                    required
                                                    value={formState.timeline}
                                                    onChange={(e) => setFormState({ ...formState, timeline: e.target.value })}
                                                    className="peer w-full bg-transparent border-b-2 border-border/50 py-3 px-0 focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                                                >
                                                    <option value="" disabled className="bg-background">Expected Timeline</option>
                                                    {TIMELINES.map(t => <option key={t} value={t} className="bg-background">{t}</option>)}
                                                </select>
                                                <ChevronDown className="absolute right-0 top-3.5 w-4 h-4 text-muted-foreground pointer-events-none group-focus-within:rotate-180 transition-transform" />
                                                <label htmlFor="timeline" className="absolute left-0 -top-4 text-primary text-xs font-bold uppercase tracking-wider">
                                                    Expected Timeline
                                                </label>
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div className="relative group pt-4">
                                            <textarea
                                                id="message"
                                                required
                                                value={formState.message}
                                                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                                className="peer w-full bg-transparent border-b-2 border-border/50 py-3 px-0 focus:outline-none focus:border-primary transition-colors placeholder-transparent min-h-[140px] resize-none"
                                                placeholder="Tell us about your project"
                                            />
                                            <label
                                                htmlFor="message"
                                                className="absolute left-0 top-7 text-muted-foreground transition-all duration-300 peer-focus:top-0 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:text-sm cursor-text"
                                            >
                                                Tell us more about your requirements
                                            </label>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === "submitting"}
                                            className="group relative w-full h-16 bg-primary text-primary-foreground rounded-2xl font-bold overflow-hidden transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-primary/20"
                                        >
                                            <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                                            <div className="relative flex items-center justify-center gap-3">
                                                {status === "submitting" ? (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        <span className="text-lg">Sending your request...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                        <span className="text-lg">Send Your Proposal</span>
                                                    </>
                                                )}
                                            </div>
                                        </button>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center py-20 text-center"
                                    >
                                        <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-8">
                                            <CheckCircle2 className="w-12 h-12 text-green-500" />
                                        </div>
                                        <h3 className="text-3xl font-bold mb-4">Message Sent Successfully!</h3>
                                        <p className="text-muted-foreground md:text-lg mb-10 max-w-sm mx-auto leading-relaxed">
                                            Thank you for reaching out. A strategy expert will review your brief and get back to you within 24 hours.
                                        </p>
                                        <button
                                            onClick={() => setStatus("idle")}
                                            className="text-primary font-bold hover:underline flex items-center gap-2"
                                        >
                                            <Plus className="w-4 h-4" /> Send another message
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                <div className="container">
                    <motion.div
                        {...fadeInUp}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">What Happens After You Contact Us?</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Our onboarding process is designed to be smooth and strategic, ensuring we hit the ground running with your project.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {PROCESS_STEPS.map((step, i) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative p-8 rounded-[2rem] bg-background border border-border group hover:border-primary transition-colors"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <step.icon className="w-7 h-7 text-primary" />
                                </div>
                                <div className="absolute top-8 right-8 text-4xl font-black text-muted/10">0{i + 1}</div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 md:py-32">
                <div className="container">
                    <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
                        <motion.div {...fadeInUp}>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Common Questions</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Everything you need to know about working with our agency before we jump into a call.
                            </p>
                        </motion.div>

                        <div className="space-y-4">
                            {FAQS.map((faq, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`p-6 md:p-8 rounded-3xl border transition-all cursor-pointer ${activeFaq === i ? "bg-card border-primary/30" : "bg-transparent border-border/50 hover:bg-muted/10"
                                        }`}
                                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <h3 className="text-lg md:text-xl font-bold">{faq.q}</h3>
                                        <div className="shrink-0 w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary transition-transform duration-300">
                                            {activeFaq === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                        </div>
                                    </div>
                                    <AnimatePresence>
                                        {activeFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="pt-6 text-muted-foreground leading-relaxed">
                                                    {faq.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
                {/* Animated Orbs */}
                <div className="absolute top-1/2 left-1/4 w-[30vw] h-[30vw] bg-white opacity-10 rounded-full blur-[120px] -translate-y-1/2 animate-pulse" />
                <div className="absolute top-1/3 right-1/4 w-[25vw] h-[25vw] bg-purple-400 opacity-20 rounded-full blur-[100px] animate-pulse" />

                <div className="container relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-primary-foreground/80 md:text-xl mb-12 max-w-xl mx-auto leading-relaxed">
                            Don’t let your vision wait. Join 30+ global brands that scale with our high-performance design and engineering.
                        </p>
                        <button className="h-16 px-12 bg-white text-primary rounded-2xl text-lg font-bold hover:scale-[1.05] transition-all shadow-2xl shadow-black/20">
                            Get in Touch
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
