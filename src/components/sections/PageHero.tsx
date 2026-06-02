import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs: { name: string; href?: string }[];
  backgroundImage?: string;
}

export default function PageHero({ title, description, breadcrumbs, backgroundImage }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-primary via-slate-900 to-primary text-white py-14 md:py-40 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      {/* Background Image with Dark Overlay */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt={title}
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-slate-900/70 to-primary/50"></div>
        </div>
      )}

      {/* Decorative details */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] z-0"></div>
      <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto space-y-4 relative z-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-1.5 text-xs text-slate-400">
          <Link href="/" className="hover:text-secondary flex items-center">
            <Home className="w-3.5 h-3.5 mr-1" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-slate-650" />
                {isLast || !crumb.href ? (
                  <span className="text-slate-200 font-semibold">{crumb.name}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-secondary">
                    {crumb.name}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Title & description */}
        <div className="max-w-3xl space-y-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-headings font-bold text-white tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-350 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
