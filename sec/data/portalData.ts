export type Language = 'bn' | 'en';
export type OperatorId = 'gp' | 'robi' | 'airtel' | 'banglalink' | 'teletalk';
export type SharePlatform = 'whatsapp' | 'messenger' | 'telegram';

export const PORTAL_IMAGES = {
  heroMemorial: '/assets/images/hero_bangladesh_backdrop_1797960263042.webp',
  heroSpokesperson: '/assets/images/hero_bangladesh_backdrop_1797960263042.webp',
  studentsMemorial: '/assets/images/students_unified_card_1797959940781.webp',
  phoneMockup: '/assets/images/checker_smartphone_mockup_1797960263509.webp',
  avatarSun: '/assets/images/avatar_sun_rahman_1797959539178.webp',
  avatarMadhumita: '/assets/images/avatar_madhumita_shaw_1797959538667.webp',
  avatarMusa: '/assets/images/avatar_musa_ibrahim_1797959538804.webp',
} as const;

export interface OperatorInfo {
  id: OperatorId;
  nameBn: string;
  nameEn: string;
  officialName: string;
  prefixes: string[];
  accent: string;
  softBg: string;
  offerBn: string;
  offerEn: string;
  validityBn: string;
  validityEn: string;
  networkBn: string;
  networkEn: string;
  summaryBn: string;
  summaryEn: string;
  stepsBn: string[];
  stepsEn: string[];
  rulesBn: string[];
  rulesEn: string[];
  usageBn: string[];
  usageEn: string[];
}

export const OPERATORS: OperatorInfo[] = [
  {
    id: 'gp',
    nameBn: 'গ্রামীণফোন',
    nameEn: 'Grameenphone',
    officialName: 'Grameenphone Ltd.',
    prefixes: ['017', '013'],
    accent: '#0078CF',
    softBg: '#EDF7FD',
    offerBn: '৫০ GB ফ্রি ইন্টারনেট',
    offerEn: '50 GB Free Internet',
    validityBn: '৩০ দিন মেয়াদ',
    validityEn: '30 Days Validity',
    networkBn: '4G / 5G নেটওয়ার্ক',
    networkEn: '4G / 5G Network',
    summaryBn:
      'দেশব্যাপী সকল সক্রিয় গ্রামীণফোন (০১৭/০১৩) প্রিপেইড ও পোস্টপেইড গ্রাহকদের জন্য ২০২৭ সালের বিশেষ সংযোগ সুবিধা।',
    summaryEn:
      'Special 2027 digital connectivity package designed for active Grameenphone (017/013) prepaid and postpaid subscribers nationwide.',
    stepsBn: [
      'নিবন্ধিত ০১৭ বা ০১৩ নম্বরটি যাচাই ফর্মে লিখুন',
      'সিস্টেম থেকে স্বয়ংক্রিয়ভাবে নেটওয়ার্ক স্থিতি নিশ্চিত করুন',
      'শেয়ার ধাপ সম্পন্ন করে রেফারেন্স নম্বর ও সময়সূচি সংরক্ষণ করুন',
    ],
    stepsEn: [
      'Enter your registered 017 or 013 number in the eligibility checker',
      'Wait for instant network prefix and status verification',
      'Complete the share step to unlock your reference ID & live countdown',
    ],
    rulesBn: [
      'সিমটি সক্রিয় ও এনআইডি (NID) দ্বারা নিবন্ধিত ০১৭ বা ০১৩ নম্বর হতে হবে',
      'প্রতি গ্রাহক কেবল একটি নম্বরে একবার ৫০ GB ডেটা সুবিধা নিতে পারবেন',
      'মেয়াদ থাকবে ৩০ দিন; মেয়াদ শেষে অব্যবহৃত ডেটা স্বয়ংক্রিয়ভাবে বাতিল হবে',
      'তালিকাভুক্ত নম্বরের ক্ষেত্রে ১ জানুয়ারি ২০২৭ রাত ১২:০০টা হতে কার্যকর হবে',
    ],
    rulesEn: [
      'Must be an active, NID-registered 017 or 013 Grameenphone SIM',
      'Limited to one 50 GB allocation per eligible mobile number',
      'Data validity is 30 days from activation; unused volume expires afterwards',
      'Scheduled window begins January 1, 2027 at 12:00 AM BST',
    ],
    usageBn: [
      'অনলাইন ক্লাস, এইচডি ভিডিও ও শিক্ষা পোর্টাল ব্রাউজিং',
      'ফ্রিল্যান্সিং, রিমোট ওয়ার্ক ও সরকারি ই-সেবা ব্যবহার',
      'মেসেঞ্জার, হোয়াটসঅ্যাপ, টেলিগ্রাম ও সোশ্যাল মিডিয়া',
    ],
    usageEn: [
      'Online classes, HD video lessons & education portals',
      'Freelancing, remote work & government e-services',
      'WhatsApp, Messenger, Telegram & social browsing',
    ],
  },
  {
    id: 'robi',
    nameBn: 'রবি আজিয়াটা',
    nameEn: 'Robi Axiata',
    officialName: 'Robi Axiata PLC',
    prefixes: ['018'],
    accent: '#D12026',
    softBg: '#FDF1F1',
    offerBn: '৫০ GB ফ্রি ইন্টারনেট',
    offerEn: '50 GB Free Internet',
    validityBn: '৩০ দিন মেয়াদ',
    validityEn: '30 Days Validity',
    networkBn: '4.5G হাই-স্পিড',
    networkEn: '4.5G High-Speed',
    summaryBn:
      'রবি (০১৮) গ্রাহকদের জন্য শিক্ষা, ফ্রিল্যান্সিং ও নাগরিক সেবায় নিরবচ্ছিন্ন হাই-স্পিড ইন্টারনেট সহায়তা।',
    summaryEn:
      'High-speed connectivity initiative for Robi (018) users supporting education, freelancing, and public e-services.',
    stepsBn: [
      'অপারেটর তালিকা থেকে রবি নির্বাচন করুন অথবা ০১৮ নম্বর লিখুন',
      'নম্বর যাচাই বাটনে ক্লিক করে সংযোগের যোগ্যতা পরীক্ষা করুন',
      'শেয়ার ধাপ সম্পন্ন করে আপনার সময়সূচি ও রেফারেন্স নিশ্চিত করুন',
    ],
    stepsEn: [
      'Select Robi Axiata from the operator list or enter an 018 number',
      'Run the verification check to confirm package eligibility',
      'Complete the share step to view your live countdown summary',
    ],
    rulesBn: [
      'কেবল সক্রিয় ও বৈধ ০১৮ প্রিপেইড/পোস্টপেইড রবি সংযোগের জন্য প্রযোজ্য',
      'কোনো হিডেন চার্জ নেই; ৫০ GB সম্পূর্ণ ডেটা সকল অ্যাপে ব্যবহারযোগ্য',
      'একই নম্বরে একবারই তালিকাভুক্তি করা যাবে',
      '১ জানুয়ারি ২০২৭ রাত ১২:০০টা হতে ধাপে ধাপে প্রদান সূচি চালু হবে',
    ],
    rulesEn: [
      'Applicable for active, verified 018 Robi prepaid/postpaid numbers',
      'Zero hidden fees; full 50 GB usable across standard apps and web',
      'Each subscriber number can register once',
      'Scheduled rollout starts January 1, 2027 at 12:00 AM BST',
    ],
    usageBn: [
      '৪.৫জি গতিতে ইউটিউব, কোর্স ও লাইভ স্ট্রিমিং',
      'ই-কমার্স, অনলাইন ব্যাংকিং ও অফিসিয়াল কাজ',
      'বন্ধু ও পরিবারের সাথে অডিও/ভিডিও কলিং',
    ],
    usageEn: [
      '4.5G streaming, YouTube & online courses',
      'E-commerce, digital banking & remote tasks',
      'Smooth HD voice & video calls with family',
    ],
  },
  {
    id: 'airtel',
    nameBn: 'এয়ারটেল বাংলাদেশ',
    nameEn: 'Airtel Bangladesh',
    officialName: 'Airtel · Robi Axiata PLC',
    prefixes: ['016'],
    accent: '#ED1D24',
    softBg: '#FEF1F2',
    offerBn: '৫০ GB ফ্রি ইন্টারনেট',
    offerEn: '50 GB Free Internet',
    validityBn: '৩০ দিন মেয়াদ',
    validityEn: '30 Days Validity',
    networkBn: '4.5G ইউথ নেটওয়ার্ক',
    networkEn: '4.5G Youth Network',
    summaryBn:
      'তরুণ শিক্ষার্থী ও এয়ারটেল (০১৬) গ্রাহকদের জন্য উচ্চগতির স্ট্রিমিং, শিক্ষা ও সোশ্যাল সংযোগে ৫০ GB বিশেষ উপহার।',
    summaryEn:
      'High-speed 50 GB connectivity package tailored for Airtel (016) students and youth subscribers across Bangladesh.',
    stepsBn: [
      'তালিকা থেকে এয়ারটেল নির্বাচন করুন অথবা আপনার ০১৬ নম্বর লিখুন',
      'যোগ্যতা যাচাই বাটনে ক্লিক করে সংযোগ নিশ্চিত করুন',
      'বন্ধুদের সাথে শেয়ার সম্পন্ন করে কাউন্টডাউন কার্ড সংরক্ষণ করুন',
    ],
    stepsEn: [
      'Choose Airtel Bangladesh or type your 016 mobile number',
      'Click Verify to check eligibility for the 50 GB quota',
      'Finish sharing to unlock your reference ID & live timer',
    ],
    rulesBn: [
      'সক্রিয় ০১৬ প্রিপেইড ও পোস্টপেইড এয়ারটেল গ্রাহকদের জন্য প্রযোজ্য',
      '৫০ GB ইন্টারনেট মেয়াদ ৩০ দিন, ২৪ ঘণ্টা সকল ওয়েবসাইটে ব্যবহারযোগ্য',
      'অননুমোদিত তৃতীয় পক্ষ বা OTP শেয়ার থেকে বিরত থাকুন',
      'নির্ধারিত সময়সূচি: ১ জানুয়ারি ২০২৭, রাত ১২:০০টা (বাংলাদেশ সময়)',
    ],
    rulesEn: [
      'Valid for active 016 Airtel prepaid and postpaid numbers',
      'Full 50 GB valid for 30 days across all websites & apps 24/7',
      'Never share OTP codes or personal PINs with third parties',
      'Scheduled window: January 1, 2027 at 12:00 AM BST',
    ],
    usageBn: [
      'শিক্ষার্থীদের অনলাইন পরীক্ষা, রিসার্চ ও পিডিএফ ডাউনলোড',
      'গেমিং, ইউটিউব, ইনস্টাগ্রাম ও কনটেন্ট ক্রিয়েশন',
      'দ্রুত ফাইল আপলোড, ফ্রিল্যান্সিং ও ই-লার্নিং',
    ],
    usageEn: [
      'Online exams, research & study material downloads',
      'Gaming, YouTube, Instagram & content creation',
      'Fast uploads, freelancing & e-learning platforms',
    ],
  },
  {
    id: 'banglalink',
    nameBn: 'বাংলালিংক',
    nameEn: 'Banglalink',
    officialName: 'Banglalink Digital',
    prefixes: ['019', '014'],
    accent: '#F16522',
    softBg: '#FEF4ED',
    offerBn: '৫০ GB ফ্রি ইন্টারনেট',
    offerEn: '50 GB Free Internet',
    validityBn: '৩০ দিন মেয়াদ',
    validityEn: '30 Days Validity',
    networkBn: '4G সুপারনেট',
    networkEn: '4G Supernet',
    summaryBn:
      'সকল সক্রিয় বাংলালিংক (০১৯/০১৪) ব্যবহারকারীদের জন্য দেশজুড়ে দ্রুতগতির ডিজিটাল সংযোগ ও শিক্ষা প্ল্যাটফর্ম সুবিধা।',
    summaryEn:
      'Nationwide digital connectivity boost for active Banglalink (019/014) subscribers across all 64 districts.',
    stepsBn: [
      'বাংলালিংক আইকন সিলেক্ট করে আপনার ০১৯ বা ০১৪ নম্বর লিখুন',
      'তথ্য যাচাই প্রক্রিয়া সম্পন্ন হওয়া পর্যন্ত কয়েক সেকেন্ড অপেক্ষা করুন',
      'শেয়ার ধাপ সম্পন্ন করে প্রাপ্ত রেফারেন্স কার্ডে বিস্তারিত দেখুন',
    ],
    stepsEn: [
      'Choose Banglalink and enter your active 019 or 014 number',
      'Allow a moment for the instant eligibility check',
      'Complete the share step to save your confirmation card',
    ],
    rulesBn: [
      'বৈধ ০১৯ অথবা ০১৪ সক্রিয় বাংলালিংক সিমের জন্য প্রযোজ্য',
      'প্রতি সংযোগে একবার ৫০ GB ডেটা; মেয়াদ ৩০ দিন',
      'রাত-দিন যেকোনো সময় ৪জি সুপারনেটে ব্যবহারযোগ্য',
      '১ জানুয়ারি ২০২৭ রাত ১২:০০টা হতে কার্যকর সময়সূচি শুরু',
    ],
    rulesEn: [
      'Eligible for active 019 or 014 Banglalink SIM cards',
      'One-time 50 GB bonus valid for 30 calendar days',
      'Usable 24/7 across Banglalink 4G Supernet nationwide',
      'Scheduled window opens January 1, 2027 at 12:00 AM BST',
    ],
    usageBn: [
      'হাই-স্পিড ওয়েব ব্রাউজিং ও নিউজ পোর্টাল',
      'লাইভ ক্লাস, মিটিং (Zoom/Meet) ও ক্লাউড ড্রাইভ',
      'সামাজিক যোগাযোগমাধ্যম ও ভিডিও শেয়ারিং',
    ],
    usageEn: [
      'High-speed web browsing & news portals',
      'Live classes, Zoom/Meet calls & cloud storage',
      'Social media & smooth HD video sharing',
    ],
  },
  {
    id: 'teletalk',
    nameBn: 'টেলিটক বাংলাদেশ',
    nameEn: 'Teletalk Bangladesh',
    officialName: 'Teletalk Bangladesh Ltd.',
    prefixes: ['015'],
    accent: '#3E9B2D',
    softBg: '#EFF8EC',
    offerBn: '৫০ GB ফ্রি ইন্টারনেট',
    offerEn: '50 GB Free Internet',
    validityBn: '৩০ দিন মেয়াদ',
    validityEn: '30 Days Validity',
    networkBn: 'জাতীয় 4G/5G',
    networkEn: 'National 4G/5G',
    summaryBn:
      'সরকারি টেলিকম অপারেটর টেলিটক (০১৫)-এর শিক্ষার্থী, যুব ও নাগরিক গ্রাহকদের জন্য অগ্রাধিকারভিত্তিক ইন্টারনেট বরাদ্দ।',
    summaryEn:
      'Priority connectivity allocation for students, youth, and citizens on the state-owned Teletalk (015) network.',
    stepsBn: [
      'টেলিটক নির্বাচন করে আপনার ০১৫ নম্বরটি লিখুন',
      'যোগ্যতা যাচাই বাটনে ক্লিক করে স্ট্যাটাস দেখুন',
      'শেয়ার সম্পন্ন করে শিক্ষার্থী ও সরকারি পোর্টাল সুবিধার তথ্য সংরক্ষণ করুন',
    ],
    stepsEn: [
      'Select Teletalk Bangladesh and enter your 015 mobile number',
      'Click Verify to review network eligibility status',
      'Complete sharing to bookmark education & e-service details',
    ],
    rulesBn: [
      'সক্রিয় ০১৫ টেলিটক (আগামী, বর্ণমালা ও সাধারণ) গ্রাহকদের জন্য প্রযোজ্য',
      'শিক্ষার্থী ও সরকারি চাকরিপ্রার্থীদের পোর্টাল ব্রাউজিংয়ে পূর্ণ অগ্রাধিকার',
      'সম্পূর্ণ ৫০ GB ডেটার মেয়াদ ৩০ দিন, কোনো স্পিড লিমিট নেই',
      'নির্ধারিত সময়: ১ জানুয়ারি ২০২৭, রাত ১২:০০টা (বাংলাদেশ সময়)',
    ],
    rulesEn: [
      'Valid for active 015 Teletalk SIMs (Agami, Bornomala & regular)',
      'Priority access for student portals & government applications',
      'Full 50 GB valid for 30 days with uncapped speed',
      'Scheduled window: January 1, 2027 at 12:00 AM BST',
    ],
    usageBn: [
      'সরকারি চাকরির আবেদন, পরীক্ষার ফলাফল ও ই-শিক্ষা',
      'বিশ্ববিদ্যালয় গবেষণা ও ডিজিটাল লাইব্রেরি',
      'নিরবচ্ছিন্ন নাগরিক ই-সেবা ও যোগাযোগ',
    ],
    usageEn: [
      'Government job portals, results & digital learning',
      'University research & online libraries',
      'Uninterrupted public e-services & messaging',
    ],
  },
];

export interface NoticeItem {
  id: string;
  dateBn: string;
  dateEn: string;
  categoryBn: string;
  categoryEn: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
}

export const NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    dateBn: '২২ ডিসেম্বর ২০২৬',
    dateEn: '22 Dec 2026',
    categoryBn: 'বিজ্ঞপ্তি',
    categoryEn: 'Circular',
    titleBn: 'নতুন বছর ২০২৭ উপলক্ষে বিশেষ ডিজিটাল সংযোগ নির্দেশিকা প্রকাশ',
    titleEn: 'Publication of Special Digital Connectivity Guidelines for New Year 2027',
    bodyBn:
      'নতুন বছর ২০২৭ উইন্টার ক্যাম্পেইন উপলক্ষে সকল সিম গ্রাহকের জন্য অনলাইন শিক্ষা, ফ্রিল্যান্সিং ও যোগাযোগে সহায়ক ৫০ GB ফ্রি ইন্টারনেট অফারের বিস্তারিত নির্দেশিকা প্রকাশ করা হয়েছে। গ্রামীণফোন, রবি, এয়ারটেল, বাংলালিংক ও টেলিটক গ্রাহকগণ নিয়মাবলী জেনে সহজেই যোগ্যতা যাচাই করতে পারবেন।',
    bodyEn:
      'Detailed guidelines for the New Year 2027 Winter Campaign offering 50 GB Free Internet eligibility checks are now live. Grameenphone, Robi, Airtel, Banglalink, and Teletalk subscribers can review rules and check eligibility effortlessly.',
  },
  {
    id: 'n2',
    dateBn: '১৮ ডিসেম্বর ২০২৬',
    dateEn: '18 Dec 2026',
    categoryBn: 'নিরাপত্তা',
    categoryEn: 'Advisory',
    titleBn: 'নাগরিকদের জন্য সাইবার নিরাপত্তা ও ব্যক্তিগত তথ্য সুরক্ষা পরামর্শ',
    titleEn: 'Cyber Safety & Personal Data Protection Advisory for Citizens',
    bodyBn:
      'কোনো অবস্থাতেই অজানা ব্যক্তি বা অননুমোদিত ওয়েবসাইটে ওটিপি (OTP), পিন নম্বর বা জাতীয় পরিচয়পত্রের কপি শেয়ার করবেন না। সর্বদা যাচাইকৃত ও নিরাপদ লিংক ব্যবহার করুন।',
    bodyEn:
      'Never share your OTP, mobile banking PIN, or National ID copy with unknown callers or unverified links. Always use verified and secure links.',
  },
  {
    id: 'n3',
    dateBn: '১২ ডিসেম্বর ২০২৬',
    dateEn: '12 Dec 2026',
    categoryBn: 'ঘোষণা',
    categoryEn: 'Announcement',
    titleBn: 'নতুন বছর ২০২৭: উইন্টার গিফট ও হাই-স্পিড ডেটা ক্যাম্পেইন',
    titleEn: 'New Year 2027: Winter Gift & High-Speed Data Campaign',
    bodyBn:
      'শিক্ষার্থী ও তরুণদের অনলাইন ক্লাস, রিসার্চ এবং প্রতিদিনের ইন্টারনেট ব্যবহারে সহায়ক হিসেবে সকল ৫টি মোবাইল নেটওয়ার্কে ৫০ GB বিশেষ উইন্টার ডেটা অফার সংক্রান্ত তথ্য সাজানো হয়েছে।',
    bodyEn:
      'Special 50 GB Winter Data campaign information is organized across all 5 mobile networks to support students, creators, and everyday connectivity in 2027.',
  },
];

export interface CommentReply {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
}

export interface ForumComment {
  id: string;
  author: string;
  verified?: boolean;
  avatar?: string;
  initials: string;
  initialsBg: string;
  text: string;
  timeAgoBn: string;
  timeAgoEn: string;
  likes: number;
  liked?: boolean;
  createdAt: number;
  imagePreview?: string;
  isUserComment?: boolean;
  replies: CommentReply[];
}

export const INITIAL_COMMENTS: ForumComment[] = [
  {
    id: 'c1',
    author: 'Sun Rahman',
    verified: true,
    avatar: PORTAL_IMAGES.avatarSun,
    initials: 'SR',
    initialsBg: '#006A4E',
    text: 'ভেরিফাই করার ৫ মিনিটের মধ্যে ৫০ জিবি ডাটা পেয়েছি! দারুণ উইন্টার গিফট।',
    timeAgoBn: '১৫ মিনিট আগে',
    timeAgoEn: '15 min ago',
    likes: 128,
    createdAt: Date.now() - 15 * 60 * 1000,
    replies: [
      {
        id: 'r1',
        author: 'Rafiul Islam',
        text: 'খুবই দারুণ উদ্যোগ, পোর্টালের ডিজাইনও অনেক পরিষ্কার এবং দ্রুত!',
        timeAgo: '৮ মিনিট আগে',
      },
    ],
  },
  {
    id: 'c2',
    author: 'Madhumita Shaw',
    verified: false,
    avatar: PORTAL_IMAGES.avatarMadhumita,
    initials: 'MS',
    initialsBg: '#9B2C2C',
    text: 'খুব সহজেই নম্বর দিয়ে আবেদন করা গেল, কোনো ঝামেলা ছাড়াই তথ্য দেখা যাচ্ছে।',
    timeAgoBn: '৩০ মিনিট আগে',
    timeAgoEn: '30 min ago',
    likes: 94,
    createdAt: Date.now() - 30 * 60 * 1000,
    replies: [],
  },
  {
    id: 'c3',
    author: 'Mohammad Musa Ibrahim',
    verified: false,
    avatar: PORTAL_IMAGES.avatarMusa,
    initials: 'MI',
    initialsBg: '#1D6B4F',
    text: 'আমার টেলিটক নম্বরে খুব দ্রুত সক্রিয় হয়ে গেছে। চমৎকার উদ্যোগ!',
    timeAgoBn: '৪০ মিনিট আগে',
    timeAgoEn: '40 min ago',
    likes: 82,
    createdAt: Date.now() - 40 * 60 * 1000,
    replies: [],
  },
  {
    id: 'c4',
    author: 'Faria Tasnim',
    verified: false,
    initials: 'FT',
    initialsBg: '#2C5282',
    text: 'বিশ্ববিদ্যালয়ের বন্ধুদের সাথে শেয়ার করলাম, ওরাও সবাই পোর্টালটি দেখেছে।',
    timeAgoBn: '৫৫ মিনিট আগে',
    timeAgoEn: '55 min ago',
    likes: 67,
    createdAt: Date.now() - 55 * 60 * 1000,
    replies: [],
  },
];

export const SITE_COPY = {
  bn: {
    govTitle: 'নতুন বছর ২০২৭ · উইন্টার গিফট',
    divisionTitle: '৫০ GB ফ্রি মোবাইল ডেটা',
    helplineLabel: 'সহায়তা',
    helplineNumber: '',
    emergencyLabel: '',
    emergencyNumber: '',
    searchPlaceholder: 'অপারেটর বা তথ্য খুঁজুন...',
    smartBd: 'ফ্রি ডেটা ক্যাম্পেইন',
    smartBdSub: 'সবার জন্য ৫০ GB উপহার',
    nav: [
      { id: 'home', label: 'হোম' },
      { id: 'operators', label: 'অপারেটরসমূহ' },
      { id: 'benefits', label: 'সুবিধাসমূহ' },
      { id: 'guidelines', label: 'নির্দেশিকা' },
      { id: 'notices', label: 'বিজ্ঞপ্তি' },
      { id: 'contact', label: 'যোগাযোগ' },
    ],
    campaignBadge: 'নতুন বছর ২০২৭ · উইন্টার গিফট ক্যাম্পেইন',
    heroEyebrow: 'বিশেষ উইন্টার উপহার ২০২৭',
    heroTag: 'নতুন বছর উপলক্ষে বিশেষ ক্যাম্পেইন',
    heroFreeInternet: 'ফ্রি ইন্টারনেট',
    heroSubHeadline: 'উইন্টার গিফট বক্স — ২০২৭',
    heroDescription:
      'সকল মোবাইল সিম ব্যবহারকারীর জন্য নতুন বছরের বিশেষ ৫০ GB হাই-স্পিড ডেটা উপহার',
    heroAssure1: 'সকল ৫টি অপারেটরে',
    heroAssure2: '৩০ দিন মেয়াদ',
    heroCta: 'যোগ্যতা যাচাই করুন',
    heroBadgeRight: 'ফ্রি ডেটা নেট ২০২৭',
    learnMore: 'বিস্তারিত জানুন',
    checkerHeading: 'আপনার মোবাইল নম্বরটি ৫০ GB ডেটা সুবিধার জন্য যাচাই করুন',
    step1Label: '১. মোবাইল অপারেটর নির্বাচন করুন:',
    step2Label: '২. আপনার ১১ সংখ্যার মোবাইল নম্বর লিখুন:',
    secureNote: 'নিরাপদ ও দ্রুত যাচাই',
    verifyBtn: 'যোগ্যতা ও সময়সূচি যাচাই করুন',
    privacyNote: '',
    forumTitle: 'ব্যবহারকারীদের মতামত ও প্রতিক্রিয়া',
    sortPopular: 'সবচেয়ে জনপ্রিয়',
    sortNewest: 'সর্বশেষ',
    sortLikes: 'সর্বাধিক লাইক',
    like: 'লাইক',
    reply: 'উত্তর',
    commentPlaceholder: 'একটি মন্তব্য লিখুন...',
    postComment: 'মন্তব্য করুন',
    footerTagline: 'নতুন বছর ২০২৭ — সবার জন্য দ্রুতগতির ফ্রি ডেটা সংযোগ',
    footerLinksTitle: 'গুরুত্বপূর্ণ লিংক',
    footerContactTitle: 'যোগাযোগ',
    footerSocialTitle: 'আমাদের সাথে থাকুন',
    footerCopyright:
      '© ২০২৭ ফ্রি ডেটা নেট | ৫০ GB ইন্টারনেট উইন্টার ক্যাম্পেইন | সর্বস্বত্ব সংরক্ষিত',
  },
  en: {
    govTitle: 'New Year 2027 · Winter Gift',
    divisionTitle: '50 GB Free Mobile Data',
    helplineLabel: 'Support',
    helplineNumber: '',
    emergencyLabel: '',
    emergencyNumber: '',
    searchPlaceholder: 'Search operators or info...',
    smartBd: 'Free Data Campaign',
    smartBdSub: '50 GB Gift for Everyone',
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'operators', label: 'Operators' },
      { id: 'benefits', label: 'Benefits' },
      { id: 'guidelines', label: 'Guidelines' },
      { id: 'notices', label: 'Notices' },
      { id: 'contact', label: 'Contact' },
    ],
    campaignBadge: 'New Year 2027 · Winter Gift Campaign',
    heroEyebrow: 'Special Winter Gift 2027',
    heroTag: 'Special New Year Campaign',
    heroFreeInternet: 'Free Internet',
    heroSubHeadline: 'Winter Gift Box — 2027',
    heroDescription:
      'Special 50 GB high-speed New Year data gift for all mobile SIM subscribers nationwide',
    heroAssure1: 'All 5 Operators',
    heroAssure2: '30 Days Validity',
    heroCta: 'Check Eligibility',
    heroBadgeRight: 'Free Data Net 2027',
    learnMore: 'Learn More',
    checkerHeading: 'Check if your mobile number is eligible for 50 GB',
    step1Label: '1. Select your operator:',
    step2Label: '2. Enter mobile number:',
    secureNote: 'Fast & secure check',
    verifyBtn: 'Verify Eligibility & Schedule',
    privacyNote: '',
    forumTitle: 'User Feedback & Opinions',
    sortPopular: 'Most Popular',
    sortNewest: 'Newest First',
    sortLikes: 'Most Liked',
    like: 'Like',
    reply: 'Reply',
    commentPlaceholder: 'Write a comment...',
    postComment: 'Post',
    footerTagline: 'New Year 2027 — Fast free data connectivity for all',
    footerLinksTitle: 'Important Links',
    footerContactTitle: 'Contact Us',
    footerSocialTitle: 'Stay Connected',
    footerCopyright:
      '© 2027 Free Data Net | 50 GB Internet Winter Campaign | All Rights Reserved',
  },
} as const;

export function detectOperatorByPrefix(digits: string): OperatorId | null {
  const clean = digits.replace(/\D/g, '');
  if (clean.startsWith('017') || clean.startsWith('013')) return 'gp';
  if (clean.startsWith('018')) return 'robi';
  if (clean.startsWith('016')) return 'airtel';
  if (clean.startsWith('019') || clean.startsWith('014')) return 'banglalink';
  if (clean.startsWith('015')) return 'teletalk';
  return null;
}

export function buildReferralUrl(refCode?: string): string {
  const base =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://smartbangladesh.gov.bd/';
  if (!refCode) return base;
  return `${base}?ref=${encodeURIComponent(refCode)}`;
}

export function buildShareMessage(refUrl: string, lang: Language): string {
  if (lang === 'en') {
    return [
      'Special New Year 2027 Gift! 🎉',
      'Explore the 50 GB Free Internet digital connectivity initiative for all SIM users in Bangladesh.',
      '📱 Check if your mobile number is eligible at the link below.',
      `🔗 My Reference Link: ${refUrl}`,
      '❤️ Share this post with your friends!',
    ].join('\n');
  }
  return [
    'নতুন বছর ২০২৭ উপলক্ষে বিশেষ উপহার! 🎉',
    'সকল সিম ব্যবহারকারীর জন্য ৫০ GB ফ্রি ইন্টারনেটের অফার সম্পর্কে বিস্তারিত জানুন।',
    '📱 আপনার নম্বরে সুবিধাটি প্রযোজ্য কি না যাচাই করুন নিচের লিংকে।',
    `🔗 My Reference Link: ${refUrl}`,
    '❤️ পোস্টটি বন্ধুদের সঙ্গে শেয়ার করুন!',
  ].join('\n');
}

export function formatBengaliNumber(num: number | string, lang: Language): string {
  const s = String(num);
  if (lang === 'en') return s;
  const map: Record<string, string> = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };
  return s.replace(/[0-9]/g, (d) => map[d] ?? d);
}
