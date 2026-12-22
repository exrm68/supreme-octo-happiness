import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Lock,
  Search,
  ShieldCheck,
  Signal,
} from 'lucide-react';
import {
  buildReferralUrl,
  detectOperatorByPrefix,
  formatBengaliNumber,
  Language,
  OPERATORS,
  OperatorId,
  PORTAL_IMAGES,
  SITE_COPY,
} from '../data/portalData';
import {
  getAllVerifiedRecords,
  getVerifiedRecord,
  saveVerifiedRecord,
  VerifiedRecord,
} from '../hooks/useNewYearCountdown';
import { BangladeshFlagIcon, OperatorLogo } from './BrandEmblems';
import { RevealSection } from './MotionPrimitives';
import { VerificationOverlay } from './VerificationOverlay';

interface EligibilityCheckerProps {
  lang: Language;
  selectedOperator: OperatorId;
  onSelectOperator: (op: OperatorId) => void;
  onLatestRefCode?: (refCode?: string) => void;
}

export const EligibilityChecker: React.FC<EligibilityCheckerProps> = ({
  lang,
  selectedOperator,
  onSelectOperator,
  onLatestRefCode,
}) => {
  const copy = SITE_COPY[lang];
  const [phoneInput, setPhoneInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [suggestedOp, setSuggestedOp] = useState<OperatorId | null>(null);
  const [studentsFailed, setStudentsFailed] = useState(false);

  const [overlayOpen, setOverlayOpen] = useState(false);
  const [overlayIsRepeat, setOverlayIsRepeat] = useState(false);
  const [activeRecord, setActiveRecord] = useState<VerifiedRecord | null>(null);
  const [recentRecords, setRecentRecords] = useState<VerifiedRecord[]>(() =>
    Object.values(getAllVerifiedRecords())
      .sort((a, b) => b.checkedAt - a.checkedAt)
      .slice(0, 3)
  );

  const activeOp = useMemo(
    () => OPERATORS.find((op) => op.id === selectedOperator) ?? OPERATORS[0],
    [selectedOperator]
  );

  const formatPrefixList = (prefixes: string[]) =>
    prefixes
      .map((p) => formatBengaliNumber(p, lang))
      .join(lang === 'bn' ? ' বা ' : ' or ');

  const handlePhoneChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '').slice(0, 11);
    setPhoneInput(digitsOnly);

    if (digitsOnly.length >= 3) {
      const detected = detectOperatorByPrefix(digitsOnly);
      if (detected && detected !== selectedOperator) {
        const detectedInfo = OPERATORS.find((o) => o.id === detected);
        setSuggestedOp(detected);
        setErrorMsg(
          lang === 'bn'
            ? `${activeOp.nameBn}-এর নম্বর ${formatPrefixList(
                activeOp.prefixes
              )} দিয়ে শুরু হতে হবে। আপনি ${formatBengaliNumber(
                digitsOnly.slice(0, 3),
                lang
              )} লিখেছেন (${detectedInfo?.nameBn ?? ''})।`
            : `${activeOp.nameEn} numbers must start with ${formatPrefixList(
                activeOp.prefixes
              )}. You entered ${digitsOnly.slice(0, 3)} (${
                detectedInfo?.nameEn ?? ''
              }).`
        );
        return;
      }
      if (!detected) {
        setSuggestedOp(null);
        setErrorMsg(
          lang === 'bn'
            ? `${activeOp.nameBn}-এর সঠিক নম্বর ${formatPrefixList(
                activeOp.prefixes
              )} দিয়ে শুরু হতে হবে।`
            : `Valid ${activeOp.nameEn} numbers must start with ${formatPrefixList(
                activeOp.prefixes
              )}.`
        );
        return;
      }
    }

    setSuggestedOp(null);
    setErrorMsg('');
  };

  // Keep prefix mismatch warning synced whenever selectedOperator changes from either card strip or radio buttons
  useEffect(() => {
    if (phoneInput.length < 3) {
      setSuggestedOp(null);
      setErrorMsg('');
      return;
    }
    const detected = detectOperatorByPrefix(phoneInput);
    if (detected && detected !== selectedOperator) {
      const detectedInfo = OPERATORS.find((o) => o.id === detected);
      setSuggestedOp(detected);
      setErrorMsg(
        lang === 'bn'
          ? `${activeOp.nameBn}-এর নম্বর ${formatPrefixList(
              activeOp.prefixes
            )} দিয়ে শুরু হতে হবে। আপনি ${formatBengaliNumber(
              phoneInput.slice(0, 3),
              lang
            )} লিখেছেন (${detectedInfo?.nameBn ?? ''})।`
          : `${activeOp.nameEn} numbers must start with ${formatPrefixList(
              activeOp.prefixes
            )}. You entered ${phoneInput.slice(0, 3)} (${
              detectedInfo?.nameEn ?? ''
            }).`
      );
      return;
    }
    if (!detected) {
      setSuggestedOp(null);
      setErrorMsg(
        lang === 'bn'
          ? `${activeOp.nameBn}-এর সঠিক নম্বর ${formatPrefixList(
              activeOp.prefixes
            )} দিয়ে শুরু হতে হবে।`
          : `Valid ${activeOp.nameEn} numbers must start with ${formatPrefixList(
              activeOp.prefixes
            )}.`
      );
      return;
    }
    setSuggestedOp(null);
    setErrorMsg('');
  }, [selectedOperator, phoneInput, activeOp, lang]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = phoneInput.replace(/\D/g, '');
    const expectedPrefixHint = formatPrefixList(activeOp.prefixes);

    if (!/^01[3-9]\d{8}$/.test(clean)) {
      setSuggestedOp(null);
      setErrorMsg(
        lang === 'bn'
          ? `${activeOp.nameBn}-এর ১১ সংখ্যার সঠিক নম্বর লিখুন (${expectedPrefixHint} দিয়ে শুরু, যেমন: ${activeOp.prefixes[0]}XXXXXXXX)`
          : `Enter a valid 11-digit ${activeOp.nameEn} number starting with ${expectedPrefixHint} (e.g. ${activeOp.prefixes[0]}XXXXXXXX)`
      );
      return;
    }

    const detectedOp = detectOperatorByPrefix(clean);
    if (detectedOp !== selectedOperator) {
      const detectedInfo = OPERATORS.find((o) => o.id === detectedOp);
      setSuggestedOp(detectedOp);
      setErrorMsg(
        lang === 'bn'
          ? `আপনি ${activeOp.nameBn} নির্বাচন করেছেন, কিন্তু নম্বরটি ${detectedInfo?.nameBn ?? ''} (${formatBengaliNumber(
              clean.slice(0, 3),
              lang
            )})। ${expectedPrefixHint} দিয়ে শুরু হওয়া নম্বর দিন অথবা অপারেটর পরিবর্তন করুন।`
          : `You selected ${activeOp.nameEn}, but this prefix (${clean.slice(
              0,
              3
            )}) belongs to ${detectedInfo?.nameEn ?? ''}. Enter a number starting with ${expectedPrefixHint} or switch operator.`
      );
      return;
    }

    setErrorMsg('');
    setSuggestedOp(null);

    const existing = getVerifiedRecord(clean);
    if (existing) {
      setOverlayIsRepeat(true);
      setActiveRecord(existing);
      setOverlayOpen(true);
      return;
    }

    const rand = Math.floor(100000 + Math.random() * 899999);
    const refCode = `BD-ICT-2027-${rand}`;
    const created: VerifiedRecord = {
      phone: clean,
      operator: selectedOperator,
      refCode,
      checkedAt: Date.now(),
      shareVerified: false,
      referralUrl: buildReferralUrl(refCode),
    };
    saveVerifiedRecord(created);
    if (onLatestRefCode) onLatestRefCode(created.refCode);
    setRecentRecords(
      Object.values(getAllVerifiedRecords())
        .sort((a, b) => b.checkedAt - a.checkedAt)
        .slice(0, 3)
    );
    setOverlayIsRepeat(false);
    setActiveRecord(created);
    setOverlayOpen(true);
  };

  const handleRecordUpdated = (updated: VerifiedRecord) => {
    setActiveRecord(updated);
    if (onLatestRefCode) onLatestRefCode(updated.refCode);
    setRecentRecords(
      Object.values(getAllVerifiedRecords())
        .sort((a, b) => b.checkedAt - a.checkedAt)
        .slice(0, 3)
    );
  };

  const reopenSavedRecord = (record: VerifiedRecord) => {
    onSelectOperator(record.operator);
    setPhoneInput(record.phone);
    setOverlayIsRepeat(true);
    setActiveRecord(record);
    setOverlayOpen(true);
  };

  return (
    <section
      id="checker"
      className="max-w-[1160px] mx-auto px-3 sm:px-6 pt-1.5 sm:pt-2 pb-2.5 sm:pb-4"
    >
      <RevealSection>
        <div className="portal-card rounded-2xl overflow-hidden bg-white dark:bg-[#0F221C]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left + Center Interactive Panel */}
            <div className="lg:col-span-8 p-3.5 sm:p-6 flex flex-col justify-center">
              {/* Heading */}
              <div className="flex items-start sm:items-center gap-2.5 mb-3.5 sm:mb-4">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#E6F4EF] dark:bg-[#163A2E] text-[#006A4E] dark:text-[#6EE7B7] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                  <ShieldCheck className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                </span>
                <h2 className="text-[17px] sm:text-[23px] font-extrabold text-[#0E3326] dark:text-white tracking-tight leading-snug">
                  {copy.checkerHeading}
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5 sm:gap-6">
                {/* Photorealistic Studio Titanium Smartphone Mockup */}
                <div className="hidden sm:flex items-center justify-center shrink-0 w-[166px]">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 4.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative w-[162px] rounded-2xl bg-white p-1.5 dark:shadow-xl select-none"
                  >
                    <img
                      src={PORTAL_IMAGES.phoneMockup}
                      alt="Smartphone eligibility confirmation display"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto pointer-events-none"
                    />
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center pr-3 pb-1 text-center pointer-events-none"
                      style={{
                        transform:
                          'perspective(500px) rotateY(-12deg) rotateZ(-1.5deg)',
                      }}
                    >
                      <div className="w-9 h-9 rounded-full bg-[#149457] flex items-center justify-center mb-1.5 shadow-sm">
                        <Check className="w-5 h-5 text-white stroke-[3]" />
                      </div>

                      <p className="text-[19px] font-bold text-[#00553E] leading-none tabular-nums">
                        {lang === 'bn' ? '৫০' : '50'}{' '}
                        <span className="font-sans text-[15px] font-extrabold">
                          GB
                        </span>
                      </p>
                      <p className="text-[13px] font-bold text-[#0F3829] mt-0.5 leading-tight">
                        {lang === 'bn' ? 'নিশ্চিত' : 'Verified'}
                      </p>

                      <div
                        className="mt-2 px-2 py-0.5 rounded-full text-[9px] font-bold text-white shadow-xs"
                        style={{ backgroundColor: activeOp.accent }}
                      >
                        {lang === 'bn'
                          ? activeOp.nameBn.split(' ')[0]
                          : activeOp.nameEn.split(' ')[0]}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Form Panel */}
                <div className="flex-1 w-full">
                  <form onSubmit={handleVerify} className="space-y-3 sm:space-y-4">
                    {/* Step 1: Operator Selector — Single-row 5-column radio strip */}
                    <div>
                      <label className="block text-[14.5px] sm:text-[15.5px] font-extrabold text-[#143328] dark:text-emerald-100 mb-2">
                        {copy.step1Label}
                      </label>
                      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                        {OPERATORS.map((op) => {
                          const selected = selectedOperator === op.id;
                          return (
                            <button
                              key={op.id}
                              type="button"
                              onClick={() => {
                                onSelectOperator(op.id);
                                setSuggestedOp(null);
                                setErrorMsg('');
                              }}
                              aria-label={lang === 'bn' ? op.nameBn : op.nameEn}
                              title={`${lang === 'bn' ? op.nameBn : op.nameEn} (${op.prefixes.join(', ')})`}
                              className={`relative h-11 sm:h-12 px-1 sm:px-2 rounded-lg border flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 text-[10px] sm:text-xs font-bold transition-all cursor-pointer bg-white ${
                                selected
                                  ? 'border-[#006A4E] dark:border-[#34D399] bg-[#F2FAF6] ring-1 sm:ring-2 ring-[#006A4E]/25 dark:ring-[#34D399]/30 text-[#004D38] shadow-sm'
                                  : 'border-slate-200 dark:border-white/20 text-slate-800 hover:border-emerald-400'
                              }`}
                            >
                              <span
                                className={`hidden sm:flex w-3.5 h-3.5 rounded-full items-center justify-center shrink-0 transition-colors ${
                                  selected
                                    ? 'bg-[#006A4E] text-white'
                                    : 'border border-slate-300 bg-white'
                                }`}
                              >
                                {selected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                              </span>
                              <OperatorLogo
                                operator={op.id}
                                className={
                                  op.id === 'banglalink'
                                    ? 'h-3.5 sm:h-4 w-auto max-w-[44px] sm:max-w-[54px] object-contain shrink-0'
                                    : op.id === 'teletalk'
                                    ? 'h-5 sm:h-6 w-auto max-w-[48px] sm:max-w-[60px] object-contain shrink-0'
                                    : 'h-5 sm:h-6 w-5 sm:w-6 object-contain shrink-0'
                                }
                              />
                              <span className="sm:hidden text-[9px] font-bold leading-none text-slate-700 truncate max-w-full">
                                {lang === 'bn'
                                  ? op.nameBn.split(' ')[0]
                                  : op.nameEn.split(' ')[0]}
                              </span>
                              {selected && (
                                <span
                                  aria-hidden="true"
                                  className="sm:hidden absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#006A4E] text-white flex items-center justify-center shadow"
                                >
                                  <Check className="w-2 h-2 stroke-[3]" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Dynamic Selected Operator Rules & 50 GB Offer Card */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeOp.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22 }}
                          className="mt-2.5 rounded-xl bg-[#F4FAF7] dark:bg-[#112A22] border border-[#006A4E]/15 dark:border-emerald-400/20 p-3 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="bg-white rounded-md p-1 border border-black/5 shrink-0">
                                <OperatorLogo
                                  operator={activeOp.id}
                                  className={
                                    activeOp.id === 'banglalink'
                                      ? 'h-3.5 w-auto max-w-[56px] object-contain'
                                      : activeOp.id === 'teletalk'
                                      ? 'h-6 w-auto max-w-[64px] object-contain'
                                      : 'h-5 w-5 object-contain'
                                  }
                                />
                              </div>
                              <div className="leading-tight min-w-0">
                                <p className="text-xs sm:text-[13px] font-bold text-[#0E3326] dark:text-white truncate">
                                  {lang === 'bn' ? activeOp.nameBn : activeOp.nameEn} ·{' '}
                                  <span className="text-[#006A4E] dark:text-[#6EE7B7]">
                                    {lang === 'bn' ? activeOp.offerBn : activeOp.offerEn}
                                  </span>
                                </p>
                                <p className="text-[10.5px] text-slate-500 dark:text-emerald-200/70 font-sans truncate">
                                  {activeOp.officialName} ({activeOp.prefixes.join(', ')})
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold shrink-0">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#183B30] text-[#005A42] dark:text-[#86EFAC] border border-emerald-900/10 dark:border-emerald-400/20">
                                <CalendarDays className="w-3 h-3" />
                                {lang === 'bn' ? activeOp.validityBn : activeOp.validityEn}
                              </span>
                              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-[#183B30] text-[#005A42] dark:text-[#86EFAC] border border-emerald-900/10 dark:border-emerald-400/20">
                                <Signal className="w-3 h-3" />
                                {lang === 'bn' ? activeOp.networkBn : activeOp.networkEn}
                              </span>
                            </div>
                          </div>

                          <div className="pt-1.5 border-t border-emerald-900/10 dark:border-emerald-400/15 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div>
                              <p className="text-[10.5px] font-bold text-[#005A42] dark:text-[#6EE7B7] mb-1 inline-flex items-center gap-1">
                                <Info className="w-3 h-3" />
                                {lang === 'bn' ? 'শর্তাবলী ও নিয়ম:' : 'Eligibility Rules:'}
                              </p>
                              <ul className="space-y-0.5">
                                {(lang === 'bn' ? activeOp.rulesBn : activeOp.rulesEn)
                                  .slice(0, 3)
                                  .map((rule, i) => (
                                    <li
                                      key={i}
                                      className="text-[11px] text-slate-700 dark:text-emerald-50/85 flex items-start gap-1 leading-snug"
                                    >
                                      <CheckCircle2 className="w-3 h-3 text-[#006A4E] dark:text-[#34D399] shrink-0 mt-0.5" />
                                      <span>{rule}</span>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-[10.5px] font-bold text-[#005A42] dark:text-[#6EE7B7] mb-1 inline-flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                {lang === 'bn'
                                  ? '৫০ GB দিয়ে যা করা যাবে:'
                                  : 'Use 50 GB For:'}
                              </p>
                              <ul className="space-y-0.5">
                                {(lang === 'bn' ? activeOp.usageBn : activeOp.usageEn).map(
                                  (item, i) => (
                                    <li
                                      key={i}
                                      className="text-[11px] text-slate-700 dark:text-emerald-50/85 flex items-start gap-1 leading-snug"
                                    >
                                      <span className="text-[#006A4E] dark:text-[#34D399] font-bold">
                                        •
                                      </span>
                                      <span>{item}</span>
                                    </li>
                                  )
                                )}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Step 2: Mobile Number Input with inline Bangladesh Flag */}
                    <div>
                      <label
                        htmlFor="bd-mobile-input"
                        className="block text-[14.5px] sm:text-[15.5px] font-extrabold text-[#143328] dark:text-emerald-100 mb-2"
                      >
                        {copy.step2Label}
                      </label>
                      <div className="flex items-stretch rounded-lg border border-slate-300 dark:border-emerald-600/50 focus-within:border-[#006A4E] dark:focus-within:border-[#34D399] focus-within:ring-2 focus-within:ring-[#006A4E]/15 dark:focus-within:ring-[#34D399]/20 bg-white dark:bg-[#091813] overflow-hidden transition-all">
                        <div className="px-2.5 sm:px-3 bg-[#F6F9F7] dark:bg-[#122A22] border-r border-slate-200 dark:border-emerald-700/40 flex items-center gap-1.5 text-sm font-bold text-[#143328] dark:text-emerald-100 shrink-0">
                          <BangladeshFlagIcon className="w-[18px] h-3" />
                          <span className="tabular-nums text-[13px] sm:text-sm">
                            {lang === 'bn' ? '+৮৮০' : '+880'}
                          </span>
                        </div>
                        <input
                          id="bd-mobile-input"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="off"
                          value={phoneInput}
                          onChange={(e) => handlePhoneChange(e.target.value)}
                          placeholder={`${activeOp.prefixes[0]}XXXXXXXX`}
                          className="w-full min-w-0 px-2.5 sm:px-3.5 py-2.5 text-[15px] sm:text-base font-semibold tracking-wider text-[#102E24] dark:text-white placeholder:text-slate-400 dark:placeholder:text-emerald-200/35 bg-transparent focus:outline-none tabular-nums"
                        />
                        <div className="hidden sm:flex items-center gap-1 pr-3 text-[11px] font-medium text-slate-400 dark:text-emerald-200/55 shrink-0 pointer-events-none select-none">
                          <Lock className="w-3 h-3 text-[#006A4E]/80 dark:text-[#6EE7B7]" />
                          <span className="whitespace-nowrap">
                            {lang === 'bn' ? 'সুরক্ষিত সংযোগ' : 'Secure'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-emerald-200/70 font-medium">
                          <Lock className="w-3 h-3 text-[#006A4E] dark:text-[#6EE7B7] shrink-0" />
                          <span className="truncate">
                            {lang === 'bn'
                              ? `${activeOp.nameBn} কোড: ${formatPrefixList(activeOp.prefixes)}`
                              : `${activeOp.nameEn} prefix: ${formatPrefixList(activeOp.prefixes)}`}
                          </span>
                        </span>
                        <span className="text-slate-400 dark:text-emerald-200/50 tabular-nums shrink-0">
                          {formatBengaliNumber(phoneInput.length, lang)}/
                          {formatBengaliNumber(11, lang)}
                        </span>
                      </div>

                      <AnimatePresence>
                        {errorMsg && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-2 rounded-lg bg-[#FEF2F2] dark:bg-[#3A1416] border border-[#EF4444]/35 px-3 py-2 flex flex-wrap items-center justify-between gap-2"
                          >
                            <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5] leading-snug">
                              {errorMsg}
                            </p>
                            {suggestedOp && (
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectOperator(suggestedOp);
                                  setSuggestedOp(null);
                                  setErrorMsg('');
                                }}
                                className="px-2.5 py-1 rounded-md bg-[#006A4E] hover:bg-[#00533D] text-white text-[11px] font-bold cursor-pointer whitespace-nowrap shrink-0"
                              >
                                {lang === 'bn'
                                  ? `${
                                      OPERATORS.find((o) => o.id === suggestedOp)?.nameBn.split(
                                        ' '
                                      )[0] ?? ''
                                    } সিলেক্ট করুন`
                                  : `Switch to ${
                                      OPERATORS.find((o) => o.id === suggestedOp)?.nameEn.split(
                                        ' '
                                      )[0] ?? ''
                                    }`}
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full py-2.5 sm:py-3 px-5 rounded-lg bg-gradient-to-r from-[#005A42] via-[#007455] to-[#005D44] hover:from-[#004A36] hover:to-[#00664B] dark:from-[#0F7B5C] dark:to-[#15936F] dark:hover:from-[#14906C] dark:hover:to-[#1AA87F] text-white text-[15px] sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_rgba(0,94,69,0.5)] transition-colors cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                      <span className="sm:hidden">
                        {lang === 'bn' ? 'যাচাই করুন' : 'Verify Now'}
                      </span>
                      <span className="hidden sm:inline">{copy.verifyBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>

                    {/* Recently Checked Numbers Quick Access */}
                    {recentRecords.length > 0 && (
                      <div className="pt-0.5 flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs">
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-emerald-200/65 font-medium">
                          <Clock className="w-3.5 h-3.5 text-[#006A4E] dark:text-[#6EE7B7]" />
                          {lang === 'bn' ? 'সাম্প্রতিক:' : 'Recent:'}
                        </span>
                        {recentRecords.map((rec) => (
                          <button
                            key={rec.phone}
                            type="button"
                            onClick={() => reopenSavedRecord(rec)}
                            className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-[#ECF7F2] dark:bg-[#143429] hover:bg-[#006A4E] hover:text-white dark:hover:bg-[#186F55] border border-[#006A4E]/15 dark:border-emerald-400/20 text-[#005A42] dark:text-[#86EFAC] font-semibold tabular-nums transition-colors cursor-pointer"
                          >
                            {rec.phone}
                          </button>
                        ))}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>

            {/* Right Students & National Memorial Photo — shown on tablets & desktops to keep phone view ultra-compact */}
            <div className="hidden sm:block lg:col-span-4 relative min-h-[210px] lg:min-h-full overflow-hidden bg-white dark:bg-[#0F221C]">
              {!studentsFailed ? (
                <motion.img
                  whileHover={{ scale: 1.025 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  src={PORTAL_IMAGES.studentsMemorial}
                  alt="Smiling Bangladeshi students checking smartphones in front of National Martyrs Memorial"
                  referrerPolicy="no-referrer"
                  onError={() => setStudentsFailed(true)}
                  className="w-full h-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#EAF5EF] to-[#CBE5D8] dark:from-[#122F25] dark:to-[#0C211A]" />
              )}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white dark:from-[#0F221C] to-transparent pointer-events-none" />
              <div className="lg:hidden absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white dark:from-[#0F221C] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Fullscreen Animated Verification Loading + Share Gate + Countdown Overlay */}
      <VerificationOverlay
        lang={lang}
        isOpen={overlayOpen}
        isRepeat={overlayIsRepeat}
        record={activeRecord}
        onRecordUpdated={handleRecordUpdated}
        onClose={() => setOverlayOpen(false)}
      />
    </section>
  );
};
