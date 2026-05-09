import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const locale = getLocaleFromCookieServer();
  const dict = getDictionary(locale);

  return (
    <main className="bg-background text-foreground">
      <section
        className="relative min-h-[100vh] overflow-hidden bg-cover bg-center px-6 pb-20 pt-20 sm:px-8 lg:px-12"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(92,61,46,0.85), rgba(139,94,60,0.6)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),transparent_35%)]" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center gap-8 text-center text-white">
          <p className="mx-auto inline-flex items-center gap-2 rounded-[8px] border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium tracking-[0.15em] text-white/90 backdrop-blur-sm">
            {dict.home.heroBadge}
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            {dict.home.heroTitle}{" "}
            <span className="bg-gradient-to-r from-white/90 via-[#D4A574] to-white/90 bg-clip-text text-transparent">
              {dict.home.heroTitleAccent}
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
            {dict.home.heroLead}
          </p>
          <div className="mx-auto flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn-primary px-8 py-4 text-base font-semibold">
              {dict.home.heroPrimaryCta}
            </Link>
            <Link href="/register" className="btn-secondary px-8 py-4 text-base font-semibold text-foreground">
              {dict.home.heroSecondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
              About Terra & Co.
            </p>
            <h2 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Founded on a passion for authenticity, we bring warmth and intention to everything we build.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-secondary">
              {dict.home.aboutLead}
            </p>
          </div>
          <div className="overflow-hidden rounded-[12px] border border-border bg-card shadow-card">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
              alt="Team crafting together"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
              Our services
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Experience design with care and craftsmanship.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Brand storytelling",
                body: "We shape meaningful narratives that feel honest, polished, and timeless.",
                image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600",
              },
              {
                title: "Product experiences",
                body: "We build digital and physical touchpoints that are intuitive and beautifully considered.",
                image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600",
              },
              {
                title: "Strategic design",
                body: "We help brands establish memorable systems that scale with purpose.",
                image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600",
              },
            ].map((service) => (
              <article key={service.title} className="surface-card overflow-hidden">
                <div className="h-56 bg-cover bg-center" style={{ backgroundImage: `url('${service.image}')` }} />
                <div className="space-y-4 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                    {service.title}
                  </p>
                  <p className="text-base leading-7 text-secondary">{service.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3">
          {[
            { label: "Projects", value: "250+ Projects" },
            { label: "Experience", value: "12 Years Experience" },
            { label: "Satisfaction", value: "98% Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="surface-card p-8 text-center">
              <p className="text-4xl font-semibold tracking-tight text-foreground">{stat.value}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.22em] text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl rounded-[12px] border border-border bg-card px-8 py-16 text-center shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
            Crafted to connect
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Discover how purpose-driven design can make your work feel more intentional.
          </h2>
          <Link href="/products" className="btn-primary mt-10 inline-flex px-10 py-4 text-base font-semibold">
            Explore Our Work
          </Link>
        </div>
      </section>
    </main>
  );
}
