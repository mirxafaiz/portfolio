export const site = {
  name: "Mirza Faiz",
  shortName: "FAIZ",
  url: "https://mirza-faiz.vercel.app",
  title: "Mirza Faiz — Website, Software & Automation Developer",
  description:
    "Portfolio of Mirza Faiz, a Computer Science student at the University of Central Punjab who builds modern websites, full-stack web apps with Next.js and Supabase, and workflow automations.",
  role: "Website Developer · Software Developer · Automation Developer",
  location: "Lahore, Pakistan",
  university: "University of Central Punjab (UCP)",
  email: "mirxafaiz170@gmail.com",
  github: "https://github.com/mirxafaiz",
  githubHandle: "mirxafaiz",
  linkedin: "https://www.linkedin.com/in/your-profile",
  campus: "/images/campus.webp",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const marquee = [
  "Next.js",
  "React.js",
  "Tailwind CSS",
  "JavaScript",
  "Node.js",
  "Supabase",
  "Python",
  "C",
  "Git & GitHub",
  "Workflow Automation",
];

export const processSteps = [
  {
    index: "01",
    kicker: "A clear direction",
    word: "IMAGINE.",
    line: "Start with the problem. Find what would actually help.",
  },
  {
    index: "02",
    kicker: "Carefully built",
    word: "BUILD.",
    line: "Clean interfaces, solid logic and the data underneath.",
  },
  {
    index: "03",
    kicker: "Work that runs itself",
    word: "AUTOMATE.",
    line: "Hand the repetitive steps to software, so people can focus.",
  },
];

export const processTags = [
  { title: "NEXORA", sub: "E-commerce" },
  { title: "AUTOMATIONS", sub: "Workflows" },
  { title: "SOFTWARE", sub: "Tools & apps" },
];

export const services = [
  {
    title: "Website development",
    text: "Fast, responsive websites with clean structure, accessible markup and SEO-friendly pages, designed to look right on every screen.",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Responsive design"],
  },
  {
    title: "Full-stack development",
    text: "Web apps from interface to database: React and Next.js on the front, Node.js and Supabase handling data, auth and storage behind it.",
    tags: ["React.js", "Next.js", "Node.js", "Supabase"],
  },
  {
    title: "Software development",
    text: "Practical programs and tools built on solid computer science fundamentals, written to be readable and easy to extend.",
    tags: ["Python", "C", "Problem solving", "Git & GitHub"],
  },
  {
    title: "Workflow automation",
    text: "Connecting apps and AI-powered steps so repetitive work such as data entry, notifications and reports happens on its own.",
    tags: ["Python scripts", "AI-powered automations", "APIs", "Integrations"],
  },
  {
    title: "Custom digital solutions",
    text: "Have an idea that doesn't fit a template? Together we shape it into a focused product, from first sketch to launch.",
    tags: ["Planning", "UI design", "Build", "Deploy"],
  },
];

export const stack = [
  {
    group: "Frontend",
    items: [
      { name: "HTML", shipped: false },
      { name: "CSS", shipped: false },
      { name: "JavaScript", shipped: true },
      { name: "React.js", shipped: true },
      { name: "Next.js", shipped: true },
      { name: "Tailwind CSS", shipped: true },
    ],
  },
  {
    group: "Backend & data",
    items: [
      { name: "Node.js", shipped: false },
      { name: "Supabase", shipped: true },
    ],
  },
  {
    group: "Languages",
    items: [
      { name: "Python", shipped: false },
      { name: "C", shipped: false },
    ],
  },
  {
    group: "Workflow & automation",
    items: [
      { name: "Git", shipped: true },
      { name: "GitHub", shipped: true },
      { name: "Workflow automation", shipped: false },
      { name: "AI-powered automations", shipped: false },
    ],
  },
];

export const projects = [
  {
    slug: "nexora",
    featured: true,
    label: "Featured work",
    name: "NEXORA",
    subtitle: "Electronics & gadgets e-commerce store",
    tagline: "Modern technology. Smarter living.",
    description:
      "A full-stack online store for electronics and gadgets, built with Next.js, Tailwind CSS and Supabase. Shoppers browse products across six categories, filter and sort the catalogue, and see every item presented cleanly on any screen size.",
    categories: [
      "Audio Devices",
      "Smart Wearables",
      "Charging & Power",
      "Gaming Gear",
      "Computer Accessories",
      "Smart Home",
    ],
    highlights: [
      "Modern e-commerce interface",
      "Product browsing and category filtering",
      "Professional product presentation",
      "Fully responsive design",
      "Supabase backend integration",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Vercel"],
    shots: [
      { label: "Home", src: "/projects/nexora-home.webp", w: 1389, h: 868, alt: "NEXORA home page with a headphones offer banner" },
      { label: "Shop", src: "/projects/nexora-shop.webp", w: 1389, h: 868, alt: "NEXORA shop page with category pills and filters" },
      { label: "Mobile", src: "/projects/nexora-mobile.webp", w: 500, h: 900, alt: "NEXORA smart wearables category on a phone" },
    ],
    live: "https://nexora-store-umber.vercel.app",
    source: "https://github.com/mirxafaiz/nexora-store",
  },
  {
    slug: "next",
    placeholder: true,
    label: "In the workshop",
    name: "Next build",
    subtitle: "Coming soon",
    description:
      "The next project is already taking shape. Check back soon, or follow along on GitHub to see it as it's built.",
    stack: [],
    source: "https://github.com/mirxafaiz",
  },
];

export const journey = [
  {
    when: "Now",
    title: "BS Computer Science · University of Central Punjab",
    text: "Fifth semester of a BS in Computer Science (Post-ADP) at UCP, Lahore, going deeper into software engineering, data structures and building real products alongside coursework.",
    tags: ["Software engineering", "Web development", "Automation"],
  },
  {
    when: "2026",
    title: "Built and shipped NEXORA",
    text: "Designed, documented and developed a full-stack electronics store, then deployed it on Vercel with a Supabase backend and its source on GitHub.",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "Vercel"],
  },
  {
    when: "Before",
    title: "ADP Computer Science · Punjab College, Sheikhupura",
    text: "Completed an Associate Degree in Computer Science with a CGPA of 3.98 / 4.00, building the programming foundation everything else stands on.",
    tags: ["C", "Programming fundamentals", "Problem solving"],
  },
  {
    when: "Along the way",
    title: "Graphic design course",
    text: "Studied graphic design, which shows up today in layouts, spacing and type that feel considered rather than default.",
    tags: ["Layout", "Typography", "Visual design"],
  },
];
