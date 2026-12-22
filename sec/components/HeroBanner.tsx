import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarClock } from 'lucide-react';
import { formatBengaliNumber, Language, SITE_COPY } from '../data/portalData';
import { padTwo, useNewYearCountdown } from '../hooks/useNewYearCountdown';

interface HeroBannerProps {
  lang: Language;
  onStartCheck: () => void;
}

const WINTER_POSTER_IMG =
  '/assets/images/winter_4g_data_poster_1797972269347.webp';

export const HeroBanner: React.FC<HeroBannerProps> = ({ lang, onStartCheck }) => {
  const copy = SITE_COPY[lang];
  const countdown = useNewYearCountdown();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#DCEFE7]/85 via-[#E8F5EE]/75 to-transparent dark:from-[#041B14]/85 dark:via-[#062219]/75 dark:to-transparent pt-0 pb-1 sm:pt-4 sm:pb-3 transition-colors"
    >
      <div className="relative z-10 max-w-[1160px] mx-auto px-0 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.995 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-none sm:rounded-2xl overflow-hidden bg-[#04241B] border-b sm:border border-[#006A4E]/20 dark:border-emerald-400/25 shadow-[0_14px_34px_-22px_rgba(0,68,48,0.45)] dark:shadow-[0_24px_56px_-22px_rgba(0,0,0,0.75)]"
        >
          {/* Full Generated Bangla 4G Mobile Data Winter Gift Box Poster — zero coded text overlaid */}
          <button
            type="button"
            onClick={onStartCheck}
            aria-label={copy.heroCta}
            className="block w-full relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C430] cursor-pointer overflow-hidden bg-[#04241B]"
          >
            <motion.img
              src={WINTER_POSTER_IMG}
              referrerPolicy="no-referrer"
              alt={
                lang === 'bn'
                  ? 'নতুন বছর ২০২৭ উইন্টার ক্যাম্পেইন — ৫০ GB ফ্রি মোবাইল ডেটা (4G LTE)'
                  : 'New Year 2027 Winter Campaign — 50 GB Free Mobile Data (4G LTE)'
              }
              initial={{ scale: 1.015 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.008]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10"
            />
          </button>

          {/* Integrated Bottom Emerald Bar with Elevated Live Countdown + Eligibility Button */}
          <div className="bg-gradient-to-r from-[#003F2E] via-[#006247] to-[#004A36] dark:from-[#052119] dark:via-[#0A382A] dark:to-[#06241B] px-3.5 sm:px-6 py-3 sm:py-3.5 border-t-2 border-[#F4C430]/80 flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Live Countdown Block */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2 sm:gap-3.5 text-white">
              <div className="flex items-center gap-2 text-[11.5px] sm:text-[13px] font-bold text-[#F9DF7A] whitespace-nowrap">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4C430] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F4C430]" />
                </span>
                <CalendarClock className="w-4 h-4 shrink-0 hidden sm:block" />
                <span>
                  {lang === 'bn'
                    ? '১ জানুয়ারি ২০২৭ · রাত ১২:০০টা'
                    : 'Jan 1, 2027 · 12:00 AM BST'}
                </span>
              </div>

              {!countdown.isComplete ? (
                <div
                  className="inline-flex items-center gap-1 sm:gap-1.5 tabular-nums"
                  aria-label="Countdown to January 1, 2027"
                >
                  {[
                    { val: padTwo(countdown.days), lbl: lang === 'bn' ? 'দিন' : 'Day' },
                    { val: padTwo(countdown.hours), lbl: lang === 'bn' ? 'ঘণ্টা' : 'Hr' },
                    { val: padTwo(countdown.minutes), lbl: lang === 'bn' ? 'মিনিট' : 'Min' },
                    {
                      val: padTwo(countdown.seconds),
                      lbl: lang === 'bn' ? 'সেকেন্ড' : 'Sec',
                      accent: true,
                    },
                  ].map((unit, idx) => (
                    <React.Fragment key={unit.lbl}>
                      {idx > 0 && (
                        <span className="text-[#F4C430]/80 font-extrabold text-sm sm:text-base -mt-2.5 select-none">
                          :
                        </span>
                      )}
                      <div className="min-w-[46px] sm:min-w-[54px] px-1.5 sm:px-2 py-1 rounded-lg bg-[#002D20]/75 dark:bg-black/35 border border-white/15 shadow-inner text-center">
                        <span
                          className={`block text-[15px] sm:text-[17px] font-extrabold leading-none ${
                            unit.accent ? 'text-[#FDE06B]' : 'text-white'
                          }`}
                        >
                          {formatBengaliNumber(unit.val, lang)}
                        </span>
                        <span className="block text-[9px] sm:text-[10px] font-semibold text-emerald-100/85 mt-0.5 leading-none">
                          {unit.lbl}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <span className="text-sm font-bold text-[#86EFAC]">
                  {lang === 'bn' ? 'এখন সক্রিয়!' : 'Live Now!'}
                </span>
              )}
            </div>

            <motion.button
              type="button"
              onClick={onStartCheck}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full sm:rounded-xl bg-gradient-to-r from-[#FCE068] via-[#F4C430] to-[#E5A200] hover:from-[#FFE478] hover:to-[#F2B705] text-[#053022] text-sm sm:text-[15px] font-extrabold shadow-[0_10px_24px_-6px_rgba(0,0,0,0.45)] transition-all cursor-pointer whitespace-nowrap shrink-0 relative overflow-hidden"
            >
              <span className="relative z-10">{copy.heroCta}</span>
              <ArrowRight className="w-4 h-4 relative z-10" />
              <span
                aria-hidden="true"
                className="absolute inset-0 hero-sheen opacity-60 pointer-events-none"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
