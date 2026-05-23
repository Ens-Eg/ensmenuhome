import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import { buildSeoMetadata } from "@/lib/seo";
import { FaWhatsapp } from "react-icons/fa";
import HeroSection from "@/components/HomePage/HeroSection";
import Features from "@/components/HomePage/FeatureSection";
import HomeSectionFallback from "@/components/HomePage/HomeSectionFallback";

const TemplateShow = dynamic(
  () => import("@/components/HomePage/TemplateShow"),
  { loading: () => <HomeSectionFallback minHeight="min-h-[480px]" /> },
);
const HowItWorks = dynamic(
  () => import("@/components/HomePage/HowItWorks"),
  { loading: () => <HomeSectionFallback minHeight="min-h-[400px]" /> },
);
const PhoneVideoSection = dynamic(
  () => import("@/components/HomePage/PhoneVideoSection"),
  { loading: () => <HomeSectionFallback minHeight="min-h-[520px]" /> },
);
const PricingSection = dynamic(
  () => import("@/components/HomePage/PricingSection"),
  { loading: () => <HomeSectionFallback minHeight="min-h-[480px]" /> },
);
const FAQ = dynamic(() => import("@/components/HomePage/FAQ"), {
  loading: () => <HomeSectionFallback minHeight="min-h-[360px]" />,
});
const CTA = dynamic(() => import("@/components/HomePage/Cta"), {
  loading: () => <HomeSectionFallback minHeight="min-h-[280px]" />,
});
const FooterSection = dynamic(
  () => import("@/components/HomePage/Footer"),
  { loading: () => <HomeSectionFallback minHeight="min-h-[240px]" /> },
);

const HOME_WHATSAPP_URL = "https://wa.me/201500800050";
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildSeoMetadata({
    locale,
    path: "",
    title: t("home.title"),
    description: t("home.description"),
    keywords: t("home.keywords"),
    coreKeywords: t("coreKeywords"),
    siteName: t("siteName"),
    robots: "index, follow",
  });
}

async function Page({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "personalProfile" });

  return (
    <>
      <HeroSection />
      <Features />
      <TemplateShow />
      <HowItWorks />
      <PhoneVideoSection />
      <PricingSection />
      <FAQ />
      <CTA />
      <FooterSection />
      <a
        href={HOME_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("contactWhatsApp")}
        className="fixed bottom-4 left-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <FaWhatsapp className="size-8" aria-hidden />
      </a>
    </>
  );
}

export default Page;
