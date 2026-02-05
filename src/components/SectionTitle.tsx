interface SectionTitleProps {
    eyebrow?: string
    title: string
    description?: string
}

const SectionTitle = ({ eyebrow, title, description }: SectionTitleProps) => {
    return (
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            {eyebrow && (
                <p className="text-sm md:text-base text-primary font-semibold uppercase tracking-wider mb-4">
                    {eyebrow}
                </p>
            )}
            <h2 className="font-syne font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
                {title}
            </h2>
            {description && (
                <p className="text-muted-foreground text-base md:text-lg">
                    {description}
                </p>
            )}
        </div>
    )
}

export default SectionTitle
