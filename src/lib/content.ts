/**
 * Single source of truth for every string and figure on the landing page.
 * Copy lives apart from layout so it can be reviewed, translated or swapped
 * for a CMS without touching a component.
 *
 * All companies, testimonials and metrics below are fictional placeholders
 * for design purposes.
 */

/**
 * Product name. Kept as a constant because it is the one string that is a
 * naming decision rather than copy — swap it here and the header, footer and
 * page metadata follow.
 */
export const BRAND_NAME = "Circular Economy";

/** Repository behind this demo, linked from the banner and the footer. */
export const REPO_URL =
  "https://github.com/santiagocastro1506/Landing-Page-Test2";

export type Benefit = {
  id: string;
  title: string;
  description: string;
  /** Short proof point rendered under the description. */
  metric: string;
  metricLabel: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Initials for the avatar fallback. */
  initials: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type Stat = {
  value: string;
  label: string;
};

export const HERO_STATS: Stat[] = [
  { value: "340+", label: "Companies on the network" },
  { value: "12,400 t", label: "Material put back to use" },
  { value: "31%", label: "Average saving on inputs" },
];

export const BENEFITS: Benefit[] = [
  {
    id: "waste",
    title: "Less waste to dispose of",
    description:
      "List the surplus you currently pay someone to haul away and turn it into available inventory. Every lot leaves your warehouse with traceability and a certificate of destination.",
    metric: "−68%",
    metricLabel: "Less waste sent to landfill",
  },
  {
    id: "savings",
    title: "Cheaper raw materials",
    description:
      "Source verified material at a fraction of market price. Steel, timber, polymers and aggregates another plant no longer needs, ready for your line.",
    metric: "31%",
    metricLabel: "Lower cost than buying new",
  },
  {
    id: "logistics",
    title: "Local logistics",
    description:
      "We sort by proximity before price. Fewer kilometers means less freight, fewer emissions and deliveries in days rather than weeks.",
    metric: "18 km",
    metricLabel: "Average distance between parties",
  },
];

export const TRUSTED_COMPANIES = [
  "Southgate Timber",
  "Acertec",
  "Rivas Group",
  "Andina Textiles",
  "PolyForm",
  "Vega Cement",
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "We had 40 tons of MDF offcuts taking up warehouse space and costing us money every month. They moved in eleven days to three workshops less than twenty kilometers away.",
    name: "Lucía Ferreyra",
    role: "Director of Operations",
    company: "Southgate Timber",
    initials: "LF",
  },
  {
    id: "t2",
    quote:
      "We bought second-use structural steel with a certificate of origin. The same standard our sites require, at a little over half the list price.",
    name: "Andrés Rivas",
    role: "Procurement Manager",
    company: "Rivas Group",
    initials: "AR",
  },
  {
    id: "t3",
    quote:
      "What tipped the decision was traceability. Every movement is documented, and that fed straight into our annual sustainability report.",
    name: "Mariana Ocampo",
    role: "Head of Sustainability",
    company: "PolyForm",
    initials: "MO",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "cost",
    question: "What does it cost to join the network?",
    answer:
      "There is no signup fee and no monthly charge during the pilot. Listing material and browsing inventory are free. When a deal closes we take a commission on the transacted amount, and on straight swaps with no money involved we charge nothing.",
  },
  {
    id: "materials",
    question: "What kind of materials can I list?",
    answer:
      "Manufacturing and construction surplus: timber and derivatives, metals, polymers, industrial textiles, aggregates, glass, paper and cardboard. We accept production offcuts, overstock, discontinued lots and salvaged parts in good condition. We do not handle hazardous waste or anything requiring a special handling license.",
  },
  {
    id: "verification",
    question: "How do you verify the companies on the network?",
    answer:
      "We check legal incorporation, registered address and declared line of business before approving access. Companies that supply proof of origin and a spec sheet for their lots get the verified supplier badge, which is the filter most buyers apply by default.",
  },
  {
    id: "transport",
    question: "Do you handle transport?",
    answer:
      "The two parties arrange haulage between them, which is exactly why we sort inventory by proximity: the average distance between buyer and seller on the network is 18 kilometers. We have carrier partners by region you can book from inside the deal if you do not run your own fleet.",
  },
  {
    id: "paperwork",
    question: "What documentation do I get for each transaction?",
    answer:
      "Every movement generates a certificate of destination recording material type, volume, origin, recipient and date. It is the document your compliance and sustainability teams need to evidence waste diversion in ESG reporting.",
  },
  {
    id: "approval",
    question: "How long does approval take?",
    answer:
      "We review every request by hand and reply within 48 business hours. If your company qualifies we book a short fifteen-minute call to set up your initial catalog and get you listing the same day.",
  },
];

export const NAV_LINKS = [
  { href: "#benefits", label: "Benefits" },
  { href: "#customers", label: "Customers" },
  { href: "#faq", label: "FAQ" },
] as const;
