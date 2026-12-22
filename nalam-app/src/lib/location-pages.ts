/**
 * Location landing pages (/hospital-management-software-{city}).
 *
 * Only cities with a real, published page carry a `path`. Cities listed in
 * `upcomingLocations` have no page yet: the header shows them as non-link
 * "Coming soon" items so there are no dummy pages or broken links.
 *
 * Content rules (same spirit as country-pages.ts): restate only product facts
 * already in constants.ts; no invented customers, partnerships, testimonials,
 * addresses, statistics or service locations. FAQPage JSON-LD is intentionally
 * NOT emitted — Google retired FAQ rich results, so it adds no benefit.
 */

export interface LocationCard {
  title: string;
  body: string;
}

export interface LocationFeature {
  title: string;
  body: string;
  icon: "patient" | "calendar" | "bed" | "flask" | "pill" | "invoice" | "box" | "chart";
}

export interface LocationPage {
  slug: "salem";
  city: string;
  state: string;
  path: string;
  /** Label used in the header dropdown. */
  navLabel: string;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroHeadline: string;
  heroSupport: string;
  heroImage: { src: string; alt: string };
  solutions: {
    productId: "hms" | "cms" | "lms";
    title: string;
    items: string[];
  }[];
  whyTitle: string;
  whyIntro: string;
  why: LocationCard[];
  audiences: LocationCard[];
  features: LocationFeature[];
  localTitle: string;
  localParagraphs: string[];
  faqs: { question: string; answer: string }[];
  finalCta: { title: string; description: string; label: string };
}

export const salemPage: LocationPage = {
  slug: "salem",
  city: "Salem",
  state: "Tamil Nadu",
  path: "/hospital-management-software-salem",
  navLabel: "Salem, Tamil Nadu",
  primaryKeyword: "Hospital Management Software in Salem",
  seoTitle: "Hospital Management Software in Salem | NALAM Software",
  metaDescription:
    "Looking for hospital management software in Salem? NALAM offers integrated healthcare software for hospitals, clinics and diagnostic laboratories. Explore our solutions.",
  h1: "Hospital Management Software in Salem for Hospitals, Clinics & Diagnostic Labs",
  eyebrow: "Salem, Tamil Nadu",
  heroHeadline: "Hospital Management Software in Salem for Smarter Healthcare Management",
  heroSupport:
    "Streamline hospital operations, patient management, appointments, billing, laboratory workflows and pharmacy operations with NALAM's integrated healthcare management platform.",
  heroImage: {
    src: "/images/solutions/hospital.png",
    alt: "Doctor reviewing patient information on a tablet, illustrating hospital management software in Salem",
  },
  solutions: [
    {
      productId: "hms",
      title: "Hospital Management Software (HMS)",
      items: [
        "Patient registration",
        "OPD and IPD management",
        "Appointment management",
        "Billing and discharge",
        "Pharmacy and inventory",
      ],
    },
    {
      productId: "cms",
      title: "Clinic Management Software (CMS)",
      items: [
        "Patient records",
        "Doctor appointments",
        "Consultation management",
        "Billing",
        "Patient history",
      ],
    },
    {
      productId: "lms",
      title: "Laboratory Management Software (LMS/LIMS)",
      items: [
        "Test management",
        "Sample and barcode management",
        "Result validation",
        "Report generation",
        "Laboratory workflow management",
      ],
    },
  ],
  whyTitle: "Why Healthcare Providers in Salem Need NALAM",
  whyIntro:
    "Hospitals, clinics and laboratories often run registration, billing, pharmacy and laboratory work in separate registers or tools. NALAM brings these workflows onto one connected platform.",
  why: [
    {
      title: "Reduce manual administrative work",
      body: "Details captured once at registration carry through consultation, billing and reports, so staff re-enter less.",
    },
    {
      title: "Manage patient information centrally",
      body: "A single patient record keeps history, visits and results together instead of scattered across departments.",
    },
    {
      title: "Improve appointment and billing workflows",
      body: "Appointments, consultations and itemized billing sit in the same system as patient care.",
    },
    {
      title: "Coordinate laboratory and pharmacy operations",
      body: "Laboratory orders, results and pharmacy dispensing connect to the patient record rather than running alongside it.",
    },
    {
      title: "Access organized healthcare reports",
      body: "Dashboards and overviews help managers see activity across departments without compiling reports by hand.",
    },
    {
      title: "Improve operational efficiency",
      body: "Fewer repeated entries and clearer workflows help teams spend more time on patients and less on paperwork.",
    },
  ],
  audiences: [
    {
      title: "Hospitals",
      body: "Manage OPD, IPD, billing, laboratory and pharmacy from one connected hospital platform.",
    },
    {
      title: "Multi-specialty Clinics",
      body: "Coordinate appointments, consultations, treatment plans and billing across specialties.",
    },
    {
      title: "Diagnostic Laboratories",
      body: "Run test orders, sample tracking, result validation and report delivery in one workflow.",
    },
    {
      title: "Independent Clinics",
      body: "Keep patient records, appointments, consultations and billing simple and organized.",
    },
    {
      title: "Healthcare Centres",
      body: "Start with the module you need most and connect others as your centre grows.",
    },
  ],
  features: [
    { icon: "patient", title: "Patient Management", body: "Registration and a complete patient history in one record." },
    { icon: "calendar", title: "Appointment Management", body: "Schedule and track doctor appointments from booking to consultation." },
    { icon: "bed", title: "OPD / IPD Management", body: "Outpatient visits, admissions, treatment and discharge." },
    { icon: "flask", title: "Laboratory Integration", body: "Test orders, barcode samples, result validation and direct lab machine integration." },
    { icon: "pill", title: "Pharmacy Management", body: "Pharmacy and stock connected to the patient and billing workflow." },
    { icon: "invoice", title: "Billing & Invoicing", body: "Itemized billing across consultations, tests, procedures and pharmacy." },
    { icon: "box", title: "Inventory Management", body: "Hospital stock, laboratory reagents and expiry visibility." },
    { icon: "chart", title: "Reports & Analytics", body: "Hospital overview and laboratory dashboards for managers." },
  ],
  localTitle: "Healthcare Software in Salem: Built for Local Providers",
  localParagraphs: [
    "Salem is a growing healthcare hub in Tamil Nadu, with hospitals, multi-specialty clinics, diagnostic laboratories and independent practices serving patients from the city and the surrounding districts. As patient volumes grow, managing registrations, appointments, billing and reports on paper or in disconnected tools becomes harder to sustain.",
    "NALAM Software is based in Salem, Tamil Nadu. Our healthcare software in Salem is built for the practical needs of local providers: a hospital that wants one record from registration to discharge, a clinic that needs smooth appointments and consultations, or a laboratory that wants barcode-tracked samples and validated reports.",
    "Clinic management software in Salem should keep consultations, patient history and billing together, while laboratory management software in Salem should connect test orders, instruments and reports. NALAM's Clinic and Laboratory Management Systems cover these workflows and can be connected with the Hospital Management System as your organization grows.",
    "Hospital billing software in Salem and pharmacy management software in Salem work best when they share the patient record. In NALAM, itemized billing and pharmacy operations are part of the same platform as registration, OPD and IPD, so charges and dispensing stay consistent. Organizations in nearby areas can also request a demo; deployment and support arrangements are agreed with our team per organization.",
  ],
  faqs: [
    {
      question: "What is hospital management software?",
      answer:
        "Hospital management software is a system that connects a hospital's daily operations, including patient registration, appointments, OPD and IPD, billing, laboratory, pharmacy and reporting, so staff work from one patient record instead of separate registers.",
    },
    {
      question: "Which hospitals can use NALAM software in Salem?",
      answer:
        "NALAM is designed for hospitals, multi-specialty clinics, independent clinics, diagnostic laboratories and healthcare centres. You can start with the Hospital, Clinic or Laboratory Management System that fits your organization and connect others later.",
    },
    {
      question: "Does NALAM provide clinic management software?",
      answer:
        "Yes. The NALAM Clinic Management System covers appointments, consultations, procedures, treatment plans, integrated pharmacy, billing and complete patient history.",
    },
    {
      question: "Does NALAM support laboratory management?",
      answer:
        "Yes. The NALAM Laboratory Management System supports the workflow from test order to final report, including barcode sample management, result validation and authorization, reagent and stock management, and direct lab machine integration.",
    },
    {
      question: "Can NALAM manage hospital billing and pharmacy operations?",
      answer:
        "Yes. The Hospital Management System includes billing, insurance and hospital stock management, and connects laboratory, radiology and pharmacy workflows to the same patient record.",
    },
    {
      question: "How can I request a demo of NALAM software?",
      answer:
        "Use the demo form on this page or contact our team through the Contact page, sharing your organization type and requirements. Our team will follow up to arrange a walkthrough of the relevant system.",
    },
  ],
  finalCta: {
    title: "Ready to Simplify Your Healthcare Operations in Salem?",
    description:
      "Discover how NALAM can help manage your hospital, clinic or diagnostic laboratory workflows through an integrated healthcare software platform.",
    label: "Schedule Your Free Demo",
  },
};

/** Cities planned for the Locations menu that do not have a page yet. */
export const upcomingLocations = [
  { label: "Coimbatore, Tamil Nadu" },
  { label: "Dharmapuri, Tamil Nadu" },
] as const;

/** Published location pages, in menu order. */
export const locationPageList = [salemPage];
