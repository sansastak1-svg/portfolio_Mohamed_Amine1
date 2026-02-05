import { Link } from 'react-router-dom'
import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const navigationLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
    ]

    const socialLinks = [
        { icon: Mail, href: 'mailto:contact@mohamedamine.dev', label: 'Email' },
        { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
        { icon: Github, href: 'https://github.com', label: 'GitHub' },
    ]

    return (
        <footer className="bg-secondary/50 border-t border-border/50 mt-24">
            <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
                    {/* Brand Column */}
                    <div>
                        <h3 className="font-syne font-bold text-xl mb-2">Mohamed Amine Rahib</h3>
                        <p className="text-muted-foreground text-sm">
                            Digital Marketer & Website Developer
                        </p>
                    </div>

                    {/* Navigation Column */}
                    <div>
                        <h4 className="font-syne font-semibold mb-4">Navigation</h4>
                        <nav className="flex flex-col gap-2">
                            {navigationLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="text-muted-foreground text-sm hover:text-primary transition-colors duration-300"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 className="font-syne font-semibold mb-4">Contact</h4>
                        <div className="flex flex-col gap-2 text-sm">
                            <p className="text-muted-foreground">Marrakech, Morocco</p>
                            <a
                                href="mailto:contact@mohamedamine.dev"
                                className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2"
                            >
                                contact@mohamedamine.dev
                                <ExternalLink size={14} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-muted-foreground text-sm">
                        © {currentYear} Mohamed Amine Rahib. All rights reserved.
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => {
                            const Icon = social.icon
                            return (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg p-2 transition-all duration-300 transform hover:scale-110"
                                >
                                    <Icon size={20} />
                                </a>
                            )
                        })}
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
