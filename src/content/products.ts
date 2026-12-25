export type Product = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  detail: string;
  audience: string;
  features: string[];
  outcome: string;
  uniqueness?: string;
  stack?: string[];
  liveUrl?: string;
  liveLabel?: string;
  logo?: string;
  logoBg?: string;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    slug: "vidyorbit",
    title: "Vidyorbit",
    tagline: "Run your coaching institute from one register",
    summary:
      "Student management software for coaching institutes: attendance, marks, fees, notices and study material in one place, with a student portal.",
    detail:
      "Vidyorbit gives every coaching institute its own branded space: its name, logo and colour, its own web address and public website, and separate logins for admins and students. Admins run attendance, tests, fees and notices from a phone or a computer, and every student sees their own records.",
    audience: "Education · Coaching institutes, classes 9 to 12",
    features: [
      "Your institute's name, logo, colour and its own web address",
      "A public website with courses, faculty and results, edited by the institute",
      "Add students one by one or import them from an Excel sheet",
      "Class-wise attendance, with each student's monthly view",
      "Tests, marks, automatic ranks and PDF report cards",
      "Fee structures with instalments, receipts and a dues list",
      "Study material folders and a notice board",
      "More admins with chosen permissions and email login codes",
    ],
    uniqueness:
      "Every plan includes every feature; plans differ only by the number of active students. Institutes can try it free for 7 days.",
    outcome:
      "Institutes run attendance, results, fees and communication from one connected system instead of registers and spreadsheets.",
    stack: ["React", "TypeScript", "Material UI", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://vidyorbit.canopux.org/",
    liveLabel: "Visit Vidyorbit",
    logo: "/products/vidyorbit-mark.svg",
    logoBg: "#14493c",
    image: "/work/vidyorbit.jpg",
    imageAlt: "Vidyorbit attendance register and a student's attendance view",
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
    liveLabel: "Try Auto Check",
    logo: "/products/auto-check-mark.png",
    image:
      "/products/auto-check-preview.jpg",
    imageAlt: "Auto Check home page with a vehicle number search",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
