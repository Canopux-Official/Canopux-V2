export type Product = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  /** Longer copy shown in the expanded detail view */
  detail: string;
  audience: string;
  features: string[];
  outcome: string;
  uniqueness?: string;
  stack?: string[];
  liveUrl?: string;
  image: string;
  imageAlt: string;
};

/**
 * Ready-to-deploy products, SMS & Auto Check details imported from canopux.org.
 */
export const products: Product[] = [
  {
    slug: "vidyorbit",
    title: "Vidyorbit",
    tagline: "Run your coaching institute from one register.",
    summary:
      "Student management software for coaching institutes: attendance, marks, fees, notices, and study material in one place.",
    detail:
      "Vidyorbit is built by Canopux for coaching institutes teaching classes 9–12 and droppers preparing for JEE, NEET, CUET, and board exams. Every student can see their own attendance, results, and more.",
    audience: "Coaching institutes · Classes 9–12 and droppers",
    features: [
      "Students directory with Excel bulk import",
      "One-click class attendance with a student calendar",
      "Tests, ranks, and PDF report cards",
      "Fee instalments, receipts, and dues export",
      "Study material folders and targeted notices",
      "Your own web address, logo, colors, and public website",
    ],
    outcome:
      "You do it once, and your students see it immediately.",
    liveUrl: "https://vidyorbit.canopux.org/",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Students collaborating with laptops in a study space",
  },
  {
    slug: "auto-check",
    title: "Auto Check",
    tagline: "Smart Vehicle Verification, Simplified",
    summary:
      "Detect scams, tampered odometers, and hidden accidents before buying a used vehicle.",
    detail:
      "Auto Check lets users upload a vehicle ID to retrieve detailed information, including accident history, AI-based market price estimation (under development), and registration details. Users can also register new vehicles securely.",
    audience: "Automobile & Safety · Used-vehicle buyers",
    features: [
      "Vehicle verification from an uploaded ID",
      "Accident history and tampered-odometer detection",
      "AI market price estimation (under development)",
      "Secure new-vehicle registration",
      "Progressive Web App interface",
    ],
    uniqueness:
      "Combines vehicle ID verification with AI-powered market price predictions, accident history detection, and tamper detection in a user-friendly PWA.",
    outcome:
      "Buyers get clearer risk signals before committing to a purchase.",
    stack: ["React", "Vite", "TypeScript", "Supabase"],
    liveUrl: "https://auto-check-theta.vercel.app/",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern car exterior representing vehicle verification",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
