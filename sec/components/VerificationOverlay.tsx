import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  Clock,
  Copy,
  Gift,
  Share2,
  ShieldCheck,
  Timer,
  X,
} from 'lucide-react';
import {
  buildReferralUrl,
  buildShareMessage,
  formatBengaliNumber,
  Language,
  OPERATORS,
  SharePlatform,
} from '../data/portalData';
import {
  clearPendingShare,
  getPendingShare,
  markRecordShareVerified,
  padTwo,
  savePendingShare,
  useNewYearCountdown,
  VerifiedRecord,
} from '../hooks/useNewYearCountdown';
import { FreeDataBrandMark, OperatorLogo } from './BrandEmblems';
import { SharePlatformButtons } from './ShareBar';

const REQUIRED_SHARE_SECONDS = 10;

interface VerificationOverlayProps {
  lang: Language;
  isOpen: boolean;
  isRepeat: boolean;
  record: VerifiedRecord | null;
  onRecordUpdated?: (updated: VerifiedRecord) => void;
  onClose: () => void;
}

type OverlayStage = 'loading' | 'share_required' | 'success';

const PLATFORM_LABELS: Record<SharePlatform, string> = {
  whatsapp: 'WhatsApp',
  messenger: 'Messenger',
  telegram: 'Telegram',
};

/**
 * Custom animated official success seal SVG:
 * draws emerald circle, subtle golden accent arcs, radial sparkle rays, and crisp checkmark path.
 */
const AnimatedSuccessSeal: React.FC = () => (
  <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center mb-2">
    <motion.div
      initial={{ scale: 0.7, opacity: 0.55 }}
      animate={{ scale: 1.45, opacity: 0 }}
      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
      className="absolute inset-2 rounded-full bg-[#10B981]/30"
    />
    <svg
      viewBox="0 0 120 120"
      className="w-full h-full relative z-10 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sealEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#006A4E" />
          <stop offset="55%" stopColor="#0A9367" />
          <stop offset="100%" stopColor="#14B87A" />
        </linearGradient>
        <linearGradient id="sealGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE06B" />
          <stop offset="100%" stopColor="#E5A200" />
        </linearGradient>
      </defs>

      {/* Outer radiating golden celebration ticks */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
        <motion.line
          key={deg}
          x1="60"
          y1="8"
          x2="60"
          y2="14"
          stroke="url(#sealGold)"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${deg} 60 60)`}
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: [0, 1, 0.4], pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.25 + idx * 0.04, ease: 'easeOut' }}
        />
      ))}

      {/* Subtle golden orbit ring */}
      <motion.circle
        cx="60"
        cy="60"
        r="46"
        fill="none"
        stroke="url(#sealGold)"
        strokeWidth="2.5"
        strokeDasharray="6 6"
        initial={{ rotate: 0, opacity: 0, scale: 0.85 }}
        animate={{ rotate: 360, opacity: 0.9, scale: 1 }}
        transition={{
          rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
          opacity: { duration: 0.45 },
          scale: { duration: 0.45 },
        }}
        style={{ transformOrigin: '60px 60px' }}
      />

      {/* Filled emerald medallion */}
      <motion.circle
        cx="60"
        cy="60"
        r="39"
        fill="url(#sealEmerald)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 18 }}
        style={{ transformOrigin: '60px 60px' }}
      />

      {/* Drawn crisp white inner highlight circle */}
      <motion.circle
        cx="60"
        cy="60"
        r="32"
        fill="none"
        stroke="rgba(255,255,255,0.32)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
      />

      {/* Animated drawing crisp white checkmark */}
      <motion.path
        d="M42 61 L54 73 L79 47"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  </div>
);

export const VerificationOverlay: React.FC<VerificationOverlayProps> = ({
  lang,
  isOpen,
  isRepeat,
  record,
  onRecordUpdated,
  onClose,
}) => {
  const countdown = useNewYearCountdown();
  const [stage, setStage] = useState<OverlayStage>('loading');
  const [stepIdx, setStepIdx] = useState(0);
  const [copiedRef, setCopiedRef] = useState(false);

  // Share gate tracking backed by localStorage so returning from Messenger/WhatsApp/IG always works
  const wasHiddenRef = useRef<boolean>(false);
  const [activeSharePlatform, setActiveSharePlatform] = useState<SharePlatform | null>(
    null
  );
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [shareFailedMsg, setShareFailedMsg] = useState('');
  const [isWaitingForShare, setIsWaitingForShare] = useState(false);

  const op = OPERATORS.find((item) => item.id === record?.operator) ?? OPERATORS[0];
  const referralUrl = record?.referralUrl ?? buildReferralUrl(record?.refCode);
  const sharePreview = buildShareMessage(referralUrl, lang);

  const completeShareVerification = useCallback(
    (platform: SharePlatform) => {
      if (!record) return;
      clearPendingShare();
      wasHiddenRef.current = false;
      setIsWaitingForShare(false);
      setSecondsElapsed(REQUIRED_SHARE_SECONDS);
      setShareFailedMsg('');
      const updated = markRecordShareVerified(record.phone, platform);
      if (updated && onRecordUpdated) {
        onRecordUpdated(updated);
      }
      setStage('success');
    },
    [record, onRecordUpdated]
  );

  const evaluatePendingShare = useCallback(
    (fromReturnEvent: boolean) => {
      if (!record) return;
      const pending = getPendingShare();
      if (!pending || pending.phone !== record.phone) return;

      const elapsedSec = (Date.now() - pending.startedAt) / 1000;

      if (elapsedSec >= REQUIRED_SHARE_SECONDS) {
        completeShareVerification(pending.platform);
        return;
      }

      // Ignore premature same-frame focus jitter while the OS opens the share app chooser
      if (fromReturnEvent && (wasHiddenRef.current || elapsedSec >= 1.5)) {
        clearPendingShare();
        wasHiddenRef.current = false;
        setIsWaitingForShare(false);
        setSecondsElapsed(0);
        const waited = Math.max(1, Math.floor(elapsedSec));
        setShareFailedMsg(
          lang === 'bn'
            ? `শেয়ার সম্পন্ন হয়নি! আপনি ${formatBengaliNumber(waited, lang)} সেকেন্ডে ফিরে এসেছেন। যেকোনো অ্যাপে পোস্টটি শেয়ার করে কমপক্ষে ১০ সেকেন্ড পর ফিরে আসুন এবং আবার চেষ্টা করুন।`
            : `Share not completed! You returned in ${waited} seconds. Please share on any platform and return after at least 10 seconds, then try again.`
        );
      } else {
        setSecondsElapsed(Math.max(0, Math.floor(elapsedSec)));
        setIsWaitingForShare(true);
        setActiveSharePlatform(pending.platform);
      }
    },
    [record, completeShareVerification, lang]
  );

  // Check pending share on return via visibilitychange, window focus, and pageshow
  useEffect(() => {
    if (!isOpen || stage !== 'share_required') return;

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        wasHiddenRef.current = true;
      } else if (document.visibilityState === 'visible') {
        evaluatePendingShare(true);
      }
    };

    const handleFocus = () => {
      evaluatePendingShare(true);
    };

    const handlePageShow = () => {
      evaluatePendingShare(true);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [isOpen, stage, evaluatePendingShare]);

  // Continuous 500ms tick checks localStorage so >= 10s ALWAYS completes smoothly
  useEffect(() => {
    if (!isOpen || stage !== 'share_required') return;
    const timer = window.setInterval(() => {
      evaluatePendingShare(false);
    }, 500);
    return () => window.clearInterval(timer);
  }, [isOpen, stage, evaluatePendingShare]);

  // Initialize overlay stage when opened (and resume pending share if user returned from app!)
  useEffect(() => {
    if (!isOpen || !record) {
      setStage('loading');
      setStepIdx(0);
      setCopiedRef(false);
      setShareFailedMsg('');
      setIsWaitingForShare(false);
      setSecondsElapsed(0);
      wasHiddenRef.current = false;
      return;
    }

    const pending = getPendingShare();
    if (pending && pending.phone === record.phone && !record.shareVerified) {
      const elapsedSec = (Date.now() - pending.startedAt) / 1000;
      if (elapsedSec >= REQUIRED_SHARE_SECONDS) {
        completeShareVerification(pending.platform);
        return;
      }
      setStage('share_required');
      setActiveSharePlatform(pending.platform);
      setIsWaitingForShare(true);
      setSecondsElapsed(Math.max(0, Math.floor(elapsedSec)));
      return;
    }

    setStage('loading');
    setStepIdx(0);
    setCopiedRef(false);
    setShareFailedMsg('');
    setIsWaitingForShare(false);
    setSecondsElapsed(0);
    wasHiddenRef.current = false;

    const stepDelay = isRepeat && record.shareVerified ? 420 : 560;
    const targetNextStage: OverlayStage = record.shareVerified
      ? 'success'
      : 'share_required';

    const t1 = window.setTimeout(() => setStepIdx(1), stepDelay);
    const t2 = window.setTimeout(() => setStepIdx(2), stepDelay * 2);
    const t3 = window.setTimeout(() => setStage(targetNextStage), stepDelay * 3 + 120);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isOpen, isRepeat, record?.phone, record?.checkedAt, completeShareVerification]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleSharePlatformClick = (platform: SharePlatform) => {
    if (!record) return;
    wasHiddenRef.current = false;
    savePendingShare({
      phone: record.phone,
      platform,
      startedAt: Date.now(),
    });
    setActiveSharePlatform(platform);
    setShareFailedMsg('');
    setSecondsElapsed(0);
    setIsWaitingForShare(true);
  };

  const loadingMessages = isRepeat
    ? lang === 'bn'
      ? [
          'পূর্ববর্তী যাচাই রেকর্ড অনুসন্ধান করা হচ্ছে...',
          'সংরক্ষিত রেফারেন্স নম্বর মিলিয়ে দেখা হচ্ছে...',
          'লাইভ স্ট্যাটাস ও সময়সূচি প্রস্তুত হচ্ছে...',
        ]
      : [
          'Retrieving previous verification record...',
          'Matching saved reference identifier...',
          'Loading live status & schedule...',
        ]
    : lang === 'bn'
    ? [
        'মোবাইল নম্বরের সঠিকতা যাচাই করা হচ্ছে...',
        'সংশ্লিষ্ট মোবাইল অপারেটর নেটওয়ার্ক সংযুক্ত হচ্ছে...',
        '৫০ GB প্যাকেজ তথ্য প্রস্তুত হচ্ছে...',
      ]
    : [
        'Validating Bangladesh mobile number format...',
        'Matching mobile network operator prefix...',
        'Preparing 50 GB package summary...',
      ];

  const handleCopyRef = async () => {
    if (!record) return;
    try {
      await navigator.clipboard.writeText(record.refCode);
    } catch {
      // Ignore copy errors
    }
    setCopiedRef(true);
    window.setTimeout(() => setCopiedRef(false), 2000);
  };

  const formattedCheckedAt = record
    ? new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(record.checkedAt))
    : '';

  const timeTiles = [
    { value: padTwo(countdown.days), label: lang === 'bn' ? 'দিন' : 'Days' },
    { value: padTwo(countdown.hours), label: lang === 'bn' ? 'ঘণ্টা' : 'Hours' },
    { value: padTwo(countdown.minutes), label: lang === 'bn' ? 'মিনিট' : 'Minutes' },
    { value: padTwo(countdown.seconds), label: lang === 'bn' ? 'সেকেন্ড' : 'Seconds' },
  ];

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && record && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[9999] bg-[#021A12]/92 dark:bg-[#010907]/95 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile eligibility verification status"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(16, 185, 129, 0.18), transparent 55%), radial-gradient(circle at 50% 85%, rgba(242, 183, 5, 0.1), transparent 50%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[94dvh] flex flex-col bg-white dark:bg-[#0C2019] rounded-2xl sm:rounded-3xl overflow-hidden border border-emerald-200/50 dark:border-emerald-400/25 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.75)]"
          >
            {/* Slim Top Official Header Strip */}
            <div className="bg-gradient-to-r from-[#004A36] via-[#006A4E] to-[#00513A] px-4 sm:px-6 py-2.5 flex items-center justify-between text-white shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 shadow-xs">
                  <FreeDataBrandMark className="w-full h-full" />
                </div>
                <div className="leading-tight truncate">
                  <p className="text-[10px] text-[#FDE06B] font-semibold truncate">
                    {lang === 'bn'
                      ? 'নতুন বছর ২০২৭ · উইন্টার ক্যাম্পেইন'
                      : 'New Year 2027 · Winter Campaign'}
                  </p>
                  <p className="text-xs sm:text-sm font-bold truncate">
                    {lang === 'bn'
                      ? 'ফ্রি ডেটা নেট · ৫০ GB ইন্টারনেট'
                      : 'Free Data Net · 50 GB Internet'}
                  </p>
                </div>
              </div>

              {stage === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close overlay"
                  className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Scrollable Body */}
            <div className="p-3.5 sm:p-6 overflow-y-auto flex-1">
              <AnimatePresence mode="wait">
                {stage === 'loading' ? (
                  <motion.div
                    key="loading-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="py-10 flex flex-col items-center text-center"
                  >
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center mb-5">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border-[3px] border-emerald-100 dark:border-emerald-900 border-t-[#006A4E] dark:border-t-[#34D399]"
                      />
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-2.5 rounded-full border-2 border-dashed border-[#F2B705]/60"
                      />
                      <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center p-1.5">
                        <OperatorLogo
                          operator={op.id}
                          className={
                            op.id === 'banglalink'
                              ? 'w-12 h-auto object-contain'
                              : op.id === 'teletalk'
                              ? 'w-13 h-auto object-contain'
                              : 'w-9 h-9 object-contain'
                          }
                        />
                      </div>
                    </div>

                    <p className="text-base sm:text-xl font-bold text-[#0D3326] dark:text-white min-h-[26px]">
                      {loadingMessages[stepIdx]}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-emerald-200/70 mt-1 tabular-nums font-semibold">
                      {lang === 'bn' ? op.nameBn : op.nameEn} · +880 {record.phone}
                    </p>

                    <div className="w-full max-w-xs h-2 bg-emerald-100 dark:bg-emerald-950 rounded-full overflow-hidden mt-5">
                      <motion.div
                        initial={{ width: '10%' }}
                        animate={{
                          width: stepIdx === 0 ? '35%' : stepIdx === 1 ? '72%' : '98%',
                        }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#006A4E] via-[#10B981] to-[#F2B705] rounded-full"
                      />
                    </div>
                  </motion.div>
                ) : stage === 'share_required' ? (
                  <motion.div
                    key="share-required-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3"
                  >
                    <div className="text-center">
                      <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-bold text-[#8A5A00] dark:text-[#FDE68A] bg-[#FEF6DC] dark:bg-[#3A2D0B] border border-[#F2B705]/45 rounded-full px-3 py-0.5 mb-1.5">
                        <Share2 className="w-3 h-3" />
                        <span>
                          {lang === 'bn'
                            ? 'শেষ ধাপ · শেয়ার করে নিশ্চিত করুন'
                            : 'Final Step · Share to Confirm'}
                        </span>
                      </span>

                      <h2 className="text-[18px] sm:text-[22px] font-bold text-[#0A2E22] dark:text-white leading-snug">
                        {lang === 'bn'
                          ? 'অভিনন্দন! আপনার নম্বরটি যাচাইয়ে উত্তীর্ণ'
                          : 'Congratulations! Number Verified'}
                      </h2>
                    </div>

                    {/* Compact Operator + Phone + 50 GB Summary */}
                    <div className="rounded-xl bg-[#F4F9F6] dark:bg-[#122B23] border border-emerald-900/10 dark:border-emerald-400/20 p-2.5 sm:p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="bg-white rounded-lg px-1.5 py-1 border border-black/5 shrink-0 flex items-center justify-center">
                            <OperatorLogo
                              operator={op.id}
                              className={
                                op.id === 'banglalink'
                                  ? 'h-4 w-auto max-w-[60px] object-contain'
                                  : op.id === 'teletalk'
                                  ? 'h-7 w-auto max-w-[64px] object-contain'
                                  : 'h-5 w-5 object-contain'
                              }
                            />
                          </div>
                          <div className="min-w-0 leading-tight">
                            <p className="text-xs sm:text-sm font-bold text-[#0E3326] dark:text-white truncate">
                              {lang === 'bn' ? op.nameBn : op.nameEn}
                            </p>
                            <p className="text-[10.5px] text-slate-500 dark:text-emerald-200/70 tabular-nums font-semibold truncate">
                              +880 {record.phone} · {record.refCode}
                            </p>
                          </div>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#006A4E] text-white text-[11px] font-bold shrink-0">
                          {lang === 'bn' ? '৫০ GB' : '50 GB'}
                        </span>
                      </div>

                      <div className="pt-1.5 border-t border-emerald-900/10 dark:border-emerald-400/15">
                        <p className="text-[10.5px] font-bold text-[#005A42] dark:text-[#6EE7B7] mb-1 flex items-center gap-1">
                          <Gift className="w-3 h-3" />
                          <span>
                            {lang === 'bn'
                              ? '৫০ GB দিয়ে যা যা করতে পারবেন:'
                              : 'What you can do with 50 GB:'}
                          </span>
                        </p>
                        <ul className="space-y-0.5">
                          {(lang === 'bn' ? op.usageBn : op.usageEn).map((u, i) => (
                            <li
                              key={i}
                              className="text-[11px] text-slate-700 dark:text-emerald-50/85 flex items-start gap-1.5 leading-snug"
                            >
                              <Check className="w-3 h-3 text-[#006A4E] dark:text-[#34D399] shrink-0 mt-0.5" />
                              <span>{u}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Warning Banner if returned before 10 seconds */}
                    <AnimatePresence>
                      {shareFailedMsg && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="rounded-xl bg-[#FEF2F2] dark:bg-[#3A1416] border border-[#EF4444]/45 px-3 py-2 flex items-start gap-2 text-left"
                        >
                          <AlertTriangle className="w-4 h-4 text-[#DC2626] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
                          <p className="text-[11.5px] font-semibold text-[#991B1B] dark:text-[#FECACA] leading-snug">
                            {shareFailedMsg}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Active 10-second verification bar */}
                    <AnimatePresence>
                      {isWaitingForShare && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="rounded-xl bg-[#EBF7F2] dark:bg-[#113126] border border-[#006A4E]/30 px-3 py-2 space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-[11.5px] font-bold text-[#005A42] dark:text-[#6EE7B7]">
                            <span className="inline-flex items-center gap-1.5">
                              <Timer className="w-3.5 h-3.5 animate-pulse" />
                              <span>
                                {activeSharePlatform
                                  ? `${PLATFORM_LABELS[activeSharePlatform]} `
                                  : ''}
                                {lang === 'bn'
                                  ? 'শেয়ার যাচাই হচ্ছে...'
                                  : 'Verifying share...'}
                              </span>
                            </span>
                            <span className="tabular-nums">
                              {formatBengaliNumber(
                                Math.max(0, REQUIRED_SHARE_SECONDS - secondsElapsed),
                                lang
                              )}{' '}
                              {lang === 'bn' ? 'সেকেন্ড বাকি' : 's left'}
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-emerald-200/70 dark:bg-emerald-950 rounded-full overflow-hidden">
                            <motion.div
                              animate={{
                                width: `${Math.min(
                                  100,
                                  (secondsElapsed / REQUIRED_SHARE_SECONDS) * 100
                                )}%`,
                              }}
                              transition={{ duration: 0.4 }}
                              className="h-full bg-[#006A4E] dark:bg-[#34D399]"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* 4 Official-Logo Share Buttons */}
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-[#0E3326] dark:text-emerald-100 text-center">
                        {lang === 'bn'
                          ? 'যেকোনো একটি অ্যাপে ক্লিক করে বন্ধুদের শেয়ার করুন:'
                          : 'Tap any app below to share with friends:'}
                      </p>
                      <SharePlatformButtons
                        lang={lang}
                        refUrl={referralUrl}
                        onPlatformClick={handleSharePlatformClick}
                      />
                    </div>

                    {/* Compact Scrollable Message Box */}
                    <div className="rounded-lg bg-[#F9FBFA] dark:bg-[#091813] border border-dashed border-[#006A4E]/35 dark:border-emerald-400/35 px-3 py-2 text-left">
                      <p className="text-[10px] font-bold text-[#006A4E] dark:text-[#6EE7B7] mb-0.5">
                        {lang === 'bn'
                          ? 'শেয়ার মেসেজ (ক্লিকেই কপি হয়):'
                          : 'Referral message (auto-copies on tap):'}
                      </p>
                      <pre className="max-h-20 overflow-y-auto whitespace-pre-wrap break-all font-inherit text-[10.5px] sm:text-[11px] text-[#1A352C] dark:text-emerald-50/90 leading-snug">
                        {sharePreview}
                      </pre>
                    </div>

                    <div className="flex items-center justify-center pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          clearPendingShare();
                          onClose();
                        }}
                        className="text-[11px] font-semibold text-slate-500 hover:text-[#006A4E] dark:text-emerald-200/60 dark:hover:text-[#6EE7B7] underline underline-offset-2 cursor-pointer"
                      >
                        {lang === 'bn'
                          ? 'নম্বর পরিবর্তন করতে ফিরে যান'
                          : 'Go back to change number'}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-view"
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Custom Animated Official Success Seal SVG */}
                    <AnimatedSuccessSeal />

                    <p className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#006A4E] dark:text-[#6EE7B7] bg-[#E8F6F0] dark:bg-[#13382B] border border-[#006A4E]/15 dark:border-emerald-400/25 rounded-full px-3.5 py-1 mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>
                        {isRepeat && record.shareVerified
                          ? lang === 'bn'
                            ? 'এই নম্বরটি পূর্বেই সফলভাবে নিশ্চিত হয়েছে'
                            : 'This number was already verified earlier'
                          : lang === 'bn'
                          ? 'সফলভাবে সম্পন্ন হয়েছে!'
                          : 'Successfully Completed!'}
                      </span>
                    </p>

                    <h2 className="text-xl sm:text-[26px] font-bold text-[#0A2E22] dark:text-white leading-tight">
                      {lang === 'bn'
                        ? '৫০ GB ফ্রি ইন্টারনেট — নিশ্চিত'
                        : '50 GB Free Internet — Confirmed'}
                    </h2>

                    <div className="mt-3 w-full rounded-xl bg-[#F4F9F6] dark:bg-[#122B23] border border-emerald-900/10 dark:border-emerald-400/20 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="bg-white rounded-lg px-2 py-1 border border-black/5 shadow-xs">
                          <OperatorLogo
                            operator={op.id}
                            className={
                              op.id === 'banglalink'
                                ? 'h-4 w-auto max-w-[72px] object-contain'
                                : op.id === 'teletalk'
                                ? 'h-7 w-auto max-w-[68px] object-contain'
                                : 'h-6 w-6 object-contain'
                            }
                          />
                        </div>
                        <div className="text-left leading-tight">
                          <p className="text-sm font-bold text-[#0E3326] dark:text-white">
                            {lang === 'bn' ? op.nameBn : op.nameEn}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-emerald-200/75 tabular-nums font-semibold">
                            +880 {record.phone}
                          </p>
                        </div>
                      </div>

                      <div className="text-right leading-tight">
                        <p className="text-[10.5px] text-slate-500 dark:text-emerald-200/60">
                          {lang === 'bn' ? 'নিশ্চিতকরণের সময়' : 'Confirmed on'}
                        </p>
                        <p className="text-xs font-semibold text-[#0E3326] dark:text-emerald-100 tabular-nums">
                          {formattedCheckedAt}
                        </p>
                      </div>
                    </div>

                    {/* Live Countdown Section to Jan 1, 2027 Midnight BST */}
                    <div className="mt-3.5 w-full rounded-2xl bg-gradient-to-br from-[#004431] via-[#006247] to-[#003D2C] p-3.5 sm:p-4 text-white shadow-inner border border-[#F4C430]/35">
                      <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-[#F9DF7A] mb-2.5">
                        <CalendarClock className="w-4 h-4 shrink-0" />
                        <span>
                          {lang === 'bn'
                            ? '১ জানুয়ারি ২০২৭, রাত ১২:০০টা পর্যন্ত বাকি'
                            : 'Countdown to January 1, 2027 · 12:00 AM BST'}
                        </span>
                      </div>

                      {countdown.isComplete ? (
                        <p className="text-xl font-bold text-white py-3">
                          {lang === 'bn'
                            ? 'নির্ধারিত সময় শুরু হয়েছে!'
                            : 'Release window is now active!'}
                        </p>
                      ) : (
                        <div className="grid grid-cols-4 gap-2 sm:gap-3">
                          {timeTiles.map((tile) => (
                            <div
                              key={tile.label}
                              className="rounded-xl bg-[#00291D]/75 border border-white/15 py-2.5 px-1"
                            >
                              <motion.p
                                key={tile.value}
                                initial={{ y: -4, opacity: 0.7 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.18 }}
                                className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums leading-none"
                              >
                                {formatBengaliNumber(tile.value, lang)}
                              </motion.p>
                              <p className="text-[11px] font-semibold text-emerald-100/90 mt-1">
                                {tile.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="mt-2.5 text-[10.5px] sm:text-[11px] text-emerald-100/85 inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#F8DC78]" />
                        <span>
                          {lang === 'bn'
                            ? 'একই নম্বর পুনরায় দিলে এই একই রেফারেন্স ও লাইভ সময়সূচি দেখাবে'
                            : 'Re-entering this number restores the same reference & live timer'}
                        </span>
                      </p>
                    </div>

                    <div className="mt-3 w-full flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F4F8F6] dark:bg-[#112720] border border-emerald-900/10 dark:border-emerald-400/20 px-3.5 py-2">
                      <div className="text-left">
                        <p className="text-[10px] text-slate-500 dark:text-emerald-200/60">
                          {lang === 'bn' ? 'রেফারেন্স নম্বর' : 'Reference ID'}
                        </p>
                        <p className="text-sm font-bold text-[#0E3326] dark:text-[#6EE7B7] font-sans tabular-nums tracking-wide">
                          {record.refCode}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyRef}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#193B30] hover:bg-emerald-50 dark:hover:bg-[#1F4A3C] border border-emerald-900/15 dark:border-emerald-400/25 text-xs font-semibold text-[#005A42] dark:text-emerald-100 transition-colors cursor-pointer"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#006A4E] dark:text-[#6EE7B7]" />
                            <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{lang === 'bn' ? 'কপি করুন' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onClose}
                      className="mt-4 w-full py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#005B42] to-[#007455] hover:from-[#004A36] hover:to-[#006247] text-white text-sm sm:text-base font-bold shadow-md transition-colors cursor-pointer"
                    >
                      {lang === 'bn' ? 'সম্পন্ন · ফিরে যান' : 'Done · Back to Portal'}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
