import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pasindu Jayasundara | Full-Stack Software Engineer",
    template: "%s | Pasindu Jayasundara",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Pasindu Jayasundara",
    "full-stack software engineer",
    "Microsoft Student Ambassador",
    "Azure developer",
    "cloud engineering",
    "AI engineering",
    "React developer",
    "software development portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Pasindu Jayasundara | Full-Stack Software Engineer",
    description: DEFAULT_DESCRIPTION,
    locale: "en_LK",
    images: [{ url: "/images/og-cover.png", width: 1875, height: 1005, alt: "Pasindu Jayasundara — Full-Stack Software Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pasindu Jayasundara | Full-Stack Software Engineer",
    description: DEFAULT_DESCRIPTION,
    images: ["/images/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://db.onlinewebfonts.com/c/04e6981992c0e2e7642af2074ebe3901?family=Helvetica+Now+Display+Bold" />
      </head>
      <body className={`${inter.variable} antialiased font-body`} suppressHydrationWarning>
        {children}
        <footer className="theme-footer py-12 border-t text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Pasindu Jayasundara. All rights reserved.</p>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#person`,
                  name: SITE_NAME,
                  url: SITE_URL,
                  jobTitle: "Full-Stack Software Engineer",
                  email: "pasindu.b.jayasundara@gmail.com",
                  sameAs: [
                    "https://github.com/Pasindu-Jayasundara",
                    "https://www.linkedin.com/in/pasindu-jayasundara/",
                    "https://learn.microsoft.com/en-us/users/pasindu-jayasundara/",
                    "https://medium.com/@pasindu-jayasundara",
                    "https://www.blogger.com/profile/05945026534974774745",
                  ],
                  knowsAbout: ["Full-stack software development", "Microsoft Azure", "Cloud computing", "Artificial intelligence", "React", "GraphQL", "Mobile app development"],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: SITE_URL,
                  name: `${SITE_NAME} Portfolio`,
                  description: DEFAULT_DESCRIPTION,
                  inLanguage: "en",
                  publisher: { "@id": `${SITE_URL}/#person` },
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}

