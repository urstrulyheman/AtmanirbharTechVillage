import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "आत्मनिर्भर ग्राम | डिजिटल ग्राम सेवा मंच",
  description: "कृषि, रोज़गार, स्वास्थ्य, शिक्षा और पारदर्शी सुशासन के लिए एकीकृत डिजिटल ग्राम मंच।",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "आत्मनिर्भर ग्राम",
    description: "समृद्ध गाँव • सशक्त भारत",
    type: "website",
    locale: "hi_IN",
    images: [{ url: "/og.png", width: 1734, height: 907, alt: "आत्मनिर्भर ग्राम — समृद्ध गाँव, सशक्त भारत" }],
  },
  twitter: { card: "summary_large_image", title: "आत्मनिर्भर ग्राम", description: "समृद्ध गाँव • सशक्त भारत", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="hi"><body>{children}</body></html>;
}
