import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Share2 } from 'lucide-react';
import {
  buildReferralUrl,
  buildShareMessage,
  Language,
  SharePlatform,
} from '../data/portalData';

interface SharePlatformButtonsProps {
  lang: Language;
  refUrl: string;
  onPlatformClick?: (platform: SharePlatform) => void;
  compact?: boolean;
}

const SOCIAL_LOGOS: Record<SharePlatform, string> = {
  whatsapp: '/assets/logos/whatsapp.svg',
  messenger: '/assets/logos/messenger.svg',
  telegram: '/assets/logos/telegram.svg',
};

/**
 * Synchronous + Clipboard API copy helper so mobile WebViews and iframes
 * reliably copy the referral message inside the user tap gesture before launching apps.
 */
function copyTextReliably(text: string): void {
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.top = '-9999px';
    el.style.left = '-9999px';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    el.setSelectionRange(0, el.value.length);
    document.execCommand('copy');
    document.body.removeChild(el);
  } catch {
    // Fallback below
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {
      // Ignore permission rejection
    });
  }
}

/** Crisp custom Share SVG icon with balanced emerald/gold stroke styling */
export const ShareVectorIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8.59 13.51L15.42 17.49M15.41 6.51L8.59 10.49"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <circle cx="18" cy="5" r="3" fill="currentColor" />
    <circle cx="6" cy="12" r="3" fill="currentColor" />
    <circle cx="18" cy="19" r="3" fill="currentColor" />
  </svg>
);

export const SharePlatformButtons: React.FC<SharePlatformButtonsProps> = ({
  lang,
  refUrl,
  onPlatformClick,
  compact = false,
}) => {
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null);
  const [shareTip, setShareTip] = useState<string>('');
  const fullMessage = buildShareMessage(refUrl, lang);

  const isMobile =
    typeof navigator !== 'undefined' &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isAndroid =
    typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const encodedUrl = encodeURIComponent(refUrl);
  const encodedMessage = encodeURIComponent(fullMessage);

  // Ordered strictly left-to-right: WhatsApp -> Messenger -> Telegram
  const platforms: Array<{
    id: SharePlatform;
    label: string;
    href: string;
    borderClass: string;
    textClass: string;
    bgClass: string;
  }> = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: `https://api.whatsapp.com/send?text=${encodedMessage}`,
      borderClass: 'border-[#25D366]/50 dark:border-[#25D366]/45',
      textClass: 'text-[#0E7A38] dark:text-[#7CEB9E]',
      bgClass:
        'bg-[#F2FDF6] hover:bg-[#E2FAEC] dark:bg-[#0E2B1B] dark:hover:bg-[#143D26]',
    },
    {
      id: 'messenger',
      label: 'Messenger',
      href: isMobile
        ? `fb-messenger://share/?link=${encodedUrl}`
        : 'https://www.messenger.com/new',
      borderClass: 'border-[#0084FF]/45 dark:border-[#60A5FA]/45',
      textClass: 'text-[#005FCC] dark:text-[#93C5FD]',
      bgClass:
        'bg-[#F0F7FF] hover:bg-[#E0EFFF] dark:bg-[#0D213A] dark:hover:bg-[#143154]',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedMessage}`,
      borderClass: 'border-[#229ED9]/50 dark:border-[#38BDF8]/45',
      textClass: 'text-[#126D9C] dark:text-[#7DD3FC]',
      bgClass:
        'bg-[#EEF8FD] hover:bg-[#DCF1FA] dark:bg-[#0B2635] dark:hover:bg-[#10364B]',
    },
  ];

  const showNotice = (tag: string, tip: string) => {
    setCopiedPlatform(tag);
    setShareTip(tip);
    window.setTimeout(() => setCopiedPlatform(null), 2600);
    window.setTimeout(() => setShareTip(''), 4200);
  };

  const handlePlatformTap = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platformId: SharePlatform
  ) => {
    copyTextReliably(fullMessage);
    if (onPlatformClick) {
      onPlatformClick(platformId);
    }

    if (platformId === 'messenger') {
      if (isMobile) {
        e.preventDefault();
        // Open native Messenger "Send to" picker directly; fallback cleanly if app isn't installed
        const messengerScheme = `fb-messenger://share/?link=${encodedUrl}`;
        const intentFallback = `intent://share/?link=${encodedUrl}#Intent;scheme=fb-messenger;package=com.facebook.orca;S.browser_fallback_url=${encodeURIComponent(
          'https://www.messenger.com/new'
        )};end;`;

        let pageHidden = false;
        const onVisChange = () => {
          if (document.visibilityState === 'hidden') {
            pageHidden = true;
          }
        };
        document.addEventListener('visibilitychange', onVisChange, { once: true });

        try {
          window.location.href = isAndroid ? intentFallback : messengerScheme;
        } catch {
          window.location.href = messengerScheme;
        }

        // If browser blocked custom scheme / app isn't installed, open web Messenger after 1.3s
        window.setTimeout(() => {
          document.removeEventListener('visibilitychange', onVisChange);
          if (!pageHidden && document.visibilityState === 'visible') {
            window.open('https://www.messenger.com/new', '_blank', 'noopener,noreferrer');
          }
        }, 1300);

        showNotice(
          platformId,
          lang === 'bn'
            ? 'মেসেজ কপি হয়েছে — Messenger ওপেন না হলে চ্যাটে পেস্ট করে পাঠান।'
            : 'Message copied — paste into any Messenger chat to send.'
        );
        return;
      }

      showNotice(
        platformId,
        lang === 'bn'
          ? 'মেসেজ ও লিংক কপি হয়েছে — Messenger চ্যাটে পেস্ট (Ctrl+V) করে পাঠান!'
          : 'Message & link copied — paste (Ctrl+V) into your Messenger chat!'
      );
      return;
    }

    showNotice(
      platformId,
      lang === 'bn'
        ? 'লিংকসহ মেসেজ কপি ও চ্যাট খোলা হচ্ছে...'
        : 'Message copied & opening chat...'
    );
  };

  const handleCopyOnly = () => {
    copyTextReliably(fullMessage);
    showNotice(
      'copy-btn',
      lang === 'bn'
        ? 'সম্পূর্ণ মেসেজ ও রেফারেন্স লিংক কপি হয়েছে!'
        : 'Full message & reference link copied!'
    );
  };

  const handleNativeShare = async () => {
    copyTextReliably(fullMessage);
    if (onPlatformClick) {
      onPlatformClick('messenger');
    }
    if (canNativeShare) {
      try {
        await navigator.share({
          title:
            lang === 'bn'
              ? 'নতুন বছর ২০২৭ — ৫০ GB ফ্রি ইন্টারনেট'
              : 'New Year 2027 — 50 GB Free Internet',
          text: fullMessage,
          url: refUrl,
        });
      } catch {
        // User cancelled sheet
      }
    }
  };

  return (
    <div className="space-y-2 w-full">
      {/* Serial left-to-right 3-platform row on mobile & desktop */}
      <div className="grid grid-cols-3 gap-2">
        {platforms.map((platform) => {
          const isCopied = copiedPlatform === platform.id;
          const openInNewTab =
            platform.id === 'messenger' ? !isMobile : true;
          return (
            <motion.a
              key={platform.id}
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href={platform.href}
              target={openInNewTab ? '_blank' : undefined}
              rel={openInNewTab ? 'noopener noreferrer' : undefined}
              onClick={(e) => handlePlatformTap(e, platform.id)}
              className={`border ${platform.borderClass} ${platform.bgClass} ${platform.textClass} rounded-xl px-2 sm:px-3 ${
                compact ? 'py-2' : 'py-2.5'
              } text-[11.5px] sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 sm:gap-2 shadow-xs transition-all cursor-pointer whitespace-nowrap`}
            >
              {isCopied ? (
                <span className="w-5 h-5 rounded-full bg-[#006A4E] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              ) : (
                <img
                  src={SOCIAL_LOGOS[platform.id]}
                  alt={`${platform.label} logo`}
                  className="w-5 h-5 object-contain shrink-0 select-none"
                  draggable={false}
                />
              )}
              <span className="truncate">
                {isCopied
                  ? lang === 'bn'
                    ? 'কপিড'
                    : 'Copied'
                  : platform.label}
              </span>
            </motion.a>
          );
        })}
      </div>

      <AnimatePresence>
        {shareTip && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[11px] font-semibold text-[#006A4E] dark:text-[#6EE7B7] text-center leading-snug"
          >
            {shareTip}
          </motion.p>
        )}
      </AnimatePresence>

      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <button
            type="button"
            onClick={handleCopyOnly}
            className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#F1F7F4] dark:bg-[#132E25] hover:bg-[#E2EFE8] dark:hover:bg-[#1A3F32] border border-emerald-900/15 dark:border-emerald-400/25 text-xs font-bold text-[#005A42] dark:text-[#86EFAC] cursor-pointer transition-colors"
          >
            {copiedPlatform === 'copy-btn' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? 'লিংকসহ মেসেজ কপি হয়েছে!'
                    : 'Message + Link Copied!'}
                </span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? 'লিংকসহ মেসেজ কপি করুন'
                    : 'Copy Message + Link'}
                </span>
              </>
            )}
          </button>

          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#006A4E] hover:bg-[#00533D] text-white text-xs font-bold cursor-pointer transition-colors shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'শেয়ার মেনু' : 'Share Menu'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

interface ShareBarProps {
  lang: Language;
  latestRefCode?: string;
}

export const ShareBar: React.FC<ShareBarProps> = ({ lang, latestRefCode }) => {
  const refUrl = buildReferralUrl(latestRefCode);

  return (
    <section
      aria-label={lang === 'bn' ? 'বন্ধুদের সাথে শেয়ার করুন' : 'Share with friends'}
      className="max-w-[1160px] mx-auto px-3 sm:px-6 pb-2.5 sm:pb-4"
    >
      <div className="portal-card rounded-xl bg-white dark:bg-[#0F221C] px-3.5 sm:px-5 py-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-full bg-[#E8F6F0] dark:bg-[#163A2E] text-[#006A4E] dark:text-[#6EE7B7] flex items-center justify-center shrink-0">
              <ShareVectorIcon className="w-3.5 h-3.5" />
            </span>
            <span className="text-[13px] sm:text-sm font-bold text-[#143328] dark:text-emerald-100 truncate">
              {lang === 'bn'
                ? 'বন্ধুদের সাথে শেয়ার করুন:'
                : 'Share with friends:'}
            </span>
          </div>

          <AnimatePresence>
            {latestRefCode && (
              <motion.span
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-[11px] font-semibold text-[#006A4E] dark:text-[#6EE7B7] font-sans shrink-0"
              >
                Ref: {latestRefCode}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <SharePlatformButtons lang={lang} refUrl={refUrl} compact />
      </div>
    </section>
  );
};
