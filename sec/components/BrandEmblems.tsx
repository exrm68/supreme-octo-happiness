import React from 'react';
import { OperatorId } from '../data/portalData';

const FREE_DATA_LOGO_IMG =
  '/assets/images/mobile_data_4g_icon_1797972269914.webp';

/**
 * Generated glossy emerald & gold 4G mobile data gift emblem.
 * Uses overflow clipping + slight zoom so the white background trims cleanly off.
 */
export const FreeDataBrandMark: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11',
}) => (
  <span
    className={`${className} relative inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 select-none bg-[#004431]`}
  >
    <img
      src={FREE_DATA_LOGO_IMG}
      alt="4G Mobile Data Gift Logo"
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover scale-[1.28] pointer-events-none"
      draggable={false}
    />
  </span>
);

/**
 * Secondary badge alias using the same generated 4G mobile data gift artwork.
 */
export const DataGiftSealMark: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <span
    className={`${className} relative inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 select-none bg-[#004431] ring-1 ring-[#F4C430]/35`}
  >
    <img
      src={FREE_DATA_LOGO_IMG}
      alt="4G Mobile Data Gift Icon"
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover scale-[1.28] pointer-events-none"
      draggable={false}
    />
  </span>
);

/**
 * Official current telecom operator logos downloaded from Wikimedia Commons
 * and bundled locally in /public/assets/logos/.
 */
const OPERATOR_LOGO_SRC: Record<OperatorId, string> = {
  gp: '/assets/logos/grameenphone.svg',
  robi: '/assets/logos/robi.svg',
  airtel: '/assets/logos/airtel.svg',
  banglalink: '/assets/logos/banglalink.svg',
  teletalk: '/assets/logos/teletalk.svg',
};

const OPERATOR_LOGO_ALT: Record<OperatorId, string> = {
  gp: 'Grameenphone official logo',
  robi: 'Robi Axiata official logo',
  airtel: 'Airtel Bangladesh official logo',
  banglalink: 'Banglalink official logo',
  teletalk: 'Teletalk Bangladesh official logo',
};

export const OperatorLogo: React.FC<{
  operator: OperatorId;
  className?: string;
  compact?: boolean;
}> = ({ operator, className, compact = false }) => {
  const defaultClass = compact
    ? operator === 'banglalink'
      ? 'h-4 w-auto max-w-[86px] object-contain shrink-0'
      : 'h-5 w-5 object-contain shrink-0'
    : operator === 'banglalink'
    ? 'h-8 sm:h-9 w-auto max-w-[152px] object-contain'
    : 'h-12 sm:h-[54px] w-auto max-w-[116px] object-contain';

  return (
    <img
      src={OPERATOR_LOGO_SRC[operator]}
      alt={OPERATOR_LOGO_ALT[operator]}
      className={className ?? defaultClass}
      draggable={false}
    />
  );
};

export const BangladeshFlagIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-3.5',
}) => (
  <svg
    viewBox="0 0 20 12"
    className={`${className} rounded-[2px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)] shrink-0`}
    aria-hidden="true"
  >
    <rect width="20" height="12" fill="#006A4E" />
    <circle cx="9" cy="6" r="3.6" fill="#F42A41" />
  </svg>
);
