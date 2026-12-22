import { ForumComment, PORTAL_IMAGES } from './portalData';

interface CommentTemplate {
  author: string;
  text: string;
  likes: number;
  verified?: boolean;
  avatar?: string;
  bg: string;
  minutesAgo: number;
  reply?: { author: string; text: string; minsAfter: number };
}

const AVATAR_COLORS = [
  '#006A4E',
  '#1D6B4F',
  '#2C5282',
  '#9B2C2C',
  '#0F766E',
  '#B45309',
  '#4338CA',
  '#047857',
  '#BE123C',
  '#1E40AF',
  '#6D28D9',
  '#0E7490',
];

const RAW_COMMENTS: CommentTemplate[] = [
  // Featured top comments (initial visible pool)
  {
    author: 'Sun Rahman',
    verified: true,
    avatar: PORTAL_IMAGES.avatarSun,
    bg: '#006A4E',
    text: 'ভেরিফাই করার পর রেফারেন্স নম্বর আর লাইভ টাইমার পেয়েছি! অনেক ধন্যবাদ এই উদ্যোগের জন্য।',
    likes: 128,
    minutesAgo: 2,
    reply: {
      author: 'Rafiul Islam',
      text: 'আমারও হয়ে গেছে ভাই, খুব পরিষ্কার আর দ্রুত সাইট।',
      minsAfter: 1,
    },
  },
  {
    author: 'Madhumita Shaw',
    verified: true,
    avatar: PORTAL_IMAGES.avatarMadhumita,
    bg: '#9B2C2C',
    text: 'খুব সহজেই নম্বর দিয়ে চেক করা গেল, কোনো ঝামেলা ছাড়াই সব তথ্য দেখা যাচ্ছে 😊',
    likes: 94,
    minutesAgo: 6,
  },
  {
    author: 'Mohammad Musa Ibrahim',
    avatar: PORTAL_IMAGES.avatarMusa,
    bg: '#1D6B4F',
    text: 'আমার টেলিটক ০১৫ নম্বরে খুব দ্রুত কাজ করেছে। শিক্ষার্থীদের জন্য চমৎকার উদ্যোগ! 🇧🇩',
    likes: 82,
    minutesAgo: 11,
  },
  {
    author: 'Tanvir Ahmed',
    bg: '#0F766E',
    text: 'Vai GP 017 te check korlam, reference code paisi. 1 tarikh dekhi ki hoy 👍',
    likes: 76,
    minutesAgo: 15,
  },
  {
    author: 'Faria Tasnim',
    bg: '#2C5282',
    text: 'বিশ্ববিদ্যালয়ের বন্ধুদের সাথে শেয়ার করলাম, ওরাও সবাই চেক করেছে।',
    likes: 67,
    minutesAgo: 19,
  },
  {
    author: 'Naimur Rahman',
    bg: '#B45309',
    text: 'আলহামদুলিল্লাহ 🤲❤️',
    likes: 54,
    minutesAgo: 24,
  },
  {
    author: 'Sadia Afrin',
    bg: '#BE123C',
    text: 'Airtel 016 number diye check korsi, share korar por successful dekhailo ✨',
    likes: 61,
    minutesAgo: 29,
    reply: {
      author: 'Mahfuz Alam',
      text: 'আমারও শেয়ার করার পর সাথে সাথে সাকসেসফুল দেখাইছে।',
      minsAfter: 3,
    },
  },
  {
    author: 'Md. Rakibul Hasan',
    bg: '#047857',
    text: 'রবি ০১৮ সিমে ৫০ জিবি পেলে অনলাইন ক্লাসের অনেক সুবিধা হবে। ধন্যবাদ।',
    likes: 49,
    minutesAgo: 35,
  },
  {
    author: 'Ariful Islam',
    bg: '#4338CA',
    text: '👍👍',
    likes: 43,
    minutesAgo: 41,
  },
  {
    author: 'Farhana Akter',
    bg: '#0E7490',
    text: 'বাংলালিংক ০১৯ নম্বর দিয়ে যাচাই করেছি। সময়সূচিটা সেভ করে রাখলাম।',
    likes: 58,
    minutesAgo: 48,
  },
  {
    author: 'Sabbir Hossain',
    bg: '#1E40AF',
    text: 'Best udyog 2027 er jonno 🔥🇧🇩',
    likes: 37,
    minutesAgo: 54,
  },
  {
    author: 'Tasnim Chowdhury',
    bg: '#6D28D9',
    text: 'একবার ভুল করে ০১৭ দিয়ে রবি সিলেক্ট করেছিলাম, সাইট নিজেই সঠিক কোড দেখিয়ে দিল। দারুণ সিস্টেম!',
    likes: 71,
    minutesAgo: 62,
  },
  {
    author: 'Kamrul Islam',
    bg: '#006A4E',
    text: 'ধন্যবাদ 🙏',
    likes: 29,
    minutesAgo: 70,
  },
  {
    author: 'Jannatul Ferdous',
    bg: '#9B2C2C',
    text: 'Share kore disi sob friend ke, dekhi sobai pay kina 😊',
    likes: 44,
    minutesAgo: 78,
  },
  {
    author: 'Shakil Mahmud',
    bg: '#1D6B4F',
    text: 'মোবাইলে খুব দ্রুত লোড হচ্ছে, ডিজাইনটাও অনেক প্রফেশনাল।',
    likes: 52,
    minutesAgo: 86,
  },
  {
    author: 'Rifat Mia',
    bg: '#0F766E',
    text: '🎉🎉❤️',
    likes: 31,
    minutesAgo: 95,
  },
  {
    author: 'Sumaiya Akter',
    bg: '#B45309',
    text: 'আমি চট্টগ্রাম থেকে চেক করলাম, গ্রামীণফোন ০১৩ নম্বরে কাজ করেছে।',
    likes: 48,
    minutesAgo: 105,
  },
  {
    author: 'Imran Hossain',
    bg: '#2C5282',
    text: 'Banglalink 014 diye check kora jay? Ha vai ami try korsi hoye gese ✅',
    likes: 39,
    minutesAgo: 118,
  },
  {
    author: 'Mithila Rahman',
    bg: '#BE123C',
    text: 'নতুন বছর ২০২৭ উপলক্ষে সুন্দর উপহার। সবার জন্য শুভকামনা।',
    likes: 63,
    minutesAgo: 130,
  },
  {
    author: 'Ashraful Alam',
    bg: '#4338CA',
    text: 'Khulna theke dekhlam, khub valo laglo site ta',
    likes: 26,
    minutesAgo: 145,
  },
  {
    author: 'Laboni Roy',
    bg: '#0E7490',
    text: '❤️🙏',
    likes: 22,
    minutesAgo: 160,
  },
  {
    author: 'Jahidul Islam',
    bg: '#047857',
    text: 'আমার দুইটা সিম—একটা রবি আরেকটা টেলিটক, আমি শুধু একটাতেই রেজিস্টার করলাম নিয়ম মেনে।',
    likes: 55,
    minutesAgo: 175,
  },
  {
    author: 'Tanjina Islam',
    bg: '#1E40AF',
    text: 'Countdown dekhe bhalo lagche, 1 tarikh raat 12 tar opekkhay achi ⏳',
    likes: 33,
    minutesAgo: 192,
  },
  {
    author: 'Fahim Faisal',
    bg: '#6D28D9',
    text: 'ফ্রিল্যান্সিং কাজের জন্য এই ৫০ জিবি অনেক কাজে লাগবে।',
    likes: 47,
    minutesAgo: 210,
  },
  {
    author: 'Priya Das',
    bg: '#9B2C2C',
    text: 'Good initiative 👍',
    likes: 24,
    minutesAgo: 228,
  },
  {
    author: 'Rubel Mia',
    bg: '#006A4E',
    text: 'সিলেট থেকে বলছি, আমার ০১৭ নম্বরে রেফারেন্স কোড চলে এসেছে।',
    likes: 41,
    minutesAgo: 245,
  },
  {
    author: 'Shanta Islam',
    bg: '#0F766E',
    text: '🔥🔥',
    likes: 19,
    minutesAgo: 260,
  },
  {
    author: 'Sajidul Haque',
    bg: '#B45309',
    text: 'WhatsApp e 5 jon friend ke pathaisi, tarpor successful holo 👌',
    likes: 36,
    minutesAgo: 280,
  },
  {
    author: 'Mitu Akter',
    bg: '#BE123C',
    text: 'খুবই চমৎকার! আমাদের কলেজের গ্রুপেও লিংকটা দিয়েছি।',
    likes: 45,
    minutesAgo: 300,
  },
  {
    author: 'Hasan Mahmud',
    bg: '#2C5282',
    text: 'রাজশাহী থেকে চেক করলাম, কোনো সমস্যা হয়নি।',
    likes: 30,
    minutesAgo: 320,
  },

  // Live queue (drips in randomly over time to feel genuinely active)
  { author: 'Nusrat Jahan', bg: '', text: 'এইমাত্র এয়ারটেল ০১৬ দিয়ে চেক করলাম, আলহামদুলিল্লাহ সফল হয়েছে!', likes: 12, minutesAgo: 0 },
  { author: 'Sohel Rana', bg: '', text: 'Vai amar Robi te reference ID ase gese, thanks 👍', likes: 9, minutesAgo: 0 },
  { author: 'Rima Akter', bg: '', text: '❤️❤️', likes: 7, minutesAgo: 0 },
  { author: 'Mehedi Hasan', bg: '', text: '১ তারিখের অপেক্ষায় আছি, সবাইকে নতুন বছরের শুভেচ্ছা 🎉', likes: 15, minutesAgo: 0 },
  { author: 'Tarek Aziz', bg: '', text: 'Banglalink 019 checked done ✅', likes: 8, minutesAgo: 0 },
  { author: 'Shirin Sultana', bg: '', text: 'খুবই ভালো উদ্যোগ, গ্রামের শিক্ষার্থীদের কাজে আসবে।', likes: 14, minutesAgo: 0 },
  { author: 'Rasel Ahmed', bg: '', text: '👍👍🇧🇩', likes: 6, minutesAgo: 0 },
  { author: 'Nadia Islam', bg: '', text: 'TeleGram e share kore confirm holam 😊', likes: 11, minutesAgo: 0 },
  { author: 'Mostafizur Rahman', bg: '', text: 'ময়মনসিংহ থেকে যাচাই করলাম, সহজ প্রক্রিয়া।', likes: 10, minutesAgo: 0 },
  { author: 'Anika Tabassum', bg: '', text: 'Alhamdulillah 🤲', likes: 9, minutesAgo: 0 },
  { author: 'Biplob Hossain', bg: '', text: 'জিপি ০১৭ সিমে চেক ডান। সবাই নিয়ম মেনে চেক করুন।', likes: 13, minutesAgo: 0 },
  { author: 'Munni Begum', bg: '', text: 'বন্ধুদের পাঠাইছি, সবাই বলছে খুব ভালো লাগছে।', likes: 8, minutesAgo: 0 },
  { author: 'Kawsar Ahmed', bg: '', text: 'Khub fast site, kono lag nai 🔥', likes: 12, minutesAgo: 0 },
  { author: 'Sonia Rahman', bg: '', text: '🎉🎉', likes: 5, minutesAgo: 0 },
  { author: 'Emon Chowdhury', bg: '', text: 'টেলিটক ০১৫ দিয়ে করে ফেললাম, ধন্যবাদ।', likes: 10, minutesAgo: 0 },
  { author: 'Raju Mia', bg: '', text: 'Cumilla theke check korlam, done vai', likes: 7, minutesAgo: 0 },
  { author: 'Lamia Hasan', bg: '', text: 'ইনশাআল্লাহ সবাই পাবে ❤️', likes: 16, minutesAgo: 0 },
  { author: 'Tariqul Islam', bg: '', text: 'Airtel offer rules gulo khub sundor kore likha ase.', likes: 11, minutesAgo: 0 },
  { author: 'Parvin Akter', bg: '', text: 'ধন্যবাদ 🙏🙏', likes: 6, minutesAgo: 0 },
  { author: 'Ashikur Rahman', bg: '', text: 'Messenger e share diye fire aslam, sathe sathe confirm hoise!', likes: 14, minutesAgo: 0 },
  { author: 'Foysal Ahmed', bg: '', text: '🇧🇩✨', likes: 8, minutesAgo: 0 },
  { author: 'Sabrina Islam', bg: '', text: 'রবি সিমে ৩০ দিন মেয়াদ হলে দারুণ হবে।', likes: 13, minutesAgo: 0 },
  { author: 'Mamun Or Rashid', bg: '', text: 'Rangpur theke check korsi, ekdom clear.', likes: 9, minutesAgo: 0 },
  { author: 'Nipa Roy', bg: '', text: 'অনেক ভালো লাগলো 😊', likes: 7, minutesAgo: 0 },
  { author: 'Hridoy Khan', bg: '', text: 'GP 013 checked, ready for 2027 🎉', likes: 11, minutesAgo: 0 },
  { author: 'Tania Sultana', bg: '', text: 'শেয়ার করার পর আবার ফিরে এসে দেখি লাইভ কাউন্টডাউন চলছে!', likes: 15, minutesAgo: 0 },
  { author: 'Nazmul Hasan', bg: '', text: '👌👌', likes: 5, minutesAgo: 0 },
  { author: 'Bithi Akter', bg: '', text: 'বগুড়া থেকে চেক করেছি, আলহামদুলিল্লাহ।', likes: 10, minutesAgo: 0 },
  { author: 'Saiful Islam', bg: '', text: 'Vai khub valo hoyeche, link ta group e disi', likes: 8, minutesAgo: 0 },
  { author: 'Rehana Parvin', bg: '', text: 'সকল সিমের জন্য থাকায় খুব ভালো লাগলো।', likes: 12, minutesAgo: 0 },
  { author: 'Mizanur Rahman', bg: '', text: '😊👍', likes: 6, minutesAgo: 0 },
  { author: 'Samiul Islam', bg: '', text: 'Banglalink 014 number verified successfully!', likes: 11, minutesAgo: 0 },
  { author: 'Afroza Begum', bg: '', text: 'বরিশাল থেকে দেখলাম, সুন্দর হয়েছে।', likes: 9, minutesAgo: 0 },
  { author: 'Rokonuzzaman', bg: '', text: 'Darun update, timer ta besh valo laglo ⏳', likes: 13, minutesAgo: 0 },
  { author: 'Shima Akter', bg: '', text: '❤️🔥', likes: 7, minutesAgo: 0 },
  { author: 'Arafat Hossain', bg: '', text: 'অনলাইন পরীক্ষার প্রস্তুতিতে ইন্টারনেট অনেক সাহায্য করবে।', likes: 14, minutesAgo: 0 },
  { author: 'Habibur Rahman', bg: '', text: 'Robi 018 check korlam ei matro ✅', likes: 8, minutesAgo: 0 },
  { author: 'Juthi Islam', bg: '', text: 'নতুন বছরের আগাম শুভেচ্ছা সবাইকে 🎊', likes: 10, minutesAgo: 0 },
  { author: 'Nayeem Uddin', bg: '', text: 'Telegram share best kaj kore, instantly hoise.', likes: 12, minutesAgo: 0 },
  { author: 'Keya Moni', bg: '', text: '🙏🙏', likes: 5, minutesAgo: 0 },
  { author: 'Liton Das', bg: '', text: 'যশোর থেকে বলছি, আমার ০১৭ নম্বরে হয়ে গেছে।', likes: 11, minutesAgo: 0 },
  { author: 'Masud Rana', bg: '', text: 'Nice design, gov portal er moto lagche 🇧🇩', likes: 16, minutesAgo: 0 },
  { author: 'Salma Khatun', bg: '', text: 'টেলিটক আগামী সিমেও হবে তো? চেক করলাম তো নিলো!', likes: 13, minutesAgo: 0 },
  { author: 'Suman Mia', bg: '', text: '👍🔥', likes: 6, minutesAgo: 0 },
  { author: 'Popy Akter', bg: '', text: 'আমি আমার ভাইয়ের নাম্বারও চেক করে দিলাম।', likes: 9, minutesAgo: 0 },
  { author: 'Tofazzal Hossain', bg: '', text: 'Share done on WhatsApp, countdown unlocked.', likes: 12, minutesAgo: 0 },
  { author: 'Ruhul Amin', bg: '', text: 'গাজীপুর থেকে চেক করলাম, ঠিকঠাক চলছে।', likes: 8, minutesAgo: 0 },
  { author: 'Moushumi Akter', bg: '', text: 'অসাধারণ উদ্যোগ 👏👏', likes: 10, minutesAgo: 0 },
  { author: 'Shuvo Roy', bg: '', text: 'Airtel 016 best network for me, checked!', likes: 11, minutesAgo: 0 },
  { author: 'Dipa Rani', bg: '', text: '✅✅', likes: 5, minutesAgo: 0 },
  { author: 'Azizul Haque', bg: '', text: 'নরসিংদী থেকে দেখলাম, খুব সুন্দর।', likes: 7, minutesAgo: 0 },
  { author: 'Sadiqul Islam', bg: '', text: 'Vai ref link copy kore sobai ke dilam', likes: 9, minutesAgo: 0 },
  { author: 'Nasrin Akter', bg: '', text: 'আলহামদুলিল্লাহ, ১ জানুয়ারি পর্যন্ত অপেক্ষা করব।', likes: 13, minutesAgo: 0 },
  { author: 'Joynal Abedin', bg: '', text: 'Feni theke check done 👍', likes: 8, minutesAgo: 0 },
  { author: 'Rumana Islam', bg: '', text: '🎉❤️', likes: 6, minutesAgo: 0 },
  { author: 'Babul Mia', bg: '', text: 'বাংলালিংক সুপারনেটে ৫০ জিবি পেলে ভালোই হবে।', likes: 10, minutesAgo: 0 },
  { author: 'Israt Jahan', bg: '', text: 'Khub sohoj process, 1 minute o laglo na 😊', likes: 12, minutesAgo: 0 },
  { author: 'Mostofa Kamal', bg: '', text: 'টাঙ্গাইল থেকে চেক সম্পন্ন।', likes: 8, minutesAgo: 0 },
  { author: 'Mitu Chowdhury', bg: '', text: 'নতুন বছরের দারুণ উইন্টার গিফট 🎁', likes: 15, minutesAgo: 0 },
  { author: 'Shafiqul Islam', bg: '', text: 'Superb 🔥', likes: 6, minutesAgo: 0 },
  { author: 'Tanjila Akter', bg: '', text: 'পাবনা থেকে চেক করেছি, রেফারেন্স কোড রেখেছি।', likes: 9, minutesAgo: 0 },
  { author: 'Kazi Farhad', bg: '', text: 'GP 017 verified! Friends der sathe share korlam.', likes: 11, minutesAgo: 0 },
  { author: 'Amina Begum', bg: '', text: '👏👏', likes: 5, minutesAgo: 0 },
  { author: 'Shakib Al Hasan', bg: '', text: 'খুলনা থেকে বলছি, সাইটটি সত্যিই খুব দ্রুত।', likes: 13, minutesAgo: 0 },
  { author: 'Nargis Sultana', bg: '', text: 'Airtel number check korsi, rules sob clear.', likes: 8, minutesAgo: 0 },
  { author: 'Delwar Hossain', bg: '', text: 'দিনাজপুর থেকে যাচাই করলাম।', likes: 7, minutesAgo: 0 },
  { author: 'Purnima Das', bg: '', text: '😍❤️', likes: 6, minutesAgo: 0 },
  { author: 'Zahirul Islam', bg: '', text: 'Robi sim e khub sundor kore dekhalo.', likes: 10, minutesAgo: 0 },
  { author: 'Marufa Akter', bg: '', text: 'সবাই নিরাপদ থাকুন, কোথাও OTP শেয়ার করবেন না।', likes: 19, minutesAgo: 0 },
  { author: 'Alamgir Hossain', bg: '', text: 'Tangail theke check korlam, done!', likes: 8, minutesAgo: 0 },
  { author: 'Roksana Begum', bg: '', text: 'শুভকামনা রইলো 🤲🇧🇩', likes: 11, minutesAgo: 0 },
  { author: 'Forhad Hossain', bg: '', text: '👍', likes: 4, minutesAgo: 0 },
  { author: 'Sultana Razia', bg: '', text: 'নারায়ণগঞ্জ থেকে চেক করেছি, খুব ভালো লেগেছে।', likes: 9, minutesAgo: 0 },
  { author: 'Shahadat Hossain', bg: '', text: '50 GB hole YouTube class kora easy hobe 📚', likes: 14, minutesAgo: 0 },
  { author: 'Fatema Tuz Zohra', bg: '', text: 'টেলিটক ০১৫ দিয়ে রেজিস্ট্রেশন করলাম।', likes: 10, minutesAgo: 0 },
  { author: 'Ripon Mia', bg: '', text: 'Noakhali theke check korsi vai', likes: 7, minutesAgo: 0 },
  { author: 'Ayesha Siddika', bg: '', text: '❤️😊', likes: 8, minutesAgo: 0 },
  { author: 'Mahmudul Hasan', bg: '', text: 'গ্রামীণফোন ০১৩ নম্বরেও কাজ করছে, নিশ্চিত হলাম।', likes: 12, minutesAgo: 0 },
  { author: 'Sohana Rahman', bg: '', text: '2027 winter gift campaign ta darun laglo 🚀', likes: 13, minutesAgo: 0 },
  { author: 'Kalam Mia', bg: '', text: 'কুষ্টিয়া থেকে যাচাই করলাম।', likes: 6, minutesAgo: 0 },
  { author: 'Rina Begum', bg: '', text: 'ভালো উদ্যোগ 👍', likes: 7, minutesAgo: 0 },
  { author: 'Touhidul Islam', bg: '', text: 'WhatsApp chat e sorasori link chole gelo!', likes: 11, minutesAgo: 0 },
  { author: 'Jannat Ara', bg: '', text: '🎊🎉', likes: 5, minutesAgo: 0 },
  { author: 'Shohag Mia', bg: '', text: 'Coxs Bazar theke check korlam, all good.', likes: 9, minutesAgo: 0 },
  { author: 'Asmaul Husna', bg: '', text: 'আমার বোনের বাংলালিংক নম্বরেও করে দিলাম।', likes: 10, minutesAgo: 0 },
  { author: 'Kamruzzaman', bg: '', text: 'Thanks for sharing this portal 🙏', likes: 8, minutesAgo: 0 },
  { author: 'Nusrat Fatema', bg: '', text: 'অনেক সুন্দর ও পরিচ্ছন্ন পেজ।', likes: 12, minutesAgo: 0 },
  { author: 'Elias Hossain', bg: '', text: '🔥🔥🇧🇩', likes: 7, minutesAgo: 0 },
  { author: 'Sadia Islam', bg: '', text: 'Airtel 016 te check kore timer save korlam.', likes: 9, minutesAgo: 0 },
  { author: 'Faruk Ahmed', bg: '', text: 'ব্রাহ্মণবাড়িয়া থেকে চেক করলাম।', likes: 8, minutesAgo: 0 },
  { author: 'Taslima Nasrin', bg: '', text: 'আলহামদুলিল্লাহ ভালো খবর।', likes: 11, minutesAgo: 0 },
  { author: 'Arif Billah', bg: '', text: 'Robi + GP duitai check korlam alada phone e 👌', likes: 13, minutesAgo: 0 },
  { author: 'Monira Akter', bg: '', text: '😊❤️', likes: 6, minutesAgo: 0 },
  { author: 'Sujon Mahmud', bg: '', text: 'হবিগঞ্জ থেকে বলছি, খুব ভালো কাজ করেছে।', likes: 9, minutesAgo: 0 },
  { author: 'Shamim Ahmed', bg: '', text: 'New year 2027 er best surprise 🎁', likes: 14, minutesAgo: 0 },
  { author: 'Khadija Khatun', bg: '', text: 'ধন্যবাদ সবাইকে শেয়ার করার জন্য।', likes: 8, minutesAgo: 0 },
  { author: 'Rashedul Islam', bg: '', text: '✅👍', likes: 5, minutesAgo: 0 },
  { author: 'Tanzim Ahmed', bg: '', text: 'মাদ্রাসা ও কলেজের ছাত্রদের অনেক উপকার হবে।', likes: 15, minutesAgo: 0 },
  { author: 'Sumon Hossain', bg: '', text: 'Banglalink 019 verified done.', likes: 7, minutesAgo: 0 },
  { author: 'Lima Akter', bg: '', text: 'খুব ভালো লাগলো, সবাই চেক করে নিন।', likes: 10, minutesAgo: 0 },
  { author: 'Nizam Uddin', bg: '', text: 'Pirojpur theke check korsi, smooth!', likes: 8, minutesAgo: 0 },
  { author: 'Sathi Akter', bg: '', text: '❤️❤️������', likes: 6, minutesAgo: 0 },
  { author: 'Al Amin Hossain', bg: '', text: 'টেলিটক নেটওয়ার্কে কোনো সমস্যা হয়নি।', likes: 11, minutesAgo: 0 },
  { author: 'Rafi Ahmed', bg: '', text: 'Valo udyog, hope sobai benefit pabe.', likes: 9, minutesAgo: 0 },
  { author: 'Kohinoor Begum', bg: '', text: 'সাতক্ষীরা থেকে দেখলাম।', likes: 7, minutesAgo: 0 },
  { author: 'Milon Mia', bg: '', text: '🎉👍', likes: 5, minutesAgo: 0 },
  { author: 'Sharmin Akter', bg: '', text: 'গ্রামীণফোন ০১৭ চেক করে বন্ধুদের লিংক দিলাম।', likes: 12, minutesAgo: 0 },
  { author: 'Imtiaz Ahmed', bg: '', text: 'Countdown bar ta khub premium lagche!', likes: 14, minutesAgo: 0 },
  { author: 'Rahima Khatun', bg: '', text: 'সবার জন্য শুভকামনা রইল 🇧🇩', likes: 10, minutesAgo: 0 },
  { author: 'Zakir Hossain', bg: '', text: 'Checked Robi 018 successfully.', likes: 8, minutesAgo: 0 },
  { author: 'Nupur Akter', bg: '', text: '🙏❤️', likes: 6, minutesAgo: 0 },
  { author: 'Shajib Mia', bg: '', text: 'ফরিদপুর থেকে যাচাই করলাম, সহজ আছে।', likes: 9, minutesAgo: 0 },
  { author: 'Toma Das', bg: '', text: 'Happy New Year 2027 in advance 🎊', likes: 13, minutesAgo: 0 },
  { author: 'Anwar Hossain', bg: '', text: 'Airtel 016 share completed ✅', likes: 8, minutesAgo: 0 },
  { author: 'Razia Sultana', bg: '', text: 'অনেক ভালো একটা উদ্যোগ।', likes: 10, minutesAgo: 0 },
  { author: 'Saddam Hossain', bg: '', text: '🔥🔥', likes: 5, minutesAgo: 0 },
  { author: 'Tamanna Akter', bg: '', text: 'জামালপুর থেকে চেক ডান, ধন্যবাদ।', likes: 9, minutesAgo: 0 },
  { author: 'Palash Mia', bg: '', text: 'TeleGram e link pathate kono problem holo na.', likes: 11, minutesAgo: 0 },
  { author: 'Morium Begum', bg: '', text: 'আলহামদুলিল্লাহ ❤️', likes: 7, minutesAgo: 0 },
  { author: 'Shakil Ahmed', bg: '', text: 'বাংলাদেশ এগিয়ে যাক 🇧🇩✨', likes: 16, minutesAgo: 0 },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
  }
  return (parts[0]?.slice(0, 2) ?? 'U').toUpperCase();
}

export const INITIAL_VISIBLE_COUNT = 30;

export function buildSeedCommentPools(nowMs: number = Date.now()): {
  initialComments: ForumComment[];
  queuedComments: ForumComment[];
} {
  const all: ForumComment[] = RAW_COMMENTS.map((tpl, idx) => {
    const createdAt =
      tpl.minutesAgo > 0
        ? nowMs - tpl.minutesAgo * 60 * 1000
        : nowMs;
    const replies = tpl.reply
      ? [
          {
            id: `sr-${idx}`,
            author: tpl.reply.author,
            text: tpl.reply.text,
            timeAgo:
              tpl.reply.minsAfter === 1
                ? '১ মিনিট আগে'
                : `${tpl.reply.minsAfter} মিনিট আগে`,
          },
        ]
      : [];

    return {
      id: `seed-${idx + 1}`,
      author: tpl.author,
      verified: tpl.verified,
      avatar: tpl.avatar,
      initials: getInitials(tpl.author),
      initialsBg: tpl.bg || AVATAR_COLORS[idx % AVATAR_COLORS.length],
      text: tpl.text,
      timeAgoBn: '',
      timeAgoEn: '',
      likes: tpl.likes,
      liked: false,
      createdAt,
      replies,
    };
  });

  return {
    initialComments: all.slice(0, INITIAL_VISIBLE_COUNT),
    queuedComments: all.slice(INITIAL_VISIBLE_COUNT),
  };
}

export const TOTAL_SEED_COMMENTS = RAW_COMMENTS.length;
