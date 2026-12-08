import "./globals.css";
import type { Metadata } from "next";
import MetaPixel from "@/components/MetaPixel";
import TikTokPixel from "@/components/TikTokPixel";

export const metadata: Metadata = {
  title: "HirePro مصر — فرص عمل مرنة عبر الإنترنت",
  description:
    "اكتشف فرص العمل المرن عن بُعد في مصر. تعرّف على خيارات الدوام الجزئي والكامل.",
  openGraph: {
    title: "HirePro مصر — فرص عمل مرنة عبر الإنترنت",
    description:
      "اكتشف فرص العمل المرن عن بُعد في مصر. تعرّف على خيارات الدوام الجزئي والكامل.",
    url: "https://www.hirepr0.com/",
    siteName: "HirePro مصر",
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HirePro مصر — فرص عمل مرنة عبر الإنترنت",
    description:
      "اكتشف فرص العمل المرن عن بُعد في مصر.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar-EG" dir="rtl">
      <body>
        <MetaPixel />
        <TikTokPixel />
        {children}
      </body>
    </html>
  );
}
