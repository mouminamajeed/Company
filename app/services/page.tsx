/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Palette,
  Code2,
  Rocket,
  Gauge,
  Wrench,
  PenTool,
  Lightbulb,
  CheckCircle2,
  Users,
  MessageSquare,
  Clock,
  Shield,
  Globe,
  ChevronDown,
  Briefcase,
  Calendar,
  Handshake,
} from "lucide-react";

// ============================================
// ANIMATION VARIANTS
// ============================================

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// ============================================
// SECTION HEADER COMPONENT
// ============================================

function SectionHeader({
  badge,
  title,
  description,
  center = true,
}: {
  badge?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      className={`max-w-3xl ${center ? "mx-auto text-center" : ""} mb-12 md:mb-16`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      {badge && (
        <motion.span
          variants={fadeInUp}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {badge}
        </motion.span>
      )}
      <motion.h2
        variants={fadeInUp}
        className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeInUp}
          className="text-lg text-muted-foreground leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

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
            Our Services
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
          >
            Design & Development{" "}
            <span className="gradient-text">That Drives Results</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            From strategy to launch, we provide end-to-end web solutions that
            help startups and growing businesses build a powerful online
            presence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <Button
              asChild
              className="rounded-full gradient-bg hover:opacity-90 h-12 px-8"
            >
              <Link href="/contact" className="flex items-center gap-2">
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              asChild
              className="rounded-full h-12 px-8"
            >
              <Link href="/portfolio">View Our Work</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// SERVICES OVERVIEW
// ============================================

function ServicesOverview() {
  return (
    <section className="py-12 border-y bg-muted/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We don't just build websites — we craft{" "}
            <strong className="text-foreground">
              strategic digital experiences
            </strong>{" "}
            that align with your business goals. Every project starts with
            understanding your unique challenges, and every solution is built
            for <strong className="text-foreground">long-term value</strong>,
            not quick fixes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// CORE SERVICES SECTION
// ============================================

const coreServices = [
  {
    icon: Palette,
    title: "UI/UX Design",
    summary: "User-centered design that's both beautiful and functional.",
    benefits: [
      "Intuitive user experiences that increase conversions",
      "Design systems that scale with your product",
      "Prototypes you can test before development",
    ],
    useCases:
      "Startups building products, companies redesigning existing apps, teams needing design systems.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: PenTool,
    title: "Web Design",
    summary:
      "Stunning marketing websites that capture your brand and convert visitors.",
    benefits: [
      "Designs that stand out from competitors",
      "Mobile-first, responsive layouts",
      "Optimized for conversions and engagement",
    ],
    useCases:
      "Businesses launching new brands, companies refreshing their online presence, marketing teams.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Code2,
    title: "Web Development",
    summary: "Modern, scalable websites built with the latest technologies.",
    benefits: [
      "Fast load times and excellent performance",
      "Clean, maintainable code that scales",
      "SEO-friendly architecture from the ground up",
    ],
    useCases:
      "Companies needing custom functionality, businesses outgrowing basic website builders.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Rocket,
    title: "SaaS & Startup Development",
    summary: "Launch-ready products for startups and software companies.",
    benefits: [
      "MVPs that validate your idea quickly",
      "Scalable architecture for growth",
      "User dashboards and admin panels",
    ],
    useCases:
      "Founders launching new products, startups building MVPs, SaaS companies needing landing pages.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: Gauge,
    title: "Performance & SEO",
    summary: "Make your website fast, accessible, and easy to find.",
    benefits: [
      "Improved Core Web Vitals scores",
      "Higher search engine rankings",
      "Better user experience and lower bounce rates",
    ],
    useCases:
      "Websites with slow load times, businesses investing in organic traffic, UX-focused teams.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    summary: "Keep your website secure, updated, and running smoothly.",
    benefits: [
      "Regular updates and security patches",
      "Performance monitoring and optimization",
      "Priority support when you need it",
    ],
    useCases:
      "Businesses without in-house developers, companies needing ongoing technical support.",
    color: "from-slate-500 to-zinc-500",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof coreServices)[0];
  index: number;
}) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300"
    >
      {/* Gradient hover background */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
      />

      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>

      <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
      <p className="text-muted-foreground mb-4">{service.summary}</p>

      {/* Benefits */}
      <ul className="space-y-2 mb-4">
        {service.benefits.map((benefit, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{benefit}</span>
          </li>
        ))}
      </ul>

      {/* Use cases */}
      <div className="pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Ideal for:</span>{" "}
          {service.useCases}
        </p>
      </div>
    </motion.div>
  );
}

function CoreServicesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          badge="What We Offer"
          title="Services Designed to Grow Your Business"
          description="Each service is tailored to deliver measurable results. We focus on quality, not quantity — and every project gets our full attention."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreServices.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// PROCESS SECTION
// ============================================

const processSteps = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Discovery & Requirements",
    description:
      "We start by understanding your business, goals, and target audience. This phase includes stakeholder interviews, competitor analysis, and defining project scope.",
  },
  {
    step: "02",
    icon: PenTool,
    title: "Design & Validation",
    description:
      "We create wireframes and high-fidelity designs for your approval. You'll see exactly what we're building before any code is written.",
  },
  {
    step: "03",
    icon: Code2,
    title: "Development & QA",
    description:
      "Our developers build your site with clean, maintainable code. Rigorous testing ensures everything works perfectly across devices and browsers.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Launch & Support",
    description:
      "We handle deployment, monitor performance, and provide ongoing support. Your success doesn't end at launch — we're here for the long term.",
  },
];

function ProcessSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <SectionHeader
          badge="Our Process"
          title="A Clear Path From Idea to Launch"
          description="No surprises, no scope creep. Our proven process keeps projects on track and ensures you know exactly what to expect at every stage."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative p-6 rounded-xl bg-card border border-border/50"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-3xl font-bold text-primary/20">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================
// ENGAGEMENT MODELS SECTION
// ============================================

const engagementModels = [
  {
    icon: Briefcase,
    title: "Fixed-Price Projects",
    description:
      "Best for well-defined projects with clear scope. You know the cost upfront, and we deliver on time and budget.",
    ideal: "Website redesigns, landing pages, MVPs with defined features",
  },
  {
    icon: Calendar,
    title: "Monthly Retainers",
    description:
      "Ongoing design and development support on a predictable monthly basis. Perfect for continuous improvements.",
    ideal: "Growing businesses, ongoing maintenance, regular updates",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    description:
      "We become an extension of your team. Embedded collaboration for complex, evolving projects.",
    ideal: "Startups, product companies, businesses without in-house dev teams",
  },
];

function EngagementModelsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          badge="How We Work Together"
          title="Flexible Engagement Models"
          description="Choose the working style that fits your needs. We adapt to how you work, not the other way around."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {engagementModels.map((model) => {
            const Icon = model.icon;
            return (
              <motion.div
                key={model.title}
                variants={fadeInUp}
                className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{model.title}</h3>
                <p className="text-muted-foreground mb-4">
                  {model.description}
                </p>
                <p className="text-sm">
                  <span className="font-medium text-foreground">
                    Ideal for:
                  </span>{" "}
                  <span className="text-muted-foreground">{model.ideal}</span>
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// WHY CLIENTS CHOOSE US SECTION
// ============================================

const whyChooseUs = [
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "Regular updates, honest feedback, and no jargon. You'll always know where your project stands.",
  },
  {
    icon: Clock,
    title: "Predictable Timelines",
    description:
      "We set realistic deadlines and stick to them. No endless delays or missed milestones.",
  },
  {
    icon: Code2,
    title: "Clean, Maintainable Code",
    description:
      "Our code is documented, scalable, and built to last. Future developers will thank you.",
  },
  {
    icon: Users,
    title: "Design + Dev Under One Roof",
    description:
      "No hand-off headaches. Our designers and developers work together from day one.",
  },
  {
    icon: Globe,
    title: "Global Experience",
    description:
      "We've successfully delivered projects for clients across the US, EU, and beyond.",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description:
      "We stand behind our work. If something's not right, we'll make it right — no questions asked.",
  },
];

function WhyChooseUsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <SectionHeader
          badge="Why Work With Us"
          title="What Sets Us Apart"
          description="We're not the cheapest option, but we deliver value that lasts. Here's why clients choose to work with us."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {whyChooseUs.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="flex gap-4 p-5 rounded-xl bg-card/50 border border-border/30"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// FAQ SECTION
// ============================================

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on scope, but most marketing websites take 4-8 weeks. Complex web applications can take 2-4 months. We'll provide a detailed timeline during our discovery phase.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Absolutely. We love working with startups and have experience building MVPs, pitch decks, and launch-ready products. We understand budget constraints and can suggest phased approaches.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. We offer maintenance packages and monthly retainers for ongoing updates, security patches, and improvements. Many clients continue working with us long after the initial launch.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We primarily work with React, Next.js, TypeScript, and Tailwind CSS for frontend. For backend, we use Node.js, Python, and various databases depending on the project needs.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free consultation call. We'll discuss your project, understand your goals, and determine if we're a good fit. If we are, we'll send you a detailed proposal within a few days.",
  },
  {
    question: "What's your pricing structure?",
    answer:
      "We offer fixed-price projects, monthly retainers, and hourly consulting. Pricing depends on scope and complexity. We're transparent about costs and there are never hidden fees.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-border/50 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <span className="font-semibold group-hover:text-primary transition-colors">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-muted-foreground leading-relaxed">
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

function FAQSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          badge="FAQ"
          title="Frequently Asked Questions"
          description="Got questions? We've got answers. If you don't see what you're looking for, feel free to reach out."
        />

        <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border/50 p-6 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem key={faq.question} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// FINAL CTA SECTION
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
              Ready to Start Your Project?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10"
            >
              Book a free consultation and let's discuss how we can help you
              achieve your goals. No pressure, no sales pitch — just an honest
              conversation.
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
                  Start Your Project
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================

export default function ServicesPage() {
  return (
    <div className="flex flex-col overflow-hidden">
      <HeroSection />
      <ServicesOverview />
      <CoreServicesSection />
      <ProcessSection />
      <EngagementModelsSection />
      <WhyChooseUsSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}
