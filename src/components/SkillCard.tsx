import { LucideIcon } from 'lucide-react'

interface SkillCardProps {
    icon: LucideIcon
    title: string
    skills: string[]
}

const SkillCard = ({ icon: Icon, title, skills }: SkillCardProps) => {
    return (
        <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-fade-in-up group">
            {/* Icon */}
            <div className="bg-primary/10 rounded-lg p-3 w-fit mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon size={24} className="text-primary" />
            </div>

            {/* Title */}
            <h3 className="font-syne font-bold text-lg mb-4 group-hover:text-primary transition-colors duration-300">
                {title}
            </h3>

            {/* Skills List */}
            <ul className="space-y-2">
                {skills.map((skill, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                        <span>{skill}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default SkillCard
