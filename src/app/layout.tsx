import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Threes. | Systems Engineered For Intelligence",
  description:
    "A modern engineering studio building AI systems, cloud infrastructure, data pipelines, and scalable software platforms.",
  icons: {
    icon: [{ url: "/brand/threes-mark.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/brand/threes-mark.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/threes-mark.svg", type: "image/svg+xml" }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
