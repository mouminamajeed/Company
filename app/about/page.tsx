/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Heart,
  MessageSquare,
  Zap,
  Shield,
  Target,
  Lightbulb,
  Users,
  Code2,
  Palette,
  Rocket,
  CheckCircle2,
  Building2,
  Briefcase,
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
            About Us
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
          >
            We're a Small Team That{" "}
            <span className="gradient-text">Cares Deeply</span> About Great Work
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            We're designers and developers who believe that exceptional websites
            don't just look good — they perform, convert, and grow with your
            business.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="pt-4"
          >
            <Button
              asChild
              className="rounded-full gradient-bg hover:opacity-90 h-12 px-8"
            >
              <Link href="/contact" className="flex items-center gap-2">
                Work With Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// OUR STORY SECTION
// ============================================

function StorySection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Heart className="w-3.5 h-3.5" />
              Our Story
            </span>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Born From Frustration With the Status Quo
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We started this agency after years of watching businesses
                struggle with agencies that over-promised and under-delivered.
                Slow timelines, bloated code, designs that looked pretty but
                didn't convert — it was the same story everywhere.
              </p>
              <p>
                So we decided to do things differently. We built a team that
                genuinely cares about the craft — designers who obsess over
                every pixel, developers who write clean, maintainable code, and
                strategists who understand that a website is a business tool,
                not just a digital brochure.
              </p>
              <p>
                Today, we work with startups, growing businesses, and
                established brands who share our values: quality over speed,
                clarity over complexity, and results over vanity metrics.
              </p>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 via-purple-500/10 to-blue-500/10 border border-border/50 flex items-center justify-center overflow-hidden">
              {/* Abstract pattern */}
              <div className="absolute inset-0 grid-pattern opacity-30" />

              {/* Stats overlay */}
              <div className="relative z-10 text-center space-y-4 p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50">
                    <p className="text-3xl font-bold text-primary">50+</p>
                    <p className="text-sm text-muted-foreground">
                      Projects Delivered
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50">
                    <p className="text-3xl font-bold text-primary">100%</p>
                    <p className="text-sm text-muted-foreground">
                      Client Satisfaction
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50">
                    <p className="text-3xl font-bold text-primary">3+</p>
                    <p className="text-sm text-muted-foreground">
                      Years Experience
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50">
                    <p className="text-3xl font-bold text-primary">15+</p>
                    <p className="text-sm text-muted-foreground">
                      Countries Served
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// MISSION & VALUES SECTION
// ============================================

const values = [
  {
    icon: Target,
    title: "Quality Over Quantity",
    description:
      "We take on fewer projects so we can give each one the attention it deserves. No rushing, no cutting corners.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "No jargon, no disappearing acts. We keep you in the loop with regular updates and honest conversations.",
  },
  {
    icon: Lightbulb,
    title: "Long-Term Thinking",
    description:
      "We build for scale and sustainability. Your website should grow with your business, not hold it back.",
  },
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Fast load times, clean code, and accessibility aren't afterthoughts — they're built into everything we do.",
  },
  {
    icon: Palette,
    title: "Design With Purpose",
    description:
      "Every design decision is intentional. We create interfaces that look great and drive real business results.",
  },
  {
    icon: Shield,
    title: "Honest & Transparent",
    description:
      "We'll tell you what's working, what's not, and what we recommend — even if it means less work for us.",
  },
];

function ValuesSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <SectionHeader
          badge="What We Believe"
          title="Our Values Guide Everything We Do"
          description="These aren't just words on a wall. They're the principles we use to make decisions, treat clients, and build our team."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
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
// WHAT MAKES US DIFFERENT SECTION
// ============================================

const differentiators = [
  {
    icon: Code2,
    title: "Design + Development Under One Roof",
    description:
      "No hand-off headaches. Our designers and developers work together from day one, ensuring a seamless process and a polished final product.",
  },
  {
    icon: Zap,
    title: "Obsessed With Performance",
    description:
      "We don't just make things look good — we make them fast. Every site we build is optimized for Core Web Vitals and real-world performance.",
  },
  {
    icon: Users,
    title: "We Work Like Partners, Not Vendors",
    description:
      "We're invested in your success. We'll push back when we disagree, celebrate your wins, and think about what's best for your business.",
  },
  {
    icon: Rocket,
    title: "Built for Growth",
    description:
      "Our code is clean, scalable, and documented. When your business grows, your website won't be the bottleneck.",
  },
];

function DifferentiatorsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          badge="Why Work With Us"
          title="What Makes Us Different"
          description="There are a lot of agencies out there. Here's why our clients choose to work with us."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-5 p-6 rounded-xl border border-border/30 hover:border-primary/20 bg-card/50 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================
// OUR PROCESS (SHORT VERSION)
// ============================================

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We learn about your business, goals, and audience.",
  },
  {
    step: "02",
    title: "Design",
    description: "We create mockups and prototypes for your approval.",
  },
  {
    step: "03",
    title: "Develop",
    description: "We build your site with clean, performant code.",
  },
  {
    step: "04",
    title: "Launch",
    description: "We deploy, test, and hand over with full support.",
  },
];

function ProcessSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <SectionHeader
          badge="How We Work"
          title="A Simple, Proven Process"
          description="No surprises, no scope creep. Just a clear path from idea to launch."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-6 rounded-xl bg-card border border-border/50 text-center"
            >
              <span className="text-4xl font-bold text-primary/20">
                {step.step}
              </span>
              <h3 className="text-lg font-semibold mt-2 mb-1">{step.title}</h3>
              <p className="text-sm text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Button variant="outline" asChild className="rounded-full">
            <Link href="/services">
              Learn More About Our Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// WHO WE WORK WITH SECTION
// ============================================

const clientTypes = [
  {
    icon: Rocket,
    title: "Startups",
    description:
      "Early-stage companies looking to make a strong first impression with a professional, scalable website.",
  },
  {
    icon: Building2,
    title: "Growing Businesses",
    description:
      "Established companies ready to level up their digital presence and drive more conversions.",
  },
  {
    icon: Briefcase,
    title: "SaaS Companies",
    description:
      "Software companies that need high-converting landing pages and product websites.",
  },
  {
    icon: Heart,
    title: "Quality-Focused Founders",
    description:
      "Leaders who understand that cutting corners on their website means cutting corners on their brand.",
  },
];

function WhoWeWorkWithSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Users className="w-3.5 h-3.5" />
              Who We Work With
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              We're a Great Fit If You...
            </h2>
            <ul className="space-y-3">
              {[
                "Value quality over the cheapest option",
                "Want a website that actually drives results",
                "Appreciate clear communication and no surprises",
                "Think of your website as an investment, not an expense",
                "Are ready to collaborate closely with your design team",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4"
          >
            {clientTypes.map((type) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.title}
                  variants={fadeInUp}
                  className="p-5 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{type.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {type.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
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
              Let's Build Something Great Together
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10"
            >
              We'd love to hear about your project. Book a free call and let's
              explore how we can help bring your vision to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="h-14 px-8 text-base rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                asChild
              >
                <Link href="/contact">
                  Let's Talk About Your Project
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

export default function AboutPage() {
  return (
    <div className="flex flex-col overflow-hidden">
      <HeroSection />
      <StorySection />
      <ValuesSection />
      <DifferentiatorsSection />
      <ProcessSection />
      <WhoWeWorkWithSection />
      <CTASection />
    </div>
  );
}
