"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { faqsByLang } from "@/lib/i18n/content";

export function FAQSection() {
  const { language, t, isRtl } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = faqsByLang[language] || faqsByLang.bn;

  return (
    <section className="py-12 sm:py-16 bg-[#F7F8FB] border-t border-[#E2E6EF]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1456C8]">
            {t("faqBadge")}
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B2A63] font-heading">
            {t("faqTitle")}
          </h2>
        </div>

        <div className="space-y-2.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-[#E2E6EF] bg-white transition-all shadow-2xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between p-4 text-start font-bold text-sm sm:text-base text-[#0E1B33] hover:text-[#1456C8] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#586480] transition-transform shrink-0 ms-2 ${
                      isOpen ? "rotate-180 text-[#1456C8]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-[#586480] leading-relaxed border-t border-[#E2E6EF]/60">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1456C8] hover:text-[#0B2A63]"
          >
            <span>{t("faqViewAll")}</span>
            <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? "rotate-180" : ""}`} />
          </Link>
        </div>
      </div>
    </section>
  );
}
