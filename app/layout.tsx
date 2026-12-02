import type { Metadata, Viewport } from "next";
import { Playfair_Display, Space_Mono } from "next/font/google";
import "./globals.css";
import { PROJECTS } from "@/lib/projects";

const SITE_URL = "https://anggieirawan.my.id";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "800"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Anggie Irawan | AI-Assisted Product Builder",
    template: "%s | Anggie Irawan",
  },
  description:
    "Anggie Irawan builds practical websites, business tools, and offline-capable web applications. Explore selected projects, design decisions, and the way he works.",
  authors: [{ name: "Anggie Irawan" }],
  creator: "Anggie Irawan",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/AI-favicon.svg",
    apple: "/AI-favicon.svg",
  },
  openGraph: {
    title: "Anggie Irawan | AI-Assisted Product Builder",
    description:
      "Anggie Irawan builds practical websites, business tools, and offline-capable web applications. Explore selected projects, design decisions, and the way he works.",
    url: SITE_URL,
    siteName: "Anggie Irawan · A Monograph",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anggie Irawan · AI-Assisted Product Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anggie Irawan | AI-Assisted Product Builder",
    description:
      "Anggie Irawan builds practical websites, business tools, and offline-capable web applications. Explore selected projects, design decisions, and the way he works.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "google-site-verification": "",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#111111",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${spaceMono.variable}`}>
      <body>
        <noscript>
          <p className="noscript-note">
            The interactive portfolio requires JavaScript. You can still visit
            the projects directly:{" "}
            {PROJECTS.map((project, index) => (
              <span key={project.slug}>
                {index > 0 && " · "}
                <a href={project.link}>{project.name}</a>
              </span>
            ))}.
          </p>
        </noscript>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <span>&copy; 2026 Anggie Irawan</span>
        </footer>

        {/* JSON-LD structured data. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Anggie Irawan",
              url: SITE_URL,
              jobTitle: "AI-Assisted Product Builder",
              description:
                "Anggie Irawan builds practical websites, business tools, and offline-capable web applications. Explore selected projects, design decisions, and the way he works.",
              knowsAbout: ["Web Development", "React", "TypeScript", "Progressive Web Apps", "Offline-First Architecture"],
              mainEntity: {
                "@type": "ItemList",
                name: "Portfolio Projects",
                itemListElement: PROJECTS.map((project, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  item: {
                    "@type": "SoftwareApplication",
                    name: project.name,
                    description: project.description,
                    applicationCategory: project.category,
                    url: project.link,
                  },
                })),
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
