"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  FiArrowLeft as ArrowLeft,
  FiArrowRight as ArrowRight,
} from "react-icons/fi";
import Background from "../Global/Background";
import { PhoneSkeleton } from "./InteractivePhone";

const InteractivePhone = dynamic(() => import("./InteractivePhone"), {
  loading: () => <PhoneSkeleton />,
});

const HeroSection = () => {
  const t = useTranslations("heroSection");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-0 items-center overflow-x-clip bg-white pt-24 pb-12 dark:bg-[#0d1117] md:min-h-[92vh] md:overflow-hidden md:pt-30 md:pb-24"
    >
      <Background />
      <div className="container relative z-10 mx-auto px-6">
        <div
          className={`flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-20 ${
            isRTL ? "lg:flex-row-reverse" : ""
          }`}
        >
          <div className="order-1 w-full lg:order-2 lg:w-1/2">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-5 py-2 text-sm font-bold text-purple-700 shadow-sm dark:border-purple-500/30 dark:bg-purple-500/20 dark:text-purple-400">
              <span>{t("badge")}</span>
              <span>🚀</span>
            </div>

            <h1 className="mb-6 text-2xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
              {t("title1")}{" "}
              <span className="bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-400">
                {t("title2")}
              </span>
            </h1>

            <p className="mb-8 max-w-xl text-base font-medium leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t("description")}
            </p>

            <div className="mb-4 flex flex-wrap items-center gap-4">
              <Link
                href="/auth/login"
                prefetch={false}
                className="flex items-center gap-3 rounded-full bg-linear-to-r from-purple-600 to-purple-700 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-purple-300/40 transition-transform hover:scale-[1.02] dark:from-purple-500 dark:to-purple-600 dark:shadow-purple-900/50"
              >
                <span>{t("cta")}</span>
                <ArrowIcon size={22} />
              </Link>
            </div>
          </div>

          <div className="order-2 flex w-full justify-center lg:order-1 lg:w-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-purple-700 opacity-15 blur-[100px] dark:from-purple-500 dark:to-purple-600 dark:opacity-25" />
              <InteractivePhone />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity duration-200 ${
          isVideoOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="youtube-player-container relative mx-4 aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl">
          <button
            type="button"
            onClick={() => setIsVideoOpen(false)}
            className="absolute top-3 right-3 z-10 rounded-full bg-black/70 px-3 py-1 text-sm text-white hover:bg-black"
          >
            ✕
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
