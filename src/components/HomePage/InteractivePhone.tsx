"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  FiMenu as Menu,
  FiShoppingCart as ShoppingCart,
} from "react-icons/fi";
import { BsQrCode } from "react-icons/bs";
import { getPathname } from "@/i18n/navigation";
import { menuItemsData } from "@/modules/menuItems";
import { MenuItem } from "@/types/types";
import LoadImage from "../ImageLoad";
import { StyledQrCode } from "@/components/Global/StyledQrCode";

export function PhoneSkeleton() {
  return (
    <div
      className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[40px] border-[10px] border-slate-800 bg-slate-900 dark:border-slate-900 dark:bg-slate-950 sm:max-w-[340px] sm:rounded-[50px] sm:border-[12px]"
      style={{ height: "clamp(420px, 72vh, 680px)", aspectRatio: "340/680" }}
      aria-hidden
    >
      <div className="flex h-full flex-col items-center justify-center bg-purple-50 p-8 dark:bg-purple-100">
        <div className="mb-8 h-36 w-36 animate-pulse rounded-xl bg-slate-200 sm:h-48 sm:w-48" />
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
      </div>
    </div>
  );
}

export default function InteractivePhone() {
  const [step, setStep] = useState(0);
  const t = useTranslations("heroSection");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const loginPath = getPathname({ href: "/auth/login", locale });
  const [loginQrUrl, setLoginQrUrl] = useState("");

  useEffect(() => {
    setLoginQrUrl(`${window.location.origin}${loginPath}`);
  }, [loginPath]);

  useEffect(() => {
    const timer = setInterval(() => setStep((prev) => (prev + 1) % 3), 4500);
    return () => clearInterval(timer);
  }, []);

  const menuItems: MenuItem[] = menuItemsData.map((item) => ({
    name: isRTL ? item.nameAr : item.nameEn,
    price: item.price,
    image: item.image,
    desc: isRTL ? item.descAr : item.descEn,
    category: item.category,
  }));

  const categories = isRTL
    ? ["الكل", "مشروبات", "مخبوزات", "حلويات"]
    : ["All", "Drinks", "Bakery", "Desserts"];

  return (
    <div
      className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[40px] border-[10px] border-slate-800 bg-slate-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3),0_30px_60px_-30px_rgba(124,58,237,0.3)] dark:border-slate-900 dark:bg-slate-950 sm:max-w-[340px] sm:rounded-[50px] sm:border-[12px]"
      style={{ height: "clamp(420px, 72vh, 680px)", aspectRatio: "340/680" }}
    >
      <div className="absolute top-3 left-1/2 z-50 flex h-6 w-24 -translate-x-1/2 items-center justify-center gap-1.5 rounded-full border border-white/5 bg-slate-800 shadow-sm dark:bg-slate-900">
        <div className="size-1.5 rounded-full bg-slate-700 dark:bg-slate-800" />
        <div className="h-1 w-8 rounded-full bg-slate-700 opacity-40 dark:bg-slate-800" />
      </div>
      <div className="relative h-full w-full overflow-hidden bg-white dark:bg-gray-50">
        {step === 0 && (
          <div
            key="qr"
            className="flex h-full flex-col items-center justify-center bg-purple-50 p-6 dark:bg-purple-100 sm:p-8"
          >
            <div className="mb-6 flex min-h-[140px] items-center justify-center rounded-[32px] border-2 border-white/10 bg-white p-4 shadow-2xl sm:mb-8 sm:min-h-[180px] sm:rounded-[40px] sm:p-5">
              {loginQrUrl ? (
                <StyledQrCode
                  value={loginQrUrl}
                  size={280}
                  displaySize={160}
                  className="rounded-xl"
                />
              ) : (
                <div
                  className="h-36 w-36 animate-pulse rounded-xl bg-slate-100 sm:h-48 sm:w-48"
                  aria-hidden
                />
              )}
            </div>
            <p className="text-center text-base font-bold leading-relaxed text-purple-700 sm:text-lg">
              {t("scanCodeToBrowse")}
            </p>
          </div>
        )}
        {step === 1 && (
          <div
            key="scanning"
            className="relative flex h-full flex-col items-center justify-center bg-black p-6 sm:p-8"
          >
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[32px] border-2 border-white/20 bg-black p-3 sm:rounded-[40px]">
              <BsQrCode size={120} className="text-white/40 sm:w-[140px]" />
              <div className="animate-hero-qr-scan pointer-events-none absolute top-0 right-6 left-6 z-10 h-1 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.9)]" />
            </div>
            <p className="mt-6 text-base font-medium tracking-wide text-white sm:mt-8 sm:text-lg">
              {t("scanningMenu")}
            </p>
          </div>
        )}
        {step === 2 && (
          <div
            key="menu"
            className="flex h-full flex-col bg-white"
            dir={isRTL ? "rtl" : "ltr"}
          >
            <div className="rounded-b-[32px] bg-linear-to-br from-purple-600 to-indigo-700 p-5 pt-9 text-white shadow-lg sm:rounded-b-[40px] sm:p-7 sm:pt-10">
              <div className="mb-4 flex items-center justify-between">
                <Menu size={22} />
                <p className="text-sm font-black tracking-tight">
                  {t("businessName")}
                </p>
                <ShoppingCart size={22} />
              </div>
            </div>
            <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 py-3 sm:px-7 sm:py-4">
              {categories.map((cat, i) => (
                <div
                  key={i}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[11px] font-bold ${
                    i === 0
                      ? "bg-purple-600 text-white shadow-md"
                      : "border border-slate-100 bg-slate-50 text-slate-500"
                  }`}
                >
                  {cat}
                </div>
              ))}
            </div>
            <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-5 pb-6 sm:space-y-4 sm:px-7 sm:pb-8">
              {menuItems.map((item, i) => (
                <div
                  key={i}
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-3 transition-all hover:border-purple-100 hover:bg-white"
                >
                  <div className="h-12 w-12 sm:h-14 sm:w-14">
                    <LoadImage
                      src={item.image}
                      alt={item.name}
                      disableLazy
                      className="h-full w-full rounded-xl object-cover shadow-sm"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-md font-black text-slate-800">
                      {item.name}
                    </h4>
                    <p className="line-clamp-1 text-[10px] text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                  <div className="rounded-lg border border-purple-50 bg-white px-2 py-1 text-[12px] font-black text-purple-600 shadow-sm">
                    {item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
