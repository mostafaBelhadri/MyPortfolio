"use client"

import { Mail, Phone, MapPin } from "lucide-react"
import { contactData } from "@/lib/portfolio-data"

interface ContactSectionProps {
  data?: typeof contactData
}

export function ContactSection({ data = contactData }: ContactSectionProps) {
  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Contact</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
      </div>

      {/* Map */}
      <div className="w-full h-64 md:h-80 rounded-xl md:rounded-2xl overflow-hidden border border-border bg-secondary">
        <iframe
          src={data.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Office Location"
        />
      </div>

      {/* Contact Info Cards - Without Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors group">
          
          <div className="min-w-0">
            <h3 className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Email</h3>
            <a
              href={`mailto:${data.email}`}
              className="text-sm md:text-base text-foreground hover:text-accent transition-colors font-medium truncate block"
            >
              {data.email}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors group">
          
          <div>
            <h3 className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Phone</h3>
            <a
              href={`tel:${data.phone.replace(/\s/g, "")}`}
              className="text-sm md:text-base text-foreground hover:text-accent transition-colors font-medium"
            >
              {data.phone}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors group">
          
          <div>
            <h3 className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Location</h3>
            <p className="text-sm md:text-base text-foreground font-medium">{data.location}</p>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="p-4 md:p-6 bg-secondary rounded-xl md:rounded-2xl border border-border">
        <h3 className="text-lg md:text-xl font-bold text-foreground mb-3">Let's Connect</h3>
        <p className="text-sm md:text-base text-muted-foreground mb-4">
          N'hésitez pas à me contacter pour discuter de projets, collaborations ou simplement échanger sur le
          développement et l'informatique. Je suis toujours enthousiaste de rencontrer d'autres passionnés
          d'informatique et de technologie.
        </p>
        <div className="flex gap-3">
          <a
            href={`mailto:${data.email}`}
            className="px-4 md:px-5 py-2 md:py-2.5 bg-accent text-accent-foreground rounded-lg text-xs md:text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Send Email
          </a>
          <a
            href={`tel:${data.phone.replace(/\s/g, "")}`}
            className="px-4 md:px-5 py-2 md:py-2.5 bg-secondary border border-border text-foreground rounded-lg text-xs md:text-sm font-medium hover:border-accent transition-colors"
          >
            Call Me
          </a>
        </div>
      </div>
    </div>
  )
}
