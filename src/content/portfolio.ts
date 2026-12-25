export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  industry: string;
  services: string[];
  stack: string[];
  outcome: string;
  status: "Live";
  liveUrl?: string;
  image: string;
  imageAlt: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "jj-institute",
    title: "JJ Institute of Science",
    tagline: "In the pursuit of excellence",
    summary:
      "JJ Institute of Science runs on Canopux’s student management platform, the technology behind Vidyorbit, for admissions, sessions, student records, and day-to-day institute operations under their “In the Pursuit of Excellence” brand.",
    industry: "Education & Management",
    services: ["Student Management (Vidyorbit)", "Web & Mobile Development"],
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Material UI",
      "Node.js",
      "MongoDB",
    ],
    outcome:
      "The institute operates student and admin workflows on a live SMS deployment instead of fragmented tools.",
    status: "Live",
    liveUrl: "https://www.jjinstitute.in/",
    image: "/work/jj-institute.jpg",
    imageAlt: "JJ Institute of Science website home page, built by Canopux",
  },
  {
    slug: "priyaanshii-tasteworks",
    title: "Priyaanshii Tasteworks Pvt. Ltd.",
    tagline: "One passion. Many experiences. For great food.",
    summary:
      "Brand and web presence for an all-India hospitality group spanning Sukoon Tea Point, Apna Adda family dining, and Priyaanshii Caters & Event Management, weddings, corporate events, and dining under one kitchen philosophy.",
    industry: "Hospitality & Events",
    services: ["Digital Presence & Branding", "Web Development"],
    stack: ["React", "Brand UI", "Content"],
    outcome:
      "A single site that presents three houses clearly and converts visitors into event enquiries and brand discovery.",
    status: "Live",
    liveUrl: "https://www.priyaanshiitasteworks.in/",
    image: "/work/priyaanshii-tasteworks.jpg",
    imageAlt: "Priyaanshii Tasteworks website home page, built by Canopux",
  },
  {
    slug: "indocrypt-2025",
    title: "IndoCrypt 2025",
    tagline: "India’s premier cryptography conference",
    summary:
      "Conference web experience for IndoCrypt 2025 at IIIT Bhubaneswar (14–17 December 2025), registrations, schedule, important dates, and organizer presence for India’s leading cryptography and information security gathering.",
    industry: "Cybersecurity & Events",
    services: ["Digital Presence & Branding", "Web Development"],
    stack: ["React", "Vite", "JavaScript", "Framer Motion"],
    outcome:
      "A polished public hub for speakers, attendees, and sponsors around India’s flagship crypto conference.",
    status: "Live",
    liveUrl: "https://www.indocrypt2025.in/",
    image: "/work/indocrypt-2025.jpg",
    imageAlt: "IndoCrypt 2025 conference website home page, built by Canopux",
  },
  {
    slug: "sri-jagannath-traders",
    title: "Sri Jagannath Traders",
    tagline: "Strength that builds tomorrow",
    summary:
      "Premium steel distributor site for Bhadrak, Odisha, product catalogue (stainless, GI/MS pipes, roofing, angles, channels), mill partners, industries served, and a clear enquiry-to-delivery path for builders and contractors.",
    industry: "Industrial & Distribution",
    services: ["Digital Presence & Branding", "Web Development"],
    stack: ["React", "Brand UI", "Content"],
    outcome:
      "Contractors can browse stock categories and request quotes without relying only on phone or word of mouth.",
    status: "Live",
    liveUrl: "https://www.srijagannathtraders.in/",
    image: "/work/sri-jagannath-traders.jpg",
    imageAlt: "Sri Jagannath Traders website home page, built by Canopux",
  },
  {
    slug: "kkr-mahila-hs-school",
    title: "KKR Mahila Higher Secondary School",
    tagline: "Educating young women. Building stronger tomorrows.",
    summary:
      "School website for a Government Higher Secondary School in Bhadrak (est. 1994), story, academics (CHSE Arts), campus life, SAMS Odisha admissions guidance, gallery, and leadership messaging built around trust and clarity.",
    industry: "Education",
    services: ["Digital Presence & Branding", "Web Development"],
    stack: ["React", "Brand UI", "Content"],
    outcome:
      "Families and students find admissions paths, campus life, and institutional identity in one clear public presence.",
    status: "Live",
    liveUrl: "https://www.kkrmahilahsschool.in/",
    image: "/work/kkr-mahila-hs-school.jpg",
    imageAlt: "KKR Mahila Higher Secondary School website home page, built by Canopux",
  },
  {
    slug: "ai-ats-resume-screening",
    title: "AI ATS",
    tagline: "AI-powered resume screening and job matching",
    summary:
      "Recruiters spend hours reviewing resumes while candidates rarely know why applications fail ATS filters. This platform uses AI to score resumes, rank candidates for posted jobs, and recommend roles, bridging both sides of hiring.",
    industry: "AI & ML",
    services: ["AI Solutions", "Web & Backend Development"],
    stack: ["React", "Tailwind CSS", "NestJS", "PostgreSQL", "NLP", "Prisma"],
    outcome:
      "Recruiters get ranked candidates faster; job seekers get ATS feedback and smarter job matches.",
    status: "Live",
    liveUrl: "https://ats-orpin.vercel.app/",
    image: "/work/ai-ats-resume-screening.jpg",
    imageAlt: "AI ATS resume screening app home page, built by Canopux",
  },
  {
    slug: "math-superhighway",
    title: "Math SuperHighway",
    tagline: "Excellence in mathematics",
    summary:
      "Learning platform for structured maths programs, foundation through JEE and Olympiad prep, with courses, testimonials, enrolment, and a brand presence for a Bhubaneswar coaching institute known for conceptual clarity and results.",
    industry: "EdTech & Coaching",
    services: ["Digital Presence & Branding", "Web Development"],
    stack: ["React", "Animations", "Brand UI"],
    outcome:
      "Prospective students can explore programs and enrol through a modern, confidence-building site.",
    status: "Live",
    liveUrl: "https://www.mathsuperhighway.com/",
    image: "/work/math-superhighway.jpg",
    imageAlt: "Math SuperHighway website home page, built by Canopux",
  },
  {
    slug: "new-darshan-jewellery",
    title: "New Darshan Jewellery",
    tagline: "Gold & silver jewellery for every celebration",
    summary:
      "Premium jewellery brand website for New Darshan Jewellery in Ghasipura, Keonjhar, collections, celebrations, and store identity for gold and silver shoppers discovering the brand online.",
    industry: "Retail & Jewellery",
    services: ["Digital Presence & Branding", "Web Development"],
    stack: ["React", "Brand UI", "Commerce"],
    outcome:
      "A refined digital storefront that presents collections and invites customers into the boutique experience.",
    status: "Live",
    liveUrl: "https://www.newdarshanjewellery.com/",
    image: "/work/new-darshan-jewellery.jpg",
    imageAlt: "New Darshan Jewellery website home page, built by Canopux",
  },
];

export const featuredProduct = {
  title: "Vidyorbit",
  summary:
    "Student management software for coaching institutes: attendance, marks, fees, notices, study material and a student portal, under the institute's own brand.",
  stack: ["React", "TypeScript", "Node.js", "MongoDB"],
  href: "/products#vidyorbit",
  image:
    "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1920&q=80",
} as const;
