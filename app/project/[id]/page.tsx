"use client"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"
import { portfolioData } from "@/lib/portfolio-data"

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = portfolioData.projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-6 lg:p-12">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/?section=portfolio"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </Link>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
            <p className="text-muted-foreground">The project you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-12">
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50">
        <Link
          href="/"
          className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors"
        >
          <span className="text-lg">×</span>
        </Link>
      </div>

      <div className="mx-auto max-w-3xl">
        <Link
          href="/?section=portfolio"
          className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Portfolio
        </Link>

        {/* Project Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{project.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">{project.description}</p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <Github className="w-5 h-5" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Project Content */}
        <div className="space-y-8">
          {/* Description */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">À propos du projet</h2>
            <div className="w-10 h-1 bg-accent rounded-full mb-4" />
            <p className="text-muted-foreground leading-relaxed">{project.fullDescription}</p>
          </section>

          {/* Technologies */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Technologies utilisées</h2>
            <div className="w-10 h-1 bg-accent rounded-full mb-4" />
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-secondary border border-border text-foreground rounded-lg text-sm font-medium hover:border-accent transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Methods & Concepts */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Concepts & Méthodologies</h2>
            <div className="w-10 h-1 bg-accent rounded-full mb-4" />
            <ul className="space-y-3">
              {project.methods.map((method) => (
                <li key={method} className="flex items-start gap-3 p-3 bg-secondary rounded-lg border border-border">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span className="text-foreground">{method}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <section className="p-6 md:p-8 bg-secondary rounded-xl md:rounded-2xl border border-border">
            <h3 className="text-xl font-bold text-foreground mb-3">Intéressé par ce projet ?</h3>
            <p className="text-muted-foreground mb-4">
              Consultez le code source complet sur GitHub pour voir tous les détails d'implémentation.
            </p>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="w-5 h-5" />
              Open GitHub Repository
            </a>
          </section>
        </div>
      </div>
    </div>
  )
}
