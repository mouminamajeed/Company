import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"

const footerLinks = {
    services: [
        { label: "UI/UX Design", href: "/services/ui-ux" },
        { label: "Web Design", href: "/services/web-design" },
        { label: "Web Development", href: "/services/web-development" },
        { label: "Performance & SEO", href: "/services/seo" },
    ],
    company: [
        { label: "About Us", href: "/about" },
        { label: "Our Work", href: "/portfolio" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
    ],
    social: [
        { label: "Twitter", href: "https://twitter.com" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Dribbble", href: "https://dribbble.com" },
        { label: "GitHub", href: "https://github.com" },
    ]
}

export function Footer() {
    return (
        <footer className="border-t bg-muted/30">
            {/* Main Footer */}
            <div className="container py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
                    {/* Brand Column */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link href="/" className="flex items-center space-x-2 group">
                            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">A</span>
                            </div>
                            <span className="text-xl font-bold group-hover:text-primary transition-colors">
                                Agency
                            </span>
                        </Link>
                        <p className="text-muted-foreground leading-relaxed max-w-sm">
                            A design-focused web agency helping startups and growing businesses
                            craft stunning, high-performance websites that drive real results.
                        </p>
                        <div className="space-y-3 text-sm">
                            <a
                                href="mailto:hello@agency.com"
                                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                                hello@agency.com
                            </a>
                            <a
                                href="tel:+1234567890"
                                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                +1 (234) 567-890
                            </a>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <MapPin className="w-4 h-4" />
                                San Francisco, CA
                            </div>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div className="lg:col-span-2">
                        <h3 className="font-semibold mb-4">Services</h3>
                        <ul className="space-y-3 text-sm">
                            {footerLinks.services.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div className="lg:col-span-2">
                        <h3 className="font-semibold mb-4">Company</h3>
                        <ul className="space-y-3 text-sm">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Column */}
                    <div className="lg:col-span-2">
                        <h3 className="font-semibold mb-4">Connect</h3>
                        <ul className="space-y-3 text-sm">
                            {footerLinks.social.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors group"
                                    >
                                        {link.label}
                                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div className="lg:col-span-2">
                        <h3 className="font-semibold mb-4">Stay Updated</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Get insights on design and development delivered to your inbox.
                        </p>
                        <form className="space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2.5 text-sm rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                            />
                            <button
                                type="submit"
                                className="w-full px-4 py-2.5 text-sm font-medium rounded-lg gradient-bg text-white hover:opacity-90 transition-opacity"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t">
                <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Agency. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="hover:text-foreground transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-foreground transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
