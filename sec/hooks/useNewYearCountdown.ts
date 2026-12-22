import { useEffect, useState } from 'react';
import { OperatorId, SharePlatform } from '../data/portalData';

// Target: January 1, 2027 at 12:00 AM Bangladesh Standard Time (UTC+06:00)
export const TARGET_RELEASE_ISO = '2027-01-01T00:00:00+06:00';
const TARGET_TIMESTAMP = new Date(TARGET_RELEASE_ISO).getTime();

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeRemaining(): CountdownParts {
  const diff = Math.max(0, TARGET_TIMESTAMP - Date.now());
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isComplete: false };
}

export function useNewYearCountdown(): CountdownParts {
  const [remaining, setRemaining] = useState<CountdownParts>(() => computeRemaining());

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(computeRemaining());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return remaining;
}

/**
 * Local record schema structured to map 1:1 to a future Supabase table
 * (`verified_entries`: phone, operator, ref_code, checked_at, share_verified, shared_platform, shared_at, referral_url).
 */
export interface VerifiedRecord {
  phone: string; // 11-digit BD number e.g. 017XXXXXXXX
  operator: OperatorId;
  refCode: string;
  checkedAt: number;
  shareVerified?: boolean;
  sharedPlatform?: SharePlatform;
  sharedAt?: number;
  referralUrl?: string;
}

const VERIFIED_STORAGE_KEY = 'bd_ict_verified_records_v1';

export function getAllVerifiedRecords(): Record<string, VerifiedRecord> {
  try {
    const raw = window.localStorage.getItem(VERIFIED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function getVerifiedRecord(phone: string): VerifiedRecord | null {
  const all = getAllVerifiedRecords();
  return all[phone] ?? null;
}

export function saveVerifiedRecord(record: VerifiedRecord): void {
  try {
    const all = getAllVerifiedRecords();
    all[record.phone] = record;
    window.localStorage.setItem(VERIFIED_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
}

export function markRecordShareVerified(
  phone: string,
  platform: SharePlatform
): VerifiedRecord | null {
  const existing = getVerifiedRecord(phone);
  if (!existing) return null;
  const updated: VerifiedRecord = {
    ...existing,
    shareVerified: true,
    sharedPlatform: platform,
    sharedAt: Date.now(),
  };
  saveVerifiedRecord(updated);
  return updated;
}

export interface PendingShareState {
  phone: string;
  platform: SharePlatform;
  startedAt: number;
}

const PENDING_SHARE_KEY = 'bd_ict_pending_share_v1';

export function savePendingShare(state: PendingShareState): void {
  try {
    window.localStorage.setItem(PENDING_SHARE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function getPendingShare(): PendingShareState | null {
  try {
    const raw = window.localStorage.getItem(PENDING_SHARE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.phone === 'string' &&
      typeof parsed.platform === 'string' &&
      typeof parsed.startedAt === 'number'
    ) {
      return parsed as PendingShareState;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearPendingShare(): void {
  try {
    window.localStorage.removeItem(PENDING_SHARE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}
