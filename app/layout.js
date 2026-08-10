import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://www.vistarahglobal.com"),
  title: "Vistarah Global — Coming Soon",
  description:
    "Vistarah Global is an export enablement company connecting vetted Indian suppliers with global buyers in the healthy agri-commodities sector. Moving Trust Across Borders.",
  keywords: [
    "Vistarah Global",
    "export enablement",
    "agri commodities export",
    "turmeric powder export",
    "India exporters",
    "international trade",
  ],
  openGraph: {
    title: "Vistarah Global — Coming Soon",
    description: "Moving Trust Across Borders.",
    url: "https://www.vistarahglobal.com",
    siteName: "Vistarah Global",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#fbf9f5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
