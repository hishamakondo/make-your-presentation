"use client";

import React from "react";
import Link from "next/link";
import {
  MessageCircle,
  Phone,
  Mail,
  GraduationCap,
  Briefcase,
  Layers,
  HelpCircle,
  Shield,
  FileText,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { FacebookIcon } from "@/components/shared/Icons";
import { siteConfig, buildWhatsAppLink } from "@/lib/config/site";
import { useLanguage } from "@/lib/i18n/context";

export function Footer() {
  const { t } = useLanguage();
  const waUrl = buildWhatsAppLink({
    customMessage: "Hello Make Your Presentation! I would like to inquire about presentation services.",
  });

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-2">
            <div className="flex flex-col items-start gap-2">
              <div className="inline-block rounded-xl bg-white p-2.5 shadow-md">
                <img
                  src="/brand-full.webp"
                  alt={siteConfig.name}
                  width={160}
                  height={125}
                  className="h-auto w-36 object-contain"
                />
              </div>
              <span className="block text-xs font-semibold text-blue-300">
                {t("footerTagline")}
              </span>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {t("footerDesc")}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 text-sm">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500 fill-emerald-500/20" />
                <span>{t("ctaWhatsApp")}: <span dir="ltr">{siteConfig.phone}</span></span>
              </a>

              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <Phone className="h-4 w-4 text-blue-400" />
                <span>{t("footerPhoneLabel")}: <span dir="ltr">{siteConfig.phone}</span></span>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                <span>{t("footerEmailLabel")}: <span dir="ltr">{siteConfig.email}</span></span>
              </a>

              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <FacebookIcon className="h-4 w-4 text-blue-500" />
                <span>{t("footerFacebookLabel")}: Make Your Presentation</span>
                <ExternalLink className="h-3 w-3 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Column 2: Education */}
          <div>
            <h3 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-white">
              <GraduationCap className="h-4 w-4 text-blue-400" />
              <span>{t("navEducation")}</span>
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/education/primary" className="hover:text-white transition-colors">
                  {t("footerEduPrimary")}
                </Link>
              </li>
              <li>
                <Link href="/education/secondary" className="hover:text-white transition-colors">
                  {t("footerEduSecondary")}
                </Link>
              </li>
              <li>
                <Link href="/education/college" className="hover:text-white transition-colors">
                  {t("footerEduCollege")}
                </Link>
              </li>
              <li>
                <Link href="/education/university" className="hover:text-white transition-colors">
                  {t("footerEduUniversity")}
                </Link>
              </li>
              <li>
                <Link href="/education/madrasa" className="hover:text-white transition-colors">
                  {t("footerEduMadrasa")}
                </Link>
              </li>
              <li>
                <Link href="/education" className="hover:text-white transition-colors">
                  {t("footerEduTechnical")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Business */}
          <div>
            <h3 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-white">
              <Briefcase className="h-4 w-4 text-indigo-400" />
              <span>{t("navBusiness")}</span>
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/order?category=business&service=Investor+Pitch+Deck" className="hover:text-white transition-colors">
                  {t("footerBizPitch")}
                </Link>
              </li>
              <li>
                <Link href="/order?category=business&service=Business+Plan" className="hover:text-white transition-colors">
                  {t("footerBizPlan")}
                </Link>
              </li>
              <li>
                <Link href="/order?category=business&service=Digital+Marketing+Strategy" className="hover:text-white transition-colors">
                  {t("footerBizMarketing")}
                </Link>
              </li>
              <li>
                <Link href="/order?category=business&service=Company+Profile" className="hover:text-white transition-colors">
                  {t("footerBizProfile")}
                </Link>
              </li>
              <li>
                <Link href="/order?category=business&service=Sales+Pitch" className="hover:text-white transition-colors">
                  {t("footerBizSales")}
                </Link>
              </li>
              <li>
                <Link href="/order?category=business&service=Financial+Forecast" className="hover:text-white transition-colors">
                  {t("footerBizFinancial")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Support & Information */}
          <div>
            <h3 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-white">
              <HelpCircle className="h-4 w-4 text-purple-400" />
              <span>{t("footerSupportTitle")}</span>
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  {t("navHowItWorks")}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  {t("navPricing")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {t("navAbout")}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  {t("footerLinkFaq")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  {t("navContact")}
                </Link>
              </li>
              <li>
                <Link href="/custom-presentation" className="hover:text-white transition-colors text-amber-400">
                  {t("requestCustom")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  {t("footerLinkPrivacy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  {t("footerLinkTerms")}
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white transition-colors">
                  {t("footerLinkRefund")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Make Your Presentation (MYP). {t("footerRights")}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 sm:mt-0">
            <span>{t("footerMarketBd")}</span>
            <span>{t("footerWorldwide")}</span>
            <Link href="/admin" className="text-slate-400 hover:text-white">
              {t("footerAdminPortal")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
