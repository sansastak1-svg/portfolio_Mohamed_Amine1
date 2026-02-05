import { useState } from 'react'

import ProjectCard from '../components/ProjectCard'
import { Code2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState("all")

    const categories = [
        { id: "all", label: "All Projects" },
        { id: "web", label: "Web Development" },
        { id: "mobile", label: "Mobile Apps" },
        { id: "marketing", label: "Marketing" },
        { id: "design", label: "Design" }
    ]

    const allProjects = [
        {
            id: 1,
            title: "E-Commerce Platform",
            category: "web",
            description: "A full-stack e-commerce solution with real-time analytics, inventory management, and integrated payment processing.",
            image: "/eCommerce-Website-Features-.jpg",
            tags: ["React", "Node.js", "MongoDB", "Stripe"],
            role: "Full Stack Developer",
            liveLink: "#",
            caseStudyLink: "#"
        },
        {
            id: 2,
            title: "SaaS Analytics Dashboard",
            category: "web",
            description: "High-performance analytics dashboard built for marketing teams with real-time data visualization and reporting.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
            tags: ["Next.js", "TypeScript", "Tailwind", "D3.js"],
            role: "Frontend Developer",
            liveLink: "#",
            caseStudyLink: "#"
        },
        {
            id: 3,
            title: "Mobile Fitness App",
            category: "mobile",
            description: "Cross-platform mobile application featuring workout tracking, social sharing, and offline-first architecture.",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
            tags: ["Flutter", "Firebase", "Dart", "Machine Learning"],
            role: "Mobile Developer",
            liveLink: "#",
            caseStudyLink: "#"
        },
        {
            id: 4,
            title: "Digital Marketing Campaign",
            category: "marketing",
            description: "Comprehensive digital marketing campaign for a retail brand resulting in 200% ROI increase over 3 months.",
            image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&h=400&fit=crop",
            tags: ["Meta Ads", "Google Ads", "Analytics"],
            role: "Performance Marketer",
            caseStudyLink: "#"
        },
        {
            id: 5,
            title: "Brand Identity System",
            category: "design",
            description: "Complete visual identity and design system for a fintech startup, including logo, typography, and UI kit.",
            image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
            tags: ["Figma", "Design System", "UI/UX"],
            role: "Design Lead",
            liveLink: "#"
        },
        {
            id: 6,
            title: "CRO Audit & Optimization",
            category: "marketing",
            description: "Detailed conversion rate optimization audit and implementation for a high-traffic e-commerce site.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
            tags: ["A/B Testing", "Analytics", "UX Research"],
            role: "CRO Consultant",
            caseStudyLink: "#"
        },
        {
            id: 7,
            title: "Personal Finance App",
            category: "mobile",
            description: "React Native mobile application for personal finance management with bank synchronization.",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
            tags: ["React Native", "Firebase", "Chart.js"],
            role: "Full Stack Developer",
            liveLink: "#"
        },
        {
            id: 8,
            title: "Content Strategy",
            category: "marketing",
            description: "SEO-driven content strategy that increased organic traffic by 150% in 6 months.",
            image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=400&fit=crop",
            tags: ["SEO", "Content Strategy", "Analytics"],
            role: "Marketing Strategist",
            caseStudyLink: "#"
        },
        {
            id: 9,
            title: "Enterprise Portal",
            category: "web",
            description: "Secure enterprise portal for internal document management and workflow automation.",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
            tags: ["React", "Node.js", "PostgreSQL", "Socket.io"],
            role: "Full Stack Developer",
            liveLink: "#"
        }
    ]

    const filteredProjects = activeCategory === "all"
        ? allProjects
        : allProjects.filter(p => p.category === activeCategory)

    return (
        <div className="flex flex-col pt-20">
            {/* Hero Section */}
            <section className="py-24 md:py-32 max-w-4xl mx-auto px-4 md:px-6 text-center animate-fade-in-up">
                <h1 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
                    Projects & Case Studies
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                    A comprehensive collection of my work across web development, mobile apps, digital marketing,
                    and design. Each project represents a unique challenge and solution.
                </p>
            </section>

            {/* Filter Section */}
            <section className="py-12 border-t border-border/30 sticky top-16 md:top-20 bg-background/80 backdrop-blur-md z-40">
                <div className="max-w-6xl mx-auto px-4 md:px-6">
                    <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={cn(
                                    "px-4 md:px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 border",
                                    activeCategory === category.id
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-secondary/50 text-foreground border-border/50 hover:border-primary/50"
                                )}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-12 md:py-24 max-w-6xl mx-auto px-4 md:px-6">
                {filteredProjects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 animate-fade-in">
                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                title={project.title}
                                description={project.description}
                                image={project.image}
                                tags={project.tags}
                                role={project.role}
                                liveLink={project.liveLink}
                                caseStudyLink={project.caseStudyLink}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 text-muted-foreground">
                        <p className="text-lg">No projects found in this category.</p>
                        <button
                            onClick={() => setActiveCategory("all")}
                            className="mt-4 text-primary hover:underline hover:text-primary/80 transition-colors"
                        >
                            View all projects
                        </button>
                    </div>
                )}
            </section>

            {/* CTA Section */}
            <section className="py-24 md:py-32 border-t border-border/30 bg-secondary/20">
                <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
                    <h2 className="font-syne font-bold text-3xl md:text-4xl mb-6">Have a Project in Mind?</h2>
                    <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                        I'm available for web development, app development, marketing strategy, and design projects.
                        Let's discuss how we can bring your vision to life.
                    </p>
                    <a
                        href="/#contact"
                        className="inline-flex bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:bg-primary/90 transition-all duration-300 items-center gap-2 group"
                    >
                        Start Your Project
                        <Code2 className="group-hover:rotate-12 transition-transform duration-300" />
                    </a>
                </div>
            </section>
        </div>
    )
}

export default Projects
