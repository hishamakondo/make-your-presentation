"use client";

import React from "react";
import {
  BookOpenCheck,
  Palette,
  Languages,
  RotateCcw,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export function WhyChooseUs() {
  const { t } = useLanguage();

  const reasons = [
    {
      icon: <BookOpenCheck className="h-5 w-5 text-[#1456C8]" />,
      title: t("whyCard1Title"),
      desc: t("whyCard1Desc"),
    },
    {
      icon: <Palette className="h-5 w-5 text-[#1456C8]" />,
      title: t("whyCard2Title"),
      desc: t("whyCard2Desc"),
    },
    {
      icon: <Languages className="h-5 w-5 text-[#17803F]" />,
      title: t("whyCard3Title"),
      desc: t("whyCard3Desc"),
    },
    {
      icon: <RotateCcw className="h-5 w-5 text-[#E86F00]" />,
      title: t("whyCard4Title"),
      desc: t("whyCard4Desc"),
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-t border-[#E2E6EF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1456C8]">
            {t("whyBadge")}
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B2A63] font-heading">
            {t("whyChooseUsTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-3.5 rounded-xl border border-[#E2E6EF] bg-[#F7F8FB] p-4 transition-all hover:bg-white hover:border-[#1456C8] hover:shadow-2xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E2E6EF] shadow-2xs">
                {r.icon}
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0E1B33]">
                  {r.title}
                </h3>
                <p className="text-xs text-[#586480] mt-1 leading-relaxed">
                  {r.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
