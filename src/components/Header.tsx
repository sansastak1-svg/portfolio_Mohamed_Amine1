import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const location = useLocation()

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
    ]

    const isActive = (path: string) => location.pathname === path

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="font-syne font-bold text-xl md:text-2xl text-foreground hover:text-primary transition-colors duration-300"
                    >
                        MAR
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={cn(
                                    "relative font-medium text-sm transition-colors duration-300 group",
                                    isActive(link.path) ? "text-primary" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <a
                        href="/#contact"
                        className="hidden md:block bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium text-sm hover:scale-105 hover:bg-primary/90 transition-all duration-300"
                    >
                        Contact Me
                    </a>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-foreground hover:text-primary transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={cn(
                                        "font-medium text-sm py-2 transition-colors duration-300",
                                        isActive(link.path) ? "text-primary" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <a
                                href="/#contact"
                                onClick={() => setMobileMenuOpen(false)}
                                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium text-sm text-center hover:bg-primary/90 transition-all duration-300 mt-2"
                            >
                                Contact Me
                            </a>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header
