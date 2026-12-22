import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Image as ImageIcon,
  MessageSquare,
  Send,
  Smile,
  ThumbsUp,
  X,
} from 'lucide-react';
import { buildSeedCommentPools } from '../data/commentsData';
import {
  CommentReply,
  formatBengaliNumber,
  ForumComment,
  Language,
  SITE_COPY,
} from '../data/portalData';
import { RevealSection } from './MotionPrimitives';

type SortMode = 'newest' | 'popular' | 'likes';

const USER_COMMENTS_KEY = 'bd_ict_user_comments_v2';
const USER_REPLIES_KEY = 'bd_ict_comment_replies_v2';
const USER_LIKES_KEY = 'bd_ict_comment_likes_v2';

const QUICK_EMOJIS = ['🇧🇩', '👍', '❤️', '🙏', '🎉', '👏', '✅', '😊', '🔥'];
const MAX_VISIBLE_COMMENTS = 5;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatRelativeTime(createdAt: number, nowMs: number, lang: Language): string {
  const diffSec = Math.max(0, Math.floor((nowMs - createdAt) / 1000));

  if (diffSec < 12) {
    return lang === 'bn' ? 'এইমাত্র' : 'Just now';
  }
  if (diffSec < 60) {
    return lang === 'bn'
      ? `${formatBengaliNumber(diffSec, lang)} সেকেন্ড আগে`
      : `${diffSec}s ago`;
  }
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return lang === 'bn'
      ? `${formatBengaliNumber(diffMin, lang)} মিনিট আগে`
      : `${diffMin} min ago`;
  }
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) {
    return lang === 'bn'
      ? `${formatBengaliNumber(diffHours, lang)} ঘণ্টা আগে`
      : `${diffHours}h ago`;
  }
  const diffDays = Math.floor(diffHours / 24);
  return lang === 'bn'
    ? `${formatBengaliNumber(diffDays, lang)} দিন আগে`
    : `${diffDays}d ago`;
}

const AvatarBadge: React.FC<{
  avatar?: string;
  name: string;
  initials: string;
  initialsBg: string;
  sizeClass?: string;
}> = ({ avatar, name, initials, initialsBg, sizeClass = 'w-10 h-10' }) => {
  const [failed, setFailed] = useState(false);

  if (avatar && !failed) {
    return (
      <img
        src={avatar}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${sizeClass} rounded-full object-cover object-top border border-emerald-900/10 dark:border-emerald-400/20 shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-inner select-none`}
      style={{ backgroundColor: initialsBg }}
      aria-label={name}
    >
      {initials}
    </div>
  );
};

export const CitizenForum: React.FC<{ lang: Language }> = ({ lang }) => {
  const copy = SITE_COPY[lang];

  // Build deterministic seed pool once per session mount
  const seedPools = useMemo(() => buildSeedCommentPools(Date.now()), []);
  const queueIndexRef = useRef<number>(0);

  const [userComments, setUserComments] = useState<ForumComment[]>(() =>
    readJson<ForumComment[]>(USER_COMMENTS_KEY, [])
  );
  const [userRepliesMap, setUserRepliesMap] = useState<
    Record<string, CommentReply[]>
  >(() => readJson<Record<string, CommentReply[]>>(USER_REPLIES_KEY, {}));
  const [likedIds, setLikedIds] = useState<string[]>(() =>
    readJson<string[]>(USER_LIKES_KEY, [])
  );

  const [liveSeedComments, setLiveSeedComments] = useState<ForumComment[]>(
    () => seedPools.initialComments
  );
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  // Start displayed comment counter randomly at 500+ and tick upward with new live arrivals
  const [baseRandomCount] = useState<number>(
    () => 518 + Math.floor(Math.random() * 76)
  );
  const [arrivedCount, setArrivedCount] = useState<number>(0);

  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [draftText, setDraftText] = useState('');
  const [guestName, setGuestName] = useState('');
  const [showNameField, setShowNameField] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [attachedPreview, setAttachedPreview] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [postToast, setPostToast] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Persist user-created comments, replies, and likes in localStorage
  useEffect(() => {
    writeJson(USER_COMMENTS_KEY, userComments);
  }, [userComments]);

  useEffect(() => {
    writeJson(USER_REPLIES_KEY, userRepliesMap);
  }, [userRepliesMap]);

  useEffect(() => {
    writeJson(USER_LIKES_KEY, likedIds);
  }, [likedIds]);

  // Refresh displayed relative timestamps smoothly every 15 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowTick(Date.now());
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

  // Randomly drip-feed realistic comments from queue every 5–12 seconds
  useEffect(() => {
    let timeoutId: number;

    const scheduleNext = () => {
      const delayMs = 5000 + Math.floor(Math.random() * 7500);
      timeoutId = window.setTimeout(() => {
        const nextIdx = queueIndexRef.current;
        if (nextIdx >= seedPools.queuedComments.length) {
          return;
        }
        queueIndexRef.current = nextIdx + 1;
        const incoming = seedPools.queuedComments[nextIdx];
        const freshNow = Date.now();
        setLiveSeedComments((prev) => [
          { ...incoming, createdAt: freshNow },
          ...prev,
        ]);
        setArrivedCount((c) => c + 1);
        setNowTick(freshNow);
        scheduleNext();
      }, delayMs);
    };

    scheduleNext();
    return () => window.clearTimeout(timeoutId);
  }, [seedPools.queuedComments]);

  const likedSet = useMemo(() => new Set(likedIds), [likedIds]);

  const mergedComments = useMemo<ForumComment[]>(() => {
    const combined = [...userComments, ...liveSeedComments];
    return combined.map((item) => {
      const isLiked = likedSet.has(item.id);
      const extraReplies = userRepliesMap[item.id] ?? [];
      return {
        ...item,
        liked: isLiked,
        likes: item.likes + (isLiked && !item.isUserComment ? 1 : 0),
        replies: [...item.replies, ...extraReplies],
      };
    });
  }, [userComments, liveSeedComments, likedSet, userRepliesMap]);

  const sortedComments = useMemo(() => {
    const list = [...mergedComments];
    if (sortMode === 'likes') {
      return list.sort((a, b) => b.likes - a.likes);
    }
    if (sortMode === 'popular') {
      return list.sort(
        (a, b) =>
          b.likes + b.replies.length * 10 - (a.likes + a.replies.length * 10)
      );
    }
    // Newest first; keep user-posted comments pinned at top so live arrivals never hide them
    return list.sort((a, b) => {
      if (Boolean(a.isUserComment) !== Boolean(b.isUserComment)) {
        return a.isUserComment ? -1 : 1;
      }
      return b.createdAt - a.createdAt;
    });
  }, [mergedComments, sortMode]);

  const displayedComments = sortedComments.slice(0, MAX_VISIBLE_COMMENTS);
  const totalDisplayCount = baseRandomCount + arrivedCount + userComments.length;

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draftText.trim();
    if (!text) return;

    const author =
      guestName.trim() || (lang === 'bn' ? 'নাগরিক সদস্য' : 'Citizen Guest');
    const initials =
      author
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('') || 'ন';

    const now = Date.now();
    const newComment: ForumComment = {
      id: `user-${now}`,
      author,
      verified: false,
      initials,
      initialsBg: '#006A4E',
      text,
      timeAgoBn: 'এইমাত্র',
      timeAgoEn: 'Just now',
      likes: 1,
      liked: true,
      createdAt: now,
      imagePreview: attachedPreview ?? undefined,
      isUserComment: true,
      replies: [],
    };

    setUserComments((prev) => [newComment, ...prev]);
    setLikedIds((prev) => (prev.includes(newComment.id) ? prev : [...prev, newComment.id]));
    setDraftText('');
    setAttachedPreview(null);
    setShowEmojiPicker(false);
    setSortMode('newest');
    setNowTick(now);
    setPostToast(
      lang === 'bn'
        ? 'আপনার মন্তব্য সফলভাবে প্রকাশিত হয়েছে এবং সংরক্ষিত রয়েছে!'
        : 'Your comment has been published and saved!'
    );
    window.setTimeout(() => setPostToast(''), 4000);
  };

  const handlePostReply = (commentId: string) => {
    const text = replyDraft.trim();
    if (!text) return;
    const reply: CommentReply = {
      id: `ur-${Date.now()}`,
      author: guestName.trim() || (lang === 'bn' ? 'আপনি' : 'You'),
      text,
      timeAgo: lang === 'bn' ? 'এইমাত্র' : 'Just now',
    };
    setUserRepliesMap((prev) => ({
      ...prev,
      [commentId]: [...(prev[commentId] ?? []), reply],
    }));
    setReplyDraft('');
    setReplyingTo(null);
  };

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setAttachedPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="forum"
      className="max-w-[1160px] mx-auto px-3 sm:px-6 pt-0.5 sm:pt-1 pb-5 sm:pb-6"
    >
      <RevealSection>
        <div className="portal-card rounded-2xl overflow-hidden bg-white dark:bg-[#0F221C]">
          {/* Header Row */}
          <div className="px-3.5 sm:px-7 py-3 sm:py-4 border-b border-slate-100 dark:border-emerald-900/45 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#EAF5F0] dark:bg-[#15392D] text-[#006A4E] dark:text-[#6EE7B7] flex items-center justify-center shrink-0">
                <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current/15" />
              </span>
              <div className="min-w-0">
                <h2 className="text-[15px] sm:text-[20px] font-bold text-[#0E3326] dark:text-white tracking-tight truncate leading-tight">
                  <span className="sm:hidden">
                    {lang === 'bn' ? 'লাইভ মতামত ও প্রতিক্রিয়া' : 'Live Feedback'}
                  </span>
                  <span className="hidden sm:inline">{copy.forumTitle}</span>
                </h2>
                <p className="flex items-center gap-1.5 text-[10.5px] sm:text-xs font-semibold text-[#006A4E] dark:text-[#6EE7B7] mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0" />
                  <span className="tabular-nums">
                    {formatBengaliNumber(totalDisplayCount, lang)}{' '}
                    {lang === 'bn' ? 'টি মন্তব্য' : 'comments'}
                  </span>
                </p>
              </div>
            </div>

            <div className="relative shrink-0">
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort comments"
                className="appearance-none bg-[#F4F8F6] dark:bg-[#142D25] hover:bg-[#EAF3EE] dark:hover:bg-[#193A2F] border border-emerald-900/15 dark:border-emerald-400/20 rounded-lg pl-2.5 sm:pl-3.5 pr-6 sm:pr-8 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold text-[#13362A] dark:text-emerald-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006A4E]/30 transition-colors"
              >
                <option value="newest">{copy.sortNewest}</option>
                <option value="popular">{copy.sortPopular}</option>
                <option value="likes">{copy.sortLikes}</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#006A4E] dark:text-[#6EE7B7] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Comment Confirmation Toast */}
          <AnimatePresence>
            {postToast && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden bg-[#E7F6EF] dark:bg-[#123527] border-b border-[#006A4E]/20"
              >
                <div className="px-4 sm:px-7 py-2 flex items-center gap-2 text-xs sm:text-[13px] font-bold text-[#005A42] dark:text-[#6EE7B7]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{postToast}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Comment Feed */}
          <div className="px-3.5 sm:px-7 divide-y divide-slate-100 dark:divide-emerald-900/35">
            <AnimatePresence initial={false}>
              {displayedComments.map((comment) => (
                <motion.div
                  key={comment.id}
                  layout="position"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`py-3 sm:py-3.5 ${
                    comment.isUserComment
                      ? 'bg-[#F3FAF6]/80 dark:bg-[#122D24]/70 -mx-3.5 sm:-mx-7 px-3.5 sm:px-7'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5 sm:gap-3.5">
                    <AvatarBadge
                      avatar={comment.avatar}
                      name={comment.author}
                      initials={comment.initials}
                      initialsBg={comment.initialsBg}
                      sizeClass="w-9 h-9 sm:w-10 sm:h-10"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[13.5px] sm:text-[15px] font-bold text-[#102E24] dark:text-white">
                          {comment.author}
                        </span>
                        {comment.verified && (
                          <BadgeCheck
                            className="w-3.5 h-3.5 text-[#1D74C8] dark:text-[#60A5FA] fill-current/15 shrink-0"
                            aria-label="Verified"
                          />
                        )}
                        {comment.isUserComment && (
                          <span className="px-1.5 py-0.5 rounded bg-[#006A4E] text-white text-[9.5px] font-bold leading-none">
                            {lang === 'bn' ? 'আপনার মন্তব্য' : 'You'}
                          </span>
                        )}
                      </div>

                      <p className="text-[13.5px] sm:text-[15px] text-[#243D34] dark:text-emerald-50/90 leading-relaxed mt-0.5 break-words">
                        {comment.text}
                      </p>

                      {comment.imagePreview && (
                        <img
                          src={comment.imagePreview}
                          alt="Attached comment preview"
                          className="mt-2.5 max-h-48 rounded-lg border border-slate-200 dark:border-emerald-800 object-cover"
                        />
                      )}

                      <div className="mt-1.5 flex items-center gap-2.5 sm:gap-3 text-[11.5px] sm:text-xs text-slate-500 dark:text-emerald-200/65 font-medium">
                        <button
                          type="button"
                          onClick={() => handleToggleLike(comment.id)}
                          className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${
                            comment.liked
                              ? 'text-[#006A4E] dark:text-[#6EE7B7] font-bold'
                              : 'hover:text-[#006A4E] dark:hover:text-[#6EE7B7]'
                          }`}
                        >
                          <ThumbsUp
                            className={`w-3.5 h-3.5 ${
                              comment.liked ? 'fill-current' : ''
                            }`}
                          />
                          <span>{copy.like}</span>
                          <span className="tabular-nums">
                            ({formatBengaliNumber(comment.likes, lang)})
                          </span>
                        </button>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() =>
                            setReplyingTo((cur) =>
                              cur === comment.id ? null : comment.id
                            )
                          }
                          className="hover:text-[#006A4E] dark:hover:text-[#6EE7B7] transition-colors cursor-pointer"
                        >
                          {copy.reply}
                        </button>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {formatRelativeTime(comment.createdAt, nowTick, lang)}
                        </span>
                      </div>

                      {comment.replies.length > 0 && (
                        <div className="mt-2.5 pl-3.5 border-l-2 border-emerald-200 dark:border-emerald-700/60 space-y-2">
                          {comment.replies.map((reply) => (
                            <div
                              key={reply.id}
                              className="bg-[#F6FAF8] dark:bg-[#142D25] rounded-lg px-3 py-2 text-xs sm:text-sm"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[#0E3326] dark:text-white">
                                  {reply.author}
                                </span>
                                <span className="text-[11px] text-slate-400 dark:text-emerald-200/55">
                                  {reply.timeAgo}
                                </span>
                              </div>
                              <p className="text-[#274238] dark:text-emerald-50/85 mt-0.5">
                                {reply.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <AnimatePresence>
                        {replyingTo === comment.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden mt-2.5"
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={replyDraft}
                                onChange={(e) => setReplyDraft(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handlePostReply(comment.id);
                                  }
                                }}
                                placeholder={
                                  lang === 'bn'
                                    ? 'উত্তর লিখুন...'
                                    : 'Write a reply...'
                                }
                                className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-emerald-700/50 bg-[#F9FBFA] dark:bg-[#091813] text-sm text-[#122B23] dark:text-white focus:outline-none focus:border-[#006A4E] dark:focus:border-[#34D399]"
                              />
                              <button
                                type="button"
                                onClick={() => handlePostReply(comment.id)}
                                className="px-3 py-1.5 rounded-lg bg-[#006A4E] dark:bg-[#138867] text-white text-xs font-semibold hover:bg-[#00533D] cursor-pointer"
                              >
                                {lang === 'bn' ? 'পাঠান' : 'Send'}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom Composer Bar */}
          <form
            onSubmit={handlePostComment}
            className="px-3.5 sm:px-7 py-3 sm:py-4 bg-[#F6FAF8] dark:bg-[#0B1B16] border-t border-emerald-900/10 dark:border-emerald-400/15"
          >
            <AnimatePresence>
              {showNameField && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-2.5"
                >
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'আপনার নাম লিখুন (ঐচ্ছিক)'
                        : 'Your name (optional)'
                    }
                    className="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-emerald-700/50 bg-white dark:bg-[#0F221C] text-xs text-[#122B23] dark:text-white focus:outline-none focus:border-[#006A4E] dark:focus:border-[#34D399]"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {attachedPreview && (
              <div className="mb-3 relative inline-block">
                <img
                  src={attachedPreview}
                  alt="Upload preview"
                  className="h-20 rounded-lg border border-emerald-900/15 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setAttachedPreview(null)}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Remove attachment"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#006A4E] dark:bg-[#138867] text-white flex items-center justify-center text-xs font-bold shrink-0">
                {guestName.trim()
                  ? guestName.trim()[0].toUpperCase()
                  : lang === 'bn'
                  ? 'ন'
                  : 'C'}
              </div>

              <div className="relative flex-1 min-w-0 flex items-center bg-white dark:bg-[#0F221C] border border-slate-200 dark:border-emerald-700/50 focus-within:border-[#006A4E] dark:focus-within:border-[#34D399] focus-within:ring-2 focus-within:ring-[#006A4E]/15 dark:focus-within:ring-[#34D399]/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all">
                <input
                  type="text"
                  value={draftText}
                  onFocus={() => setShowNameField(true)}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder={copy.commentPlaceholder}
                  className="w-full min-w-0 text-[13px] sm:text-sm text-[#122B23] dark:text-white placeholder:text-slate-400 dark:placeholder:text-emerald-200/40 focus:outline-none bg-transparent"
                />

                <div className="flex items-center gap-1.5 ml-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowEmojiPicker((v) => !v)}
                    className="p-1 text-slate-400 dark:text-emerald-200/60 hover:text-[#006A4E] dark:hover:text-[#6EE7B7] transition-colors cursor-pointer"
                    aria-label="Add emoji"
                  >
                    <Smile className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-1 text-slate-400 dark:text-emerald-200/60 hover:text-[#006A4E] dark:hover:text-[#6EE7B7] transition-colors cursor-pointer"
                    aria-label="Attach image"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImagePick}
                    className="hidden"
                  />
                </div>

                <AnimatePresence>
                  {showEmojiPicker && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      className="absolute right-2 bottom-12 bg-white dark:bg-[#132C24] border border-slate-200 dark:border-emerald-400/20 shadow-xl rounded-xl p-2 flex flex-wrap items-center gap-1 z-30 max-w-[260px]"
                    >
                      {QUICK_EMOJIS.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => {
                            setDraftText((prev) => `${prev}${emoji}`);
                            setShowEmojiPicker(false);
                          }}
                          className="w-8 h-8 rounded-lg hover:bg-emerald-50 dark:hover:bg-white/10 flex items-center justify-center text-base cursor-pointer"
                        >
                          {emoji}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={!draftText.trim()}
                className="px-4 sm:px-5 py-2.5 rounded-full bg-[#006A4E] hover:bg-[#00533D] dark:bg-[#138867] dark:hover:bg-[#189E78] disabled:bg-slate-300 dark:disabled:bg-emerald-950 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">{copy.postComment}</span>
                <Send className="w-4 h-4" />
              </motion.button>
            </div>
          </form>
        </div>
      </RevealSection>
    </section>
  );
};
