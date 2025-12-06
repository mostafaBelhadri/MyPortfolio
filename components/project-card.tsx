interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
}

export function ProjectCard({ title, description, tags }: ProjectCardProps) {
  return (
    <article className="group cursor-pointer">
      <h3 className="mb-3 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-muted-foreground">
        {title}
      </h3>
      <p className="mb-4 text-balance text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}
