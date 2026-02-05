import { ExternalLink, FileText } from 'lucide-react'

interface ProjectCardProps {
    title: string
    description: string
    image: string
    tags: string[]
    role: string
    liveLink?: string
    caseStudyLink?: string
}

const ProjectCard = ({
    title,
    description,
    image,
    tags,
    role,
    liveLink,
    caseStudyLink,
}: ProjectCardProps) => {
    return (
        <div className="bg-card border border-border/50 rounded-xl hover:border-primary/50 transition-all duration-300 flex flex-col h-full animate-fade-in-up group">
            {/* Image Section */}
            <div className="aspect-video bg-secondary/50 rounded-t-xl overflow-hidden relative">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-1">
                <div className="mb-2">
                    <h3 className="font-syne font-bold text-lg md:text-xl text-foreground group-hover:text-primary transition-colors duration-300 mb-1">
                        {title}
                    </h3>
                    <p className="text-sm text-primary font-medium">{role}</p>
                </div>

                <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="bg-secondary/80 text-accent border border-accent/30 rounded-full px-3 py-1 text-xs font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                    {liveLink && (
                        <a
                            href={liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                        >
                            Live
                            <ExternalLink size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                    )}
                    {caseStudyLink && (
                        <a
                            href={caseStudyLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-accent/20 text-accent px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/30 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                        >
                            Case Study
                            <FileText size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProjectCard
