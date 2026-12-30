/**
 * Blog data layer.
 *
 * Posts live in `src/lib/blog-posts/*.ts` (one file per article, each exporting
 * a `BlogPost`) and are registered in `loadPosts()` below. `/blog` renders a
 * "coming soon" empty state whenever the list is empty, and `/blog/[slug]`
 * calls `notFound()` for any slug that is not registered. Listing page,
 * article template, sitemap entries, Article/FAQ JSON-LD and metadata all
 * consume these functions, so publishing a post only means adding a file and
 * registering it here.
 *
 * Do NOT add placeholder/sample posts — anything returned from this module is
 * published and indexed. To move to a headless CMS or MDX later, replace the
 * body of `loadPosts()`.
 */

import { cloudBasedVsOnPremiseHospitalManagementSoftware } from "./blog-posts/cloud-based-vs-on-premise-hospital-management-software";
import { clinicAppointmentSchedulingSoftware } from "./blog-posts/clinic-appointment-scheduling-software";
import { clinicPatientRecordsAndBilling } from "./blog-posts/clinic-patient-records-and-billing";
import { digitalMedicalRecordsSoftwareHospitals } from "./blog-posts/digital-medical-records-software-hospitals";
import { electronicHealthRecordEmrSoftware } from "./blog-posts/electronic-health-record-emr-software";
import { electronicMedicalRecordsSoftware } from "./blog-posts/electronic-medical-records-software";
import { electronicMedicalRecordsSoftwareGuide } from "./blog-posts/electronic-medical-records-software-guide";
import { emergencyMedicalRecordsSoftware } from "./blog-posts/emergency-medical-records-software";
import { healthManagementInformationSystemsVsFragmentedTools } from "./blog-posts/health-management-information-systems-vs-fragmented-tools";
import { healthcareItSolutionsHospitalsClinicsLaboratories } from "./blog-posts/healthcare-it-solutions-hospitals-clinics-laboratories";
import { howToDigitizeHospitalOperations } from "./blog-posts/how-to-digitize-hospital-operations";
import { hospitaalbestuursagtewareSuidAfrika } from "./blog-posts/hospitaalbestuursagteware-suid-afrika";
import { hospitalAdministrationSoftwareGuide } from "./blog-posts/hospital-administration-software-guide";
import { hospitalInformationSystemVsHospitalManagementSystem } from "./blog-posts/hospital-information-system-vs-hospital-management-system";
import { hospitalManagementSoftwareCostIndia } from "./blog-posts/hospital-management-software-cost-india";
import { hospitalManagementSystemImplementation } from "./blog-posts/hospital-management-system-implementation";
import { hospitalManagementSystemSriLanka } from "./blog-posts/hospital-management-system-sri-lanka";
import { hospitalManagementSoftwareGhana } from "./blog-posts/hospital-management-software-ghana";
import { hospitalManagementSoftwareFeatures } from "./blog-posts/hospital-management-software-features";
import { hospitalManagementSoftwarePatientDataSecurity } from "./blog-posts/hospital-management-software-patient-data-security";
import { hospitalStaffManagementSoftware } from "./blog-posts/hospital-staff-management-software";
import { hospitalQueueManagementSystem } from "./blog-posts/hospital-queue-management-system";
import { hospitalPatientFlowManagement } from "./blog-posts/hospital-patient-flow-management";
import { labReportingSoftware } from "./blog-posts/lab-reporting-software";
import { labManagementSoftwareKeyFeatures } from "./blog-posts/lab-management-software-key-features";
import { laboratoryManagementSystemKeyFeatures } from "./blog-posts/laboratory-management-system-key-features";
import { multiSpecialtyHospitalManagementSoftware } from "./blog-posts/multi-specialty-hospital-management-software";
import { ipdManagementSoftware } from "./blog-posts/ipd-management-software";
import { laboratorySampleTrackingSoftware } from "./blog-posts/laboratory-sample-tracking-software";
import { laboratoryTurnaroundTime } from "./blog-posts/laboratory-turnaround-time";
import { limsSoftwareForHospitals } from "./blog-posts/lims-software-for-hospitals";
import { manualVsDigitalHospitalManagement } from "./blog-posts/manual-vs-digital-hospital-management";
import { medicalAppointmentSchedulingSoftware } from "./blog-posts/medical-appointment-scheduling-software";
import { medicalPracticeManagementSoftware } from "./blog-posts/medical-practice-management-software";
import { pharmacyManagementSoftwareSriLanka } from "./blog-posts/pharmacy-management-software-sri-lanka";
import { opdManagementSoftware } from "./blog-posts/opd-management-software";
import { pathologyLabSoftwareGuide } from "./blog-posts/pathology-lab-software-guide";
import { pathologyReportSoftwareSingapore } from "./blog-posts/pathology-report-software-singapore";
import { pharmacySoftwareInIndia } from "./blog-posts/pharmacy-software-in-india";
import { popiaHealthcareDataSecuritySouthAfrica } from "./blog-posts/popia-healthcare-data-security-south-africa";
import { hospitalBillingSoftware } from "./blog-posts/hospital-billing-software";
import { medicalBillingSoftware } from "./blog-posts/medical-billing-software";
import { pharmacyBillingSoftware } from "./blog-posts/pharmacy-billing-software";
import { medicalStoreSoftware } from "./blog-posts/medical-store-software";
import { abdmSoftware } from "./blog-posts/abdm-software";

/** Structured article body. Swap for MDX/rich text if the CMS provides it. */
export type BlogContentBlock =
  | { type: "heading"; level: 2 | 3; text: string; id?: string }
  /** `text` may contain internal links written as `[anchor text](/path)`, or external
  sources as `[anchor text](https://…)`. */
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface BlogPost {
  /** URL segment: /blog/{slug} */
  slug: string;
  /** Article H1. */
  title: string;
  /** Used for the meta description and listing excerpt (~150 chars). */
  description: string;
  /** Optional <title> override (full title, brand suffix not appended). Defaults to `{title} | Nalam Blog`. */
  seoTitle?: string;
  /** Optional meta description override. Defaults to `description`. */
  metaDescription?: string;
  /** Main keyword the article targets (SEO bookkeeping; also first entry of the keywords meta tag). */
  primaryKeyword?: string;
  /** Related terms emitted in the keywords meta tag. */
  secondaryKeywords?: string[];
  /** ISO 8601 date, e.g. "2026-10-01". */
  publishedAt: string;
  updatedAt?: string;
  author: { name: string; type?: "Person" | "Organization" };
  category?: string;
  readingTimeMinutes?: number;
  /** Optional cover image in /public. `alt` must describe the image. */
  coverImage?: { src: string; alt: string; width: number; height: number };
  content: BlogContentBlock[];
  /**
   * Optional FAQ rendered as a final "FAQs" section (H2 + H3 questions) and
   * emitted as FAQPage JSON-LD. Answers must be plain text (no links).
   */
  faqs?: { question: string; answer: string }[];
  /** Optional H2 for the FAQ section. Defaults to "FAQs". */
  faqHeading?: string;
  /**
   * When true, the article template does not append its own FAQ section: the
   * FAQ is already written into `content` (so it can sit before the takeaways
   * and conclusion). `faqs` still feeds the FAQPage JSON-LD.
   */
  faqsInContent?: boolean;
  /** Optional BCP 47 language tag for Article JSON-LD. Defaults to "en-US". */
  inLanguage?: string;
}

async function loadPosts(): Promise<BlogPost[]> {
  return [
    hospitalBillingSoftware,
    medicalBillingSoftware,
    pharmacyBillingSoftware,
    medicalStoreSoftware,
    abdmSoftware,
    hospitalManagementSoftwareGhana,
    pharmacySoftwareInIndia,
    labReportingSoftware,
    pharmacyManagementSoftwareSriLanka,
    hospitalStaffManagementSoftware,
    hospitalManagementSystemImplementation,
    laboratoryTurnaroundTime,
    laboratorySampleTrackingSoftware,
    popiaHealthcareDataSecuritySouthAfrica,
    multiSpecialtyHospitalManagementSoftware,
    ipdManagementSoftware,
    opdManagementSoftware,
    hospitalQueueManagementSystem,
    hospitalManagementSystemSriLanka,
    electronicHealthRecordEmrSoftware,
    hospitaalbestuursagtewareSuidAfrika,
    digitalMedicalRecordsSoftwareHospitals,
    emergencyMedicalRecordsSoftware,
    limsSoftwareForHospitals,
    electronicMedicalRecordsSoftware,
    hospitalManagementSoftwarePatientDataSecurity,
    howToDigitizeHospitalOperations,
    hospitalManagementSoftwareCostIndia,
    cloudBasedVsOnPremiseHospitalManagementSoftware,
    manualVsDigitalHospitalManagement,
    hospitalAdministrationSoftwareGuide,
    healthcareItSolutionsHospitalsClinicsLaboratories,
    electronicMedicalRecordsSoftwareGuide,
    medicalAppointmentSchedulingSoftware,
    pathologyReportSoftwareSingapore,
    healthManagementInformationSystemsVsFragmentedTools,
    hospitalInformationSystemVsHospitalManagementSystem,
    medicalPracticeManagementSoftware,
    pathologyLabSoftwareGuide,
    laboratoryManagementSystemKeyFeatures,
    labManagementSoftwareKeyFeatures,
    hospitalPatientFlowManagement,
    hospitalManagementSoftwareFeatures,
    clinicAppointmentSchedulingSoftware,
    clinicPatientRecordsAndBilling,
  ];
}

/** All published posts, newest first. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const posts = await loadPosts();
  return [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/** A single post by slug, or `undefined` if it doesn't exist. */
export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await loadPosts();
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
