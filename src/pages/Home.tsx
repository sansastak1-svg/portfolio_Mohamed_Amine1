import { Code2, Zap, ArrowDown } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import ContactSection from '../components/ContactSection'

const Home = () => {
    const featuredProjects = [
        {
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce solution with real-time analytics, inventory management, and integrated payment processing.",
            image: "/eCommerce-Website-Features-.jpg",
            tags: ["React", "Node.js", "MongoDB"],
            role: "Full Stack Developer",
            liveLink: "#",
            caseStudyLink: "#",
        },
        {
            title: "SaaS Dashboard",
            description: "High-performance analytics dashboard built for marketing teams with real-time data visualization and reporting.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
            tags: ["Next.js", "TypeScript", "Tailwind"],
            role: "Frontend Developer",
            liveLink: "#",
            caseStudyLink: "#",
        },
        {
            title: "Mobile App Design",
            description: "Cross-platform mobile application with Flutter, featuring offline-first architecture and seamless UX.",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
            tags: ["Flutter", "Firebase", "Dart"],
            role: "Mobile Developer",
            liveLink: "#",
            caseStudyLink: "#",
        },
    ]

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative min-h-[100dvh] pt-20 pb-10 flex flex-col justify-center overflow-hidden">
                {/* Background Effects */}
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-pulse opacity-40 pointer-events-none" />
                <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-pulse opacity-40 pointer-events-none" />
                <div
                    className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
                    style={{
                        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px'
                    }}
                />

                <div className="max-w-7xl mx-auto px-4 md:px-6 w-full z-10">
                    <div className=" grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 items-center">
                        {/* Left Column (Developer) */}
                        <div className="order-2 lg:order-1 text-center lg:text-left animate-slide-in-right" style={{ animationDelay: '0.1s' }}>
                            <h1 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl mb-4 text-foreground">
                                Developer
                            </h1>
                            <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto lg:mx-0">
                                Building high-performance websites and web applications.
                            </p>
                        </div>

                        {/* Center Column (Image) */}
                        <div className="order-1 lg:order-2 flex justify-center relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Paint Brush Accents */}
                            <div className="absolute bottom-10 -left-10 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-xl opacity-60 mix-blend-screen animate-glow-pulse" />
                            <div className="absolute top-10 -right-10 w-20 h-20 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full blur-xl opacity-60 mix-blend-screen animate-glow-pulse" style={{ animationDelay: '1s' }} />

                            <img
                                src="/hero.png"
                                alt="Mohamed Amine Rahib"
                                className="relative z-10 w-[280px] sm:w-[350px] md:w-[450px] lg:w-[500px] object-contain transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110 drop-shadow-2xl"
                            />
                        </div>

                        {/* Right Column (Marketer) */}
                        <div className="order-3 text-center lg:text-right animate-slide-in-right" style={{ animationDirection: 'reverse', animationDelay: '0.1s' }}>
                            <h1 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl mb-4 text-foreground">
                                Marketer
                            </h1>
                            <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto lg:ml-auto lg:mr-0">
                                Scaling businesses through AI, automation, and data-driven strategies.
                            </p>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="mt-16 pt-12 border-t border-border/30 grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <div>
                            <span className="block font-syne font-bold text-2xl md:text-4xl text-primary mb-1">50+</span>
                            <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">Projects Completed</span>
                        </div>
                        <div>
                            <span className="block font-syne font-bold text-2xl md:text-4xl text-accent mb-1">100%</span>
                            <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">Client Satisfaction</span>
                        </div>
                        <div>
                            <span className="block font-syne font-bold text-2xl md:text-4xl text-primary mb-1">5+</span>
                            <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">Years Experience</span>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                        <a
                            href="#projects"
                            className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:bg-primary/90 transition-all duration-300 flex items-center gap-2 group"
                        >
                            <Code2 className="group-hover:rotate-12 transition-transform duration-300" />
                            View My Work
                        </a>
                        <a
                            href="#contact"
                            className="bg-secondary border border-primary/30 text-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-secondary/80 hover:border-primary/60 transition-all duration-300 flex items-center gap-2 group"
                        >
                            <Zap className="group-hover:rotate-12 transition-transform duration-300 text-primary" />
                            Contact Me
                        </a>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="mt-12 text-center animate-bounce">
                        <p className="text-sm text-muted-foreground mb-2">Scroll to explore</p>
                        <ArrowDown className="mx-auto text-muted-foreground" size={20} />
                    </div>
                </div>
            </section>

            {/* Featured Projects Section */}
            <section id="projects" className="py-24 md:py-32 border-t border-border/30 bg-background">
                <div className="max-w-6xl mx-auto px-4 md:px-6">
                    <SectionTitle
                        eyebrow="Portfolio"
                        title="Featured Projects"
                        description="A selection of my best work across web development, design, and digital marketing."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {featuredProjects.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <a
                            href="/projects"
                            className="inline-block border-2 border-primary/50 text-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/10 hover:border-primary transition-all duration-300"
                        >
                            View All Projects →
                        </a>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-24 md:py-32 border-t border-border/30">
                <div className="max-w-4xl mx-auto px-4 md:px-6">
                    <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px]" />
                        <div className="relative z-10">
                            <h2 className="font-syne font-bold text-3xl md:text-4xl mb-4">
                                Ready to Scale Your Business?
                            </h2>
                            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                                Let's work together to build a website that converts and a marketing strategy that grows.
                            </p>
                            <a
                                href="#contact"
                                className="inline-flex bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:bg-primary/90 transition-all duration-300 items-center gap-2 group/btn"
                            >
                                Start a Project
                                <Code2 className="group-hover/btn:rotate-12 transition-transform duration-300" />
                            </a>
                        </div>

                        {/* Background decorations */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <ContactSection />
        </div>
    )
}

export default Home
