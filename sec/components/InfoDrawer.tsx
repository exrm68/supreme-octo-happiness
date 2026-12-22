import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  FileText,
  Globe,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import { formatBengaliNumber, Language, NOTICES } from '../data/portalData';

export type DrawerSection = 'benefits' | 'guidelines' | 'notices' | null;

interface InfoDrawerProps {
  lang: Language;
  activeSection: DrawerSection;
  highlightNoticeId?: string | null;
  onClose: () => void;
}

export const InfoDrawer: React.FC<InfoDrawerProps> = ({
  lang,
  activeSection,
  highlightNoticeId,
  onClose,
}) => {
  const title =
    activeSection === 'benefits'
      ? lang === 'bn'
        ? 'প্রধান সুবিধাসমূহ'
        : 'Key Benefits'
      : activeSection === 'guidelines'
      ? lang === 'bn'
        ? 'সেবা গ্রহণের নির্দেশিকা'
        : 'Step-by-Step Guidelines'
      : lang === 'bn'
      ? 'বিজ্ঞপ্তি ও নোটিশ'
      : 'Notices & Circulars';

  const stats = [
    { icon: Globe, value: 64, labelBn: 'জেলা কাভারেজ', labelEn: 'Districts' },
    { icon: Smartphone, value: 5, labelBn: 'জাতীয় অপারেটর', labelEn: 'Operators' },
    { icon: Users, value: 50, suffix: ' GB', labelBn: 'ডেটা বরাদ্দ', labelEn: 'Data Quota' },
    { icon: ShieldCheck, value: 30, labelBn: 'দিন মেয়াদকাল', labelEn: 'Days Validity' },
  ];

  const steps =
    lang === 'bn'
      ? [
          {
            num: '০১',
            title: 'অপারেটর নির্বাচন',
            desc: 'গ্রামীণফোন, রবি আজিয়াটা, এয়ারটেল, বাংলালিংক অথবা টেলিটক বাংলাদেশ — আপনার ব্যবহৃত সিম অপারেটরটি বাছাই করুন।',
          },
          {
            num: '০২',
            title: 'মোবাইল নম্বর যাচাই',
            desc: '১১ সংখ্যার সক্রিয় মোবাইল নম্বর লিখে দ্রুত নেটওয়ার্ক প্রিফিক্স ও প্রাথমিক যোগ্যতা যাচাই করুন।',
          },
          {
            num: '০৩',
            title: 'নির্দেশিকা ও সুরক্ষা',
            desc: 'কখনোই অজানা কারো সাথে ওটিপি (OTP), পিন বা এনআইডি কপি শেয়ার করবেন না।',
          },
        ]
      : [
          {
            num: '01',
            title: 'Select Operator',
            desc: 'Choose Grameenphone, Robi Axiata, Airtel, Banglalink, or Teletalk Bangladesh matching your SIM.',
          },
          {
            num: '02',
            title: 'Verify Mobile Number',
            desc: 'Enter your 11-digit number for instant local prefix validation.',
          },
          {
            num: '03',
            title: 'Stay Safe Online',
            desc: 'Never share your OTP, mobile banking PIN, or NID copy with unknown callers.',
          },
        ];

  return (
    <AnimatePresence>
      {activeSection && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#051812]/60 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-[#0D1E19] h-full shadow-2xl flex flex-col border-l border-emerald-900/15 dark:border-emerald-400/20"
          >
            <div className="px-6 py-4 bg-gradient-to-r from-[#005941] to-[#007152] dark:from-[#06291E] dark:to-[#0C4030] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#F5DC86]" />
                <h2 className="text-lg font-bold">{title}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {activeSection === 'benefits' && (
                <>
                  <div className="grid grid-cols-2 gap-3.5">
                    {stats.map((s) => {
                      const Icon = s.icon;
                      return (
                        <div
                          key={s.labelEn}
                          className="rounded-xl bg-[#F3F8F6] dark:bg-[#132C24] border border-emerald-900/10 dark:border-emerald-400/15 p-4 text-center"
                        >
                          <div className="w-9 h-9 mx-auto rounded-lg bg-white dark:bg-[#0B1B16] text-[#006A4E] dark:text-[#6EE7B7] flex items-center justify-center shadow-xs mb-2">
                            <Icon className="w-4 h-4" />
                          </div>
                          <p className="text-2xl font-extrabold text-[#0E3326] dark:text-white tabular-nums">
                            {formatBengaliNumber(s.value, lang)}
                            {s.suffix ?? ''}
                          </p>
                          <p className="text-xs font-medium text-slate-600 dark:text-emerald-200/70 mt-0.5">
                            {lang === 'bn' ? s.labelBn : s.labelEn}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="rounded-xl bg-[#EAF5F0] dark:bg-[#133227] border border-[#006A4E]/15 dark:border-emerald-400/20 p-4 space-y-2.5 text-sm text-[#14372B] dark:text-emerald-50/90">
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#006A4E] dark:text-[#6EE7B7] mt-0.5 shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'শিক্ষা, গবেষণা ও অনলাইন ক্লাসের জন্য উচ্চগতির সংযোগ।'
                          : 'High-speed access tailored for online classes and research.'}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#006A4E] dark:text-[#6EE7B7] mt-0.5 shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'দেশের সকল ৬৪ জেলায় ৫টি অনুমোদিত নেটওয়ার্কে সমর্থিত।'
                          : 'Supported across all 64 districts via 5 national operators.'}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#006A4E] dark:text-[#6EE7B7] mt-0.5 shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'ব্যক্তিগত তথ্যের গোপনীয়তা ও নিরাপত্তা সম্পূর্ণভাবে সংরক্ষিত।'
                          : 'Your personal information privacy and security are fully protected.'}
                      </span>
                    </p>
                  </div>
                </>
              )}

              {activeSection === 'guidelines' && (
                <div className="space-y-4">
                  {steps.map((step) => (
                    <div
                      key={step.num}
                      className="flex items-start gap-4 pb-4 border-b last:border-b-0 border-slate-100 dark:border-emerald-900/45"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#006A4E] dark:bg-[#138867] text-white font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums shadow-sm">
                        {step.num}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[#102E24] dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-emerald-50/80 leading-relaxed mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'notices' && (
                <div className="space-y-4">
                  {NOTICES.map((notice) => {
                    const isHighlighted = highlightNoticeId === notice.id;
                    return (
                      <article
                        key={notice.id}
                        className={`rounded-xl p-4 border transition-colors ${
                          isHighlighted
                            ? 'bg-[#EAF5F0] dark:bg-[#14372B] border-[#006A4E]/40 dark:border-emerald-400/40'
                            : 'bg-[#F7FAF8] dark:bg-[#132B23] border-emerald-900/10 dark:border-emerald-400/15'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-200/70 mb-1.5">
                          <span className="font-bold text-[#006A4E] dark:text-[#6EE7B7]">
                            {lang === 'bn' ? notice.categoryBn : notice.categoryEn}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {lang === 'bn' ? notice.dateBn : notice.dateEn}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-[#0E3326] dark:text-white mb-1.5">
                          {lang === 'bn' ? notice.titleBn : notice.titleEn}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-50/85 leading-relaxed">
                          {lang === 'bn' ? notice.bodyBn : notice.bodyEn}
                        </p>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 dark:border-emerald-900/45 bg-[#F8FBFA] dark:bg-[#0B1B16]">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-lg bg-[#006A4E] hover:bg-[#00523C] dark:bg-[#138867] dark:hover:bg-[#189E78] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
