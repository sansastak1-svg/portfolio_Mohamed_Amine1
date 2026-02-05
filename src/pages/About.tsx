import SectionTitle from '../components/SectionTitle'
import SkillCard from '../components/SkillCard'
import { Code2, Megaphone, Target, TrendingUp, Users, Zap, CheckCircle2 } from 'lucide-react'

const About = () => {
    const skills = [
        {
            icon: Code2,
            title: "Web Development",
            skills: ["HTML, CSS, JavaScript", "React & Next.js", "Responsive Design", "Web Performance", "Web Apps & Dashboards"]
        },
        {
            icon: Megaphone,
            title: "Digital Marketing",
            skills: ["Meta Ads (Facebook & Instagram)", "Google Ads", "Conversion Tracking", "Funnel Building", "Retargeting"]
        },
        {
            icon: Target,
            title: "CRO & Analytics",
            skills: ["Conversion Rate Optimization", "Google Analytics 4", "A/B Testing", "User Behavior Analysis", "Performance Metrics"]
        },
        {
            icon: TrendingUp,
            title: "Mobile Development",
            skills: ["Flutter App Development", "Cross-Platform Apps", "Mobile UI/UX", "Firebase Integration", "App Performance"]
        },
        {
            icon: Users,
            title: "Tools & Systems",
            skills: ["VS Code", "Git & GitHub", "AI Automation Tools", "Analytics Platforms", "Design Tools"]
        },
        {
            icon: Zap,
            title: "Strategies",
            skills: ["Growth Hacking", "Performance Marketing", "Brand Development", "User Experience Design", "Business Optimization"]
        }
    ]

    const processSteps = [
        { step: "01", title: "Discovery & Strategy", description: "Understanding your goals, audience, and competitive landscape to build a solid foundation." },
        { step: "02", title: "Design & Development", description: "Creating beautiful, high-performance websites optimized for conversions and user experience." },
        { step: "03", title: "Marketing Setup", description: "Implementing tracking, analytics, and paid advertising strategies to drive targeted traffic." },
        { step: "04", title: "Optimization & Growth", description: "Continuous testing, analysis, and refinement to maximize ROI and scale results." }
    ]

    return (
        <div className="flex flex-col pt-20">
            {/* Hero Section */}
            <section className="py-24 md:py-32 max-w-4xl mx-auto px-4 md:px-6 text-center animate-fade-in-up">
                <h1 className="font-syne font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
                    About Me
                </h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                    I'm Mohamed Amine Rahib, a Digital Marketer and Website Developer based in Marrakech, Morocco.
                    I specialize in building modern, fast, and conversion-focused websites while helping brands
                    grow through paid advertising and data-driven marketing strategies.
                </p>
            </section>

            {/* Main Story */}
            <section className="py-24 md:py-32 border-t border-border/30">
                <div className="max-w-4xl mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 space-y-6">
                            <h2 className="font-syne font-bold text-2xl md:text-3xl mb-4">
                                The Intersection of Design, Development & Marketing
                            </h2>
                            <p className="text-muted-foreground">
                                My journey began with a curiosity about how things work on the web. That curiosity quickly
                                evolved into a passion for creating digital experiences that not only look good but also
                                perform exceptionally well.
                            </p>
                            <p className="text-muted-foreground">
                                Today, I bridge the gap between technical development and strategic marketing. I don't just
                                build websites; I build growth engines for businesses. My approach combines technical
                                expertise with marketing psychology to create solutions that drive real business results.
                            </p>

                            <div className="space-y-3 pt-4">
                                {[
                                    "Performance First - Every pixel, every line of code matters",
                                    "Data Driven - Decisions based on metrics, not gut feeling",
                                    "User Centric - Building for the end user always",
                                    "Results Focused - Success is measured by conversions, not vanity metrics"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                                        <span className="text-foreground font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            {/* Stats Card */}
                            <div className="bg-card border border-border/50 rounded-xl p-6">
                                <div className="space-y-4">
                                    <div className="pb-4 border-b border-border/50">
                                        <span className="block font-syne font-bold text-3xl text-primary">5+</span>
                                        <span className="text-sm text-muted-foreground">Years Experience</span>
                                    </div>
                                    <div className="pb-4 border-b border-border/50">
                                        <span className="block font-syne font-bold text-3xl text-accent">50+</span>
                                        <span className="text-sm text-muted-foreground">Projects Completed</span>
                                    </div>
                                    <div>
                                        <span className="block font-syne font-bold text-3xl text-primary">100%</span>
                                        <span className="text-sm text-muted-foreground">Satisfaction</span>
                                    </div>
                                </div>
                            </div>

                            {/* Location Card */}
                            <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30 rounded-xl p-6">
                                <h3 className="font-syne font-bold text-lg mb-2">Location</h3>
                                <p className="text-foreground font-medium mb-1">Marrakech, Morocco</p>
                                <p className="text-xs text-muted-foreground">Available for remote projects worldwide</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="py-24 md:py-32 border-t border-border/30 bg-secondary/20">
                <div className="max-w-6xl mx-auto px-4 md:px-6">
                    <SectionTitle
                        eyebrow="Expertise"
                        title="What I Do Best"
                        description="A comprehensive overview of my skills across development, design, and marketing."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {skills.map((skill, index) => (
                            <SkillCard key={index} {...skill} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 md:py-32 border-t border-border/30">
                <div className="max-w-4xl mx-auto px-4 md:px-6">
                    <SectionTitle
                        eyebrow="Workflow"
                        title="How I Work"
                        description="My proven process for delivering exceptional results."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {processSteps.map((process, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border/50 rounded-xl p-8 hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
                            >
                                <span className="block text-4xl font-syne font-bold text-primary/30 mb-4 group-hover:text-primary/50 transition-colors">
                                    {process.step}
                                </span>
                                <h3 className="font-syne font-bold text-xl mb-3">{process.title}</h3>
                                <p className="text-muted-foreground text-sm">{process.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 md:py-32 border-t border-border/30 bg-gradient-to-b from-background to-secondary/20">
                <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
                    <h2 className="font-syne font-bold text-3xl md:text-4xl mb-6">Let's Work Together</h2>
                    <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                        I'm always interested in hearing about new projects and opportunities.
                        Whether you need a new website, a marketing strategy, or just want to verify an idea.
                    </p>
                    <a
                        href="/#contact"
                        className="inline-flex bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:bg-primary/90 transition-all duration-300 items-center gap-2"
                    >
                        Get in Touch
                        <Zap size={20} />
                    </a>
                </div>
            </section>
        </div>
    )
}

export default About
