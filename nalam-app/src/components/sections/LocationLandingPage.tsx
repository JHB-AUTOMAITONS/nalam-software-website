import Link from "next/link";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageBackdrop } from "@/components/sections/PageBackdrop";
import { PageHero } from "@/components/sections/PageHero";
import { RequirementsForm } from "@/components/sections/RequirementsForm";
import { SolutionFaqSection } from "@/components/sections/SolutionFaqSection";
import { SolutionHeroMedia } from "@/components/sections/SolutionHeroMedia";
import { products, routes } from "@/lib/constants";
import type { LocationFeature, LocationPage } from "@/lib/location-pages";

/** Sitewide section rhythm — matches CountryLandingPage / SolutionPageTemplate. */
const sectionClass =
  "relative border-t border-teal-500/15 bg-white/40 py-10 backdrop-blur-sm sm:py-12 lg:py-14";

const iconPaths: Record<LocationFeature["icon"], ReactElement> = {
  patient: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  bed: (
    <>
      <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
      <circle cx="7" cy="11" r="1.5" />
    </>
  ),
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M8 15h8" />,
  pill: (
    <>
      <rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)" />
      <path d="M9.2 14.8l5.6-5.6" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  box: <path d="M3 8l9-5 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />,
};

function FeatureIcon({ icon }: { icon: LocationFeature["icon"] }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-emerald-onlight">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {iconPaths[icon]}
      </svg>
    </span>
  );
}

export function LocationLandingPage({ page }: { page: LocationPage }) {
  const breadcrumbs = [
    { name: "Home", path: routes.home },
    { name: `Hospital Management Software in ${page.city}`, path: page.path },
  ];

  return (
    <>
      <PageBackdrop />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow={page.eyebrow}
        title={page.h1}
        tagline={page.heroHeadline}
        media={
          <SolutionHeroMedia photoSrc={page.heroImage.src} alt={page.heroImage.alt} chips={[]} priority />
        }
        actions={
          <>
            <Button href="#book-demo" size="lg" variant="primary" className="w-full sm:w-auto">
              Book a Free Demo
            </Button>
            <Button href="#solutions" size="lg" variant="ghost" className="w-full sm:w-auto">
              Explore Our Solutions
            </Button>
          </>
        }
      >
        <p className="text-balance">{page.heroSupport}</p>
      </PageHero>

      {/* Solutions */}
      <section id="solutions" className={`scroll-mt-32 ${sectionClass}`}>
        <Container className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Our Solutions"
            title={`Healthcare Software Solutions in ${page.city}`}
            description={`NALAM is an integrated healthcare technology platform for hospitals, clinics and diagnostic laboratories in ${page.city}. Each system runs on its own and can be connected with the others later.`}
          />
          <ul className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3">
            {page.solutions.map((solution, index) => {
              const product = products[solution.productId];
              return (
                <RevealOnScroll as="li" key={solution.productId} delay={0.05 + index * 0.05} className="min-w-0">
                  <Link
                    href={product.landingSlug}
                    className="glass-surface group flex h-full min-w-0 flex-col gap-3 rounded-2xl border border-ice-500/15 p-5 backdrop-blur-sm transition-[border-color,box-shadow] duration-200 hover:border-ice-500/35 hover:shadow-soft sm:p-6"
                  >
                    <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-emerald-onlight">
                      {product.eyebrow}
                    </span>
                    <h3 className="font-display text-lg font-medium text-navy-950">{solution.title}</h3>
                    <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-slate-600">
                      {solution.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto pt-2 text-sm font-semibold text-navy-950 transition-colors group-hover:text-emerald-onlight">
                      Explore the {product.fullName} &rarr;
                    </span>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Why NALAM */}
      <section className={sectionClass}>
        <Container className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12">
          <SectionHeading align="left" eyebrow="Why NALAM" title={page.whyTitle} description={page.whyIntro} />
          <ul className="flex flex-col gap-3 sm:gap-4">
            {page.why.map((item, index) => (
              <RevealOnScroll
                as="li"
                key={item.title}
                delay={0.05 + index * 0.04}
                className="min-w-0 rounded-2xl border border-teal-500/15 border-l-4 border-l-teal-500 bg-white/75 p-5 sm:p-6"
              >
                <h3 className="font-display text-lg font-medium text-navy-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </RevealOnScroll>
            ))}
          </ul>
        </Container>
      </section>

      {/* Audiences */}
      <section className={sectionClass}>
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="Who It's For" title="Who Can Use NALAM?" />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {page.audiences.map((item, index) => (
              <RevealOnScroll
                as="li"
                key={item.title}
                delay={0.05 + (index % 3) * 0.05}
                className="glass-surface flex min-w-0 flex-col gap-2 rounded-2xl border border-ice-500/15 p-5 backdrop-blur-sm sm:p-6"
              >
                <h3 className="font-display text-lg font-medium text-navy-950">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.body}</p>
              </RevealOnScroll>
            ))}
          </ul>
        </Container>
      </section>

      {/* Features */}
      <section className={sectionClass}>
        <Container className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Key Features"
            title="Key Features of NALAM Healthcare Software"
            description="Core capabilities from NALAM's Hospital, Clinic and Laboratory Management Systems."
          />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {page.features.map((feature, index) => (
              <RevealOnScroll
                as="li"
                key={feature.title}
                delay={0.05 + (index % 4) * 0.04}
                className="flex min-w-0 flex-col gap-3 rounded-2xl border border-teal-500/15 bg-white/75 p-5"
              >
                <FeatureIcon icon={feature.icon} />
                <h3 className="font-display text-base font-medium text-navy-950">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{feature.body}</p>
              </RevealOnScroll>
            ))}
          </ul>
        </Container>
      </section>

      {/* Local SEO content */}
      <section className={sectionClass}>
        <Container className="mx-auto flex max-w-3xl flex-col gap-5">
          <SectionHeading align="left" eyebrow={`${page.city}, ${page.state}`} title={page.localTitle} />
          {page.localParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-slate-600">
              {paragraph}
            </p>
          ))}
        </Container>
      </section>

      <SolutionFaqSection
        title={`Hospital Management Software in ${page.city}: Frequently Asked Questions`}
        description="Answers based on NALAM's existing product capabilities."
        items={page.faqs}
        renderAllAnswers
      />

      {/* Final CTA — reuses the site's lead/demo enquiry form */}
      <section id="book-demo" className={`scroll-mt-32 overflow-hidden ${sectionClass}`}>
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-teal-500/12 blur-3xl"
        />
        <Container className="relative flex flex-col gap-8">
          <SectionHeading eyebrow="Next Step" title={page.finalCta.title} description={page.finalCta.description} />
          <RevealOnScroll className="glass-surface-strong mx-auto w-full max-w-3xl rounded-[28px] border border-ice-500/20 p-6 shadow-elevated backdrop-blur-sm sm:p-10">
            <RequirementsForm />
          </RevealOnScroll>
          <div className="flex justify-center">
            <Button href={routes.contact} size="lg" variant="primary">
              {page.finalCta.label}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
