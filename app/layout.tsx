import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "@fontsource/pixelify-sans/latin-700.css";
import { site } from "@/data/site";
import "./globals.css";
import "./workbench.css";
import "./motion.css";
import "./byte.css";
import "./lab.css";
import "./scene.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "AI Engineer",
    "LLM Engineer",
    "LLM evaluation",
    "AI agents",
    "agent benchmarking",
    "full-stack developer",
    "Next.js",
    "TypeScript",
    "Python",
    "Ayush Yadav",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "technology",
  icons: { icon: "/icon", shortcut: "/icon", apple: "/icon" },
};

export const viewport: Viewport = {
  themeColor: "#fff9e9",
  colorScheme: "light dark",
};

const personSchema = {
  "@id": `${site.url}/#ayush-yadav`,
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.github, site.linkedin].filter(Boolean),
  description: site.description,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Motilal Nehru National Institute of Technology, Allahabad",
  },
  knowsAbout: [
    "LLM evaluation",
    "AI agents",
    "Agent benchmarking",
    "Next.js",
    "TypeScript",
    "Python",
    "C++",
    "Full-stack development",
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.name,
      alternateName: "Ayush’s Lab",
      url: site.url,
      author: { "@id": personSchema["@id"] },
    },
    personSchema,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{const root=document.documentElement;if(localStorage.getItem('ayush:theme')==='night')root.dataset.theme='night';if(localStorage.getItem('ayush:motion')==='off')root.dataset.motion='off'}catch{}",
          }}
        />
        <noscript>
          <style>{`
            .nav-tools, .machine, .switches, .view-mode, .copy-email-wrap, .byte-launch,
            .trail > :not(noscript), .robot, .cat, .weather, .collection, .quick-actions button, .flow-caption button, .sync-note { display: none !important }
            .nav-links { display: flex !important; position: static; flex-wrap: wrap; gap: 12px; border: 0; padding: 0 }
            .station { display: block }
            .github-grid, .trophy-detail { display: none }
            .shelf button { pointer-events: none }
            .project-info[hidden] { display: block; margin-top: 30px }
            @media(max-width: 800px) {
              .navigation { height: auto; flex-wrap: wrap; padding: 10px 0 }
              .nav-links { box-shadow: none; gap: 10px }
              .nav-links a { border: 0; font-size: 13px; padding: 4px 0 }
              .site-header { position: relative }
              .mobile-resume { display: none }
            }
          `}</style>
        </noscript>
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
