import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { Language, SITE_COPY } from '../data/portalData';

export type ThemeMode = 'light' | 'dark';

interface FooterControlsProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

/** Extracted outside Footer so React preserves smooth AnimatePresence state across renders */
const FooterControls: React.FC<FooterControlsProps> = ({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}) => (
  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
    <div
      className="inline-flex items-center bg-white/12 rounded-full p-0.5 border border-white/20 text-xs font-bold shrink-0"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => onChangeLang('bn')}
        className={`px-3 py-1 rounded-full transition-colors whitespace-nowrap cursor-pointer ${
          lang === 'bn'
            ? 'bg-white text-[#043627] shadow-sm'
            : 'text-white/90 hover:text-white'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => onChangeLang('en')}
        className={`px-3 py-1 rounded-full transition-colors whitespace-nowrap cursor-pointer font-sans ${
          lang === 'en'
            ? 'bg-white text-[#043627] shadow-sm'
            : 'text-white/90 hover:text-white'
        }`}
      >
        English
      </button>
    </div>

    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.span
            key="sun"
            initial={{ rotate: -45, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 45, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-1.5"
          >
            <Sun className="w-3.5 h-3.5 text-[#FDE06B]" />
            <span>{lang === 'bn' ? 'লাইট মোড' : 'Light Mode'}</span>
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 45, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -45, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-1.5"
          >
            <Moon className="w-3.5 h-3.5 text-[#FDE06B]" />
            <span>{lang === 'bn' ? 'ডার্ক মোড' : 'Dark Mode'}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  </div>
);

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  onNavigate,
}) => {
  const copy = SITE_COPY[lang];
  const [policyOpen, setPolicyOpen] = useState(false);

  const quickLinks = [
    { id: 'home', labelBn: 'হোম', labelEn: 'Home', action: () => onNavigate('home') },
    {
      id: 'operators',
      labelBn: 'অপারেটরসমূহ',
      labelEn: 'Operators',
      action: () => onNavigate('operators'),
    },
    {
      id: 'benefits',
      labelBn: 'সুবিধাসমূহ',
      labelEn: 'Benefits',
      action: () => onNavigate('benefits'),
    },
    {
      id: 'guidelines',
      labelBn: 'নির্দেশিকা',
      labelEn: 'Guidelines',
      action: () => onNavigate('guidelines'),
    },
    {
      id: 'notices',
      labelBn: 'বিজ্ঞপ্তি',
      labelEn: 'Notices',
      action: () => onNavigate('notices'),
    },
    {
      id: 'privacy',
      labelBn: 'গোপনীয়তা নীতি',
      labelEn: 'Privacy Policy',
      action: () => setPolicyOpen(true),
    },
  ];

  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-[#044735] via-[#033628] to-[#02241B] dark:from-[#06221A] dark:via-[#041812] dark:to-[#020E0A] text-white border-t-2 border-[#F4C430]/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-44 rounded-full blur-3xl bg-[#10B981]/12"
      />

      {/* Desktop & Tablet Structured Layout */}
      <div className="hidden sm:block relative z-10 max-w-[1160px] mx-auto px-6 py-9">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Text Block + Language & Theme Controls */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left focus:outline-none cursor-pointer block"
            >
              <p className="text-[11.5px] font-bold text-[#FDE06B] tracking-wide">
                {lang === 'bn'
                  ? 'নতুন বছর ২০২৭ · উইন্টার ক্যাম্পেইন'
                  : 'New Year 2027 · Winter Campaign'}
              </p>
              <p className="text-2xl font-extrabold text-white mt-0.5 leading-tight">
                {lang === 'bn'
                  ? '৫০ GB ফ্রি মোবাইল ডেটা'
                  : '50 GB Free Mobile Data'}
              </p>
            </button>

            <p className="text-[14px] text-emerald-100/85 leading-relaxed max-w-sm">
              {copy.footerTagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-emerald-100/90">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7]" />
                {lang === 'bn' ? 'সকল ৫টি অপারেটর' : 'All 5 Operators'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7]" />
                {lang === 'bn' ? '৩০ দিন মেয়াদ' : '30 Days Validity'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FDE06B]" />
                4G LTE
              </span>
            </div>

            <div className="pt-1">
              <FooterControls
                lang={lang}
                onChangeLang={onChangeLang}
                theme={theme}
                onToggleTheme={onToggleTheme}
              />
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="text-[15px] font-extrabold text-[#FDE06B] mb-3.5 tracking-wide">
              {copy.footerLinksTitle}
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-[14px] font-semibold text-emerald-50/90">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={link.action}
                    className="hover:text-[#FDE06B] hover:translate-x-0.5 transition-all cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#F4C430]/80" />
                    <span>{lang === 'bn' ? link.labelBn : link.labelEn}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule & Quick Action Card */}
          <div className="md:col-span-4">
            <div className="rounded-2xl bg-white/8 backdrop-blur-xs border border-white/15 p-4.5 space-y-3 shadow-inner">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FDE06B]">
                <CalendarClock className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'bn' ? 'ক্যাম্পেইন সময়সূচি' : 'Campaign Schedule'}
                </span>
              </div>
              <p className="text-[15px] font-extrabold text-white leading-snug">
                {lang === 'bn'
                  ? '১ জানুয়ারি ২০২৭ · রাত ১২:০০টা'
                  : 'January 1, 2027 · 12:00 AM BST'}
              </p>
              <a
                href="mailto:support@freedatanet.app"
                className="inline-flex items-center gap-2 text-xs text-emerald-100/85 hover:text-[#FDE06B] transition-colors font-sans"
              >
                <Mail className="w-3.5 h-3.5 text-[#FDE06B] shrink-0" />
                <span>support@freedatanet.app</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('checker')}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#FCE068] via-[#F4C430] to-[#E5A200] hover:from-[#FFE478] hover:to-[#F2B705] text-[#042A1F] text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
              >
                <span>{copy.heroCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Executive Mobile Footer */}
      <div className="sm:hidden relative z-10 px-4 pt-5 pb-4 flex flex-col items-center text-center gap-3.5">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer"
        >
          <p className="text-[11px] font-bold text-[#FDE06B]">
            {lang === 'bn'
              ? 'নতুন বছর ২০২৭ · উইন্টার ক্যাম্পেইন'
              : 'New Year 2027 · Winter Campaign'}
          </p>
          <p className="text-[17px] font-extrabold text-white mt-0.5 leading-tight">
            {lang === 'bn' ? '৫০ GB ফ্রি মোবাইল ডেটা' : '50 GB Free Mobile Data'}
          </p>
        </button>

        <FooterControls
          lang={lang}
          onChangeLang={onChangeLang}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] font-bold text-emerald-100/95">
          {quickLinks
            .filter((l) => l.id !== 'home')
            .map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={link.action}
                className="hover:text-[#FDE06B] transition-colors cursor-pointer"
              >
                {lang === 'bn' ? link.labelBn : link.labelEn}
              </button>
            ))}
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/8 border border-white/12 text-[11px] text-emerald-100/90 font-semibold">
          <CalendarClock className="w-3.5 h-3.5 text-[#FDE06B]" />
          <span>
            {lang === 'bn'
              ? '১ জানুয়ারি ২০২৭ · রাত ১২:০০টা'
              : 'Jan 1, 2027 · 12:00 AM BST'}
          </span>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#011A13] dark:bg-[#010806] border-t border-white/10">
        <div className="max-w-[1160px] mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[10.5px] sm:text-xs text-emerald-100/80">
          <button
            type="button"
            onClick={() => setPolicyOpen(true)}
            className="hover:text-white transition-colors cursor-pointer text-center sm:text-left"
          >
            {copy.footerCopyright}
          </button>
          <span className="text-[10.5px] text-[#FDE06B]/85 font-semibold whitespace-nowrap">
            {lang === 'bn' ? 'উইন্টার ডেটা উপহার · ২০২৭' : 'Winter Data Gift · 2027'}
          </span>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      <AnimatePresence>
        {policyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPolicyOpen(false)}
            className="fixed inset-0 z-50 bg-[#051812]/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#0F221C] text-[#122B23] dark:text-[#E8F3EE] rounded-2xl shadow-2xl border border-emerald-900/15 dark:border-emerald-400/20 overflow-hidden"
            >
              <div className="px-6 py-4 bg-[#F2F8F5] dark:bg-[#132C24] border-b border-slate-100 dark:border-emerald-900/40 flex items-center justify-between">
                <h3 className="text-base font-bold text-[#0E3326] dark:text-white">
                  {lang === 'bn'
                    ? 'গোপনীয়তা নীতি ও তথ্য সুরক্ষা'
                    : 'Privacy & Data Protection Policy'}
                </h3>
                <button
                  type="button"
                  onClick={() => setPolicyOpen(false)}
                  className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  aria-label="Close privacy dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-3 text-sm text-slate-700 dark:text-emerald-50/85 leading-relaxed">
                <p>
                  {lang === 'bn'
                    ? 'আপনার প্রবেশকৃত মোবাইল নম্বর সম্পূর্ণ সুরক্ষিত রাখা হয় এবং কোনো তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।'
                    : 'Your entered mobile number is kept strictly private and is never shared with third parties.'}
                </p>
                <p>
                  {lang === 'bn'
                    ? 'আপনার মতামত, উত্তর ও লাইক শুধুমাত্র আপনার ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকে।'
                    : 'Your comments, replies, and likes are stored solely in your local browser storage.'}
                </p>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setPolicyOpen(false)}
                    className="px-5 py-2 rounded-lg bg-[#006A4E] dark:bg-[#138867] text-white text-sm font-semibold hover:bg-[#00533D] cursor-pointer"
                  >
                    {lang === 'bn' ? 'বুঝেছি' : 'Got it'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
