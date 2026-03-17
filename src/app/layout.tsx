import type { Metadata } from "next";
import "@/styles/globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "HomeDash — AI-Powered Rental Search",
  description:
    "Find your next home in Germany with AI-powered applications and smart matching.",
  openGraph: {
    title: "HomeDash — AI-Powered Rental Search",
    description: "Find your next home in Germany with AI-powered applications and smart matching.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
