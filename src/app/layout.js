import "@fontsource-variable/inter";
import "./globals.css";
import { site } from "@/data/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Mirza Faiz",
    "web developer Lahore",
    "Next.js developer",
    "full-stack developer Pakistan",
    "automation developer",
    "UCP computer science",
    "NEXORA",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: `${site.name} Portfolio`,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, developer portfolio` }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}${site.campus}`,
  jobTitle: "Website, Software & Automation Developer",
  alumniOf: { "@type": "CollegeOrUniversity", name: site.university },
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  sameAs: [site.github],
  knowsAbout: ["Web Development", "Next.js", "React", "Supabase", "Workflow Automation", "Python"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        {children}
      </body>
    </html>
  );
}
