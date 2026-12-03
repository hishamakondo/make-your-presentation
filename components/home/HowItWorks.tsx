"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, FileEdit, Palette, Download } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export function HowItWorks() {
  const { t, isRtl } = useLanguage();

  const steps = [
    {
      num: "01",
      title: t("howStep1Short"),
      desc: t("howStep1ShortDesc"),
      icon: <Compass className="h-5 w-5 text-[#1456C8]" />,
    },
    {
      num: "02",
      title: t("howStep2Short"),
      desc: t("howStep2ShortDesc"),
      icon: <FileEdit className="h-5 w-5 text-[#1456C8]" />,
    },
    {
      num: "03",
      title: t("howStep3Short"),
      desc: t("howStep3ShortDesc"),
      icon: <Palette className="h-5 w-5 text-[#E86F00]" />,
    },
    {
      num: "04",
      title: t("howStep4Short"),
      desc: t("howStep4ShortDesc"),
      icon: <Download className="h-5 w-5 text-[#17803F]" />,
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#F7F8FB] border-t border-[#E2E6EF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1456C8]">
            {t("howItWorksBadge")}
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B2A63] font-heading">
            {t("howItWorks4Title")}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-xl border border-[#E2E6EF] bg-white p-5 shadow-2xs transition-all hover:border-[#1456C8]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F8FB] border border-[#E2E6EF]">
                    {step.icon}
                  </div>
                  <span className="text-sm font-black text-[#1456C8]/40 font-mono">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-3.5 text-sm sm:text-base font-bold text-[#0E1B33]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#586480] leading-snug">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1456C8] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0B2A63] transition-colors"
          >
            <span>{t("ctaCreate")}</span>
            <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
          </Link>
        </div>
      </div>
    </section>
  );
}
