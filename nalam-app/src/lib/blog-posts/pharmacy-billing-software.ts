import type { BlogPost } from "../blog";

/**
 * Primary keyword: pharmacy billing software
 * Angle: the billing transaction itself (GST-inclusive MRP, batch, loose sale,
 * returns, day close). pharmacy-software-in-india owns the overall buying
 * question; medical-store-software owns shop setup and stock operations.
 *
 * Claims about NALAM stay within pharmacy-page-content.ts. NOT claimed:
 * standalone retail use, barcode billing, GST returns, e-invoicing, offline
 * mode, price.
 *
 * Facts: 56th GST Council (3 Sep 2025) moved most drugs and medicines to 5%,
 * some lifesaving medicines to nil. DPCO 2013: no sale above price list/label.
 *
 * Ubersuggest (India, 30 Dec 2026): 1,300/month, SD 23, commercial.
 */
export const pharmacyBillingSoftware: BlogPost = {
  slug: "pharmacy-billing-software",
  title: "Pharmacy Billing Software: GST, Batch and Expiry Billing Guide for India",
  seoTitle: "Pharmacy Billing Software: GST, Batch & Expiry Guide",
  description:
    "How pharmacy billing software works in India: GST-inclusive MRP, batch and expiry selection, loose tablet sales, returns and a buyer checklist.",
  metaDescription:
    "Choose pharmacy billing software that gets GST, MRP, batch, expiry, loose sales and returns right. Worked GST example and demo checklist for India.",
  primaryKeyword: "pharmacy billing software",
  secondaryKeywords: [
    "pharmacy billing software in India",
    "best pharmacy billing software",
    "GST pharmacy billing software",
    "hospital pharmacy billing software",
    "retail pharmacy billing software",
    "pharmacy billing software price",
    "pharmacy billing software free download",
    "pharmacy inventory management software",
  ],
  publishedAt: "2026-12-30",
  author: { name: "Nalam Software", type: "Organization" },
  category: "Pharmacy Management",
  readingTimeMinutes: 7,
  inLanguage: "en-IN",
  coverImage: {
    src: "/images/blog/pharmacy-billing-software-featured-image.webp",
    alt: "Pharmacy billing software guide covering GST, batch and expiry billing in India",
    width: 1200,
    height: 630,
  },
  faqHeading: "FAQs About Pharmacy Billing Software",
  content: [
    {
      type: "paragraph",
      text: "Pharmacy billing software in India has to do more than total a sale. It prepares medicine bills with the correct batch, expiry date, price and GST, and reduces stock as the sale is completed. This applies to hospital counters and to retail pharmacy billing software alike, and it differs from a general billing app because the same medicine can have several batches, each with its own expiry and MRP.",
    },

    { type: "heading", level: 2, id: "key-takeaways", text: "Key Takeaways" },
    {
      type: "list",
      items: [
        "Every bill line should carry batch, expiry, quantity, price and GST rate.",
        "MRP already includes tax, so the software must work the GST backwards from it.",
        "Earliest-expiring stock should be issued first and expired batches blocked.",
        "A cancelled bill or return should put stock back and leave a record.",
      ],
    },

    { type: "heading", level: 2, id: "how-it-works", text: "How Does Pharmacy Billing Software Work?" },
    {
      type: "list",
      ordered: true,
      items: [
        "Staff pick the prescription or start a walk-in sale.",
        "Medicines are searched by brand or generic name.",
        "The software selects a batch with stock and a valid expiry.",
        "Quantity, price, discount and GST are calculated.",
        "Payment is recorded and the bill is finalized.",
        "Stock is reduced and the sale appears in reports.",
      ],
    },

    { type: "heading", level: 2, id: "gst-calculation", text: "How Is GST Calculated on a Pharmacy Bill?" },
    {
      type: "paragraph",
      text: "Because MRP includes GST, the taxable value is the selling price divided by (1 + GST rate). Most drugs and medicines moved to 5% after the [56th GST Council recommendations](https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau_0.pdf) of September 2025, and certain lifesaving medicines moved to nil. Within a state, the tax is split equally into CGST and SGST.",
    },
    {
      type: "table",
      headers: ["Example at 5% GST", "Amount charged", "Taxable value", "CGST 2.5%", "SGST 2.5%"],
      rows: [
        ["Full strip of 10, MRP ₹105", "₹105", "₹100", "₹2.50", "₹2.50"],
        ["4 loose tablets from the strip", "₹42", "₹40", "₹1.00", "₹1.00"],
      ],
    },
    {
      type: "paragraph",
      text: "A GST pharmacy billing software should also print HSN codes and let an authorized user update rates in the medicine master. Confirm the rate of each item with your accountant.",
    },

    { type: "heading", level: 2, id: "features", text: "Which Features Should You Look For?" },
    { type: "heading", level: 3, id: "batch-expiry", text: "Batch and Expiry at the Counter" },
    {
      type: "paragraph",
      text: "The bill should show which batch is being sold. First-expiry-first-out selection lowers expiry losses without depending on memory.",
    },
    { type: "heading", level: 3, id: "price-control", text: "Price Control" },
    {
      type: "paragraph",
      text: "Under the [Drugs (Prices Control) Order, 2013](https://nppa.gov.in/en/drugspricescontrolorder2013), a formulation must not be sold above the price list or label price, whichever is less. Ask whether the software warns or blocks when a price is too high.",
    },
    { type: "heading", level: 3, id: "returns", text: "Returns and Cancellations" },
    {
      type: "paragraph",
      text: "Check how a partial return is handled, whether it goes back to the right batch and who is allowed to approve it.",
    },
    { type: "heading", level: 3, id: "stock-link", text: "Stock, Purchases and Day Close" },
    {
      type: "paragraph",
      text: "Billing is only reliable when purchases are entered properly. Choose a product that works as pharmacy inventory management software too, with low-stock and near-expiry reports and a daily collection summary by payment mode.",
    },

    { type: "heading", level: 2, id: "retail-vs-hospital", text: "Retail vs Hospital Pharmacy Billing Software" },
    {
      type: "table",
      headers: ["Point", "Retail pharmacy billing", "Hospital pharmacy billing"],
      rows: [
        ["Starts from", "Counter request or outside prescription", "Doctor's prescription in the patient record"],
        ["Bill goes to", "Customer", "Patient account or insurer claim"],
        ["Priority", "Speed and stock turnover", "Accuracy, traceability and access control"],
        ["Connects with", "Accounting and suppliers", "Consultations, admissions and hospital billing"],
      ],
    },
    {
      type: "paragraph",
      text: "For the hospital side of the account, read the [hospital billing software guide](/blog/hospital-billing-software).",
    },

    { type: "heading", level: 2, id: "price-and-free", text: "What About Price and Free Downloads?" },
    {
      type: "paragraph",
      text: "Pharmacy billing software price depends on users, counters, branches, hosting, data entry, hardware and support. A pharmacy billing software free download may be fine for practice, but check limits, backups and support first. Never install cracked versions: they can carry malware and put your billing data at risk.",
    },

    { type: "heading", level: 2, id: "checklist", text: "Demo Checklist: Finding the Best Pharmacy Billing Software" },
    {
      type: "paragraph",
      text: "To find the best pharmacy billing software for your counter, ask each vendor to:",
    },
    {
      type: "list",
      items: [
        "Sell a medicine that has two batches.",
        "Bill loose tablets and show the GST split.",
        "Try to sell an expired batch.",
        "Return one item from a paid bill and check stock.",
        "Change an MRP and show who changed it.",
        "Show near-expiry, low-stock and day-end reports.",
      ],
    },

    { type: "heading", level: 2, id: "nalam", text: "NALAM Pharmacy Billing" },
    {
      type: "paragraph",
      text: "NALAM's [Pharmacy Management System](/solutions/pharmacy-management-system) is suited to hospital and clinic pharmacies. Consultation bills and walk-in pharmacy bills draw stock when finalized, earliest expiry first; expired batches are excluded; cancelling a finalized bill restores stock; and each medicine carries its HSN code and GST rate. It runs as a module of the NALAM platform and is not sold as a standalone retail shop product today.",
    },

    { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
    {
      type: "paragraph",
      text: "Good pharmacy billing software gets batch, price and tax right on every line and keeps stock honest. For the wider buying decision, see [pharmacy software in India](/blog/pharmacy-software-in-india), or [contact NALAM](/contact) for a demo.",
    },
  ],
  faqs: [
    {
      question: "What is pharmacy billing software?",
      answer:
        "It is software that bills medicines with batch, expiry, price and GST details and updates stock when the sale is completed.",
    },
    {
      question: "How is GST calculated from MRP?",
      answer:
        "Divide the amount charged by 1 plus the GST rate to get the taxable value. At 5%, a ₹105 sale has ₹100 taxable value and ₹5 GST.",
    },
    {
      question: "Which is the best pharmacy billing software?",
      answer:
        "The one that passes your own tests on batches, loose sales, returns, expiry and reports at a cost you can sustain. Needs differ between retail shops and hospitals.",
    },
    {
      question: "Can pharmacy billing software track expiry dates?",
      answer:
        "Yes, if batch and expiry are entered when stock is received. It can then list near-expiry stock and block expired batches at sale.",
    },
    {
      question: "Is NALAM pharmacy billing available for a standalone medical shop?",
      answer:
        "Not as a separate product today. It is a module of the NALAM platform for pharmacies connected to clinic or hospital workflows.",
    },
  ],
};
