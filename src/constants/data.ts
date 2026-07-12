export interface Program {
  id: string;
  title: string;
  desc: string;
  extendedDesc: string;
  image: string;
  ageGroup: string;
  lessons: string;
  syllabus: string[];
}

export interface Testimonial {
  name: string;
  location: string;
  stars: number;
  feedback: string;
  initials: string;
}

export interface Tutor {
  name: string;
  role: string;
  bio: string;
  image: string;
  credentials: string[];
  initials: string;
}

export const PROGRAMS: Program[] = [
  {
    id: "hifz",
    title: "Hifz (Quran Memorization)",
    desc: "Full memorization of the Holy Quran under certified Hafiz tutors. Structured, tracked, and paced for each student.",
    extendedDesc: "A sacred journey designed for students wishing to memorize the entire Quran or select chapters. Under the kind guidance of certified Hafiz instructors holding high chains of transmission, your child will progress through a customized, structured memorization plan that includes daily recitation, systematic reviews (Muraja'ah), and spiritual motivation.",
    image: "https://images.unsplash.com/photo-1609599006353-e629f1d00f18?auto=format&fit=crop&q=80&w=800",
    ageGroup: "Ages 6+ & Adults",
    lessons: "3-5 Sessions / Week Recommended",
    syllabus: [
      "Personalized level assessment and target timeline",
      "Interactive memorization of new verses with flawless Tajweed",
      "Daily revision of the most recently memorized portions (Sabaqi)",
      "Systematic revision of older memorized chapters (Manzil)",
      "Spiritual connection and understanding of general verse messages"
    ]
  },
  {
    id: "nazra",
    title: "Nazra (Quran Reading)",
    desc: "Learn to read the Quran with proper Tajweed from the very first letter to fluent recitation.",
    extendedDesc: "The foundational roadmap for children and beginners starting their Quranic reading journey. We introduce letters and vocalizations step-by-step using interactive methods that build immense reading confidence. From simple letters to full word connections, students build absolute fluency before commencing complete recitation.",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=800",
    ageGroup: "Ages 4+ & Beginners",
    lessons: "2-3 Sessions / Week Recommended",
    syllabus: [
      "Single letter articulation points (Makharij)",
      "Compound letters, connection formulas, and shapes",
      "Short vowels (Harakat) and long vowels (Madd)",
      "Silent letters, Shaddah, and Tanween rules visually",
      "Fluent reading of complete sentences directly from the Mushaf"
    ]
  },
  {
    id: "tajweed",
    title: "Quran with Tajweed",
    desc: "Deep Tajweed rules for students who can read but want to perfect their recitation with accurate pronunciation.",
    extendedDesc: "Perfect for students who can read Arabic letters but wish to elevate their recitation to follow the exact classical rules of Tajweed. Instructors from leading Islamic institutions break down vocal rules, characteristics of letters, and lengthening types in an interactive, practical manner that helps you recite beautifully and spiritually.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
    ageGroup: "Ages 8+ & Adults",
    lessons: "2-3 Sessions / Week Recommended",
    syllabus: [
      "In-depth articulation rules (Makharij al-Huroof)",
      "Characteristics of individual letters (Sifaat)",
      "Practical rules of Noon and Meem Sakinah",
      "Lengthening types (Madd) and duration parameters",
      "Rules of stopping and starting recitation (Waqf and Ibtida)"
    ]
  },
  {
    id: "duas-surahs",
    title: "Memorization of Duas & Surahs",
    desc: "Essential daily Duas and short Surahs for children and beginners — practical Islamic foundation.",
    extendedDesc: "A deeply practical program designed to embed daily Islamic habits and prayers into young hearts. Children and beginners learn the essential supplications used from waking up to sleeping, alongside the final chapters of the Quran, cultivating a strong and loving Islamic lifestyle.",
    image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800",
    ageGroup: "Ages 5+ & Children",
    lessons: "2 Sessions / Week Recommended",
    syllabus: [
      "Daily supplications (Duas for eating, sleeping, parents, traveling)",
      "Memorization of Surah al-Fatihah and Juz Amma (short Surahs)",
      "The spiritual meaning and context behind each Dua",
      "Applying daily Adab (Islamic manners) kindly",
      "Proper vocal pronunciation of prayers"
    ]
  },
  {
    id: "islamiat",
    title: "Basic Islamiat",
    desc: "Pillars of Islam, Islamic history, prayer, and everyday fiqh — taught in a simple, age-appropriate, engaging way.",
    extendedDesc: "Nurture your child's moral and spiritual foundation. This engaging curriculum covers the beautiful pillars of our faith, stories of the Prophets, rules of purification, step-by-step prayer training, and Islamic etiquette (Akhlaq), helping them thrive as confident Muslims in a modern society.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    ageGroup: "Ages 5-15 Recommended",
    lessons: "1-2 Sessions / Week",
    syllabus: [
      "The Five Pillars of Islam and Six Articles of Faith",
      "Step-by-step practical training on Wudu and Salah (Prayer)",
      "Inspiring stories of the Prophets and early companions (Sahabah)",
      "Core Islamic values: Honesty, kindness, respecting parents & neighbors",
      "Answering everyday life questions gracefully"
    ]
  },
  {
    id: "arabic-beginner",
    title: "Arabic Language — Beginner Level",
    desc: "Introduction to Arabic letters, words, and simple sentences for complete beginners.",
    extendedDesc: "An exciting, interactive introduction to standard Arabic, the language of the Quran. Tailored for absolute beginners, this program focuses on acquiring natural conversational vocabulary, basic grammar building blocks, spelling, and direct sentence construction through visual materials.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    ageGroup: "All Ages",
    lessons: "2-3 Sessions / Week",
    syllabus: [
      "Basic vocabulary: Greetings, family members, food, and objects",
      "Simple pronoun connections (I, You, He, She)",
      "Basic reading, writing, and spelling habits",
      "Building first complete nominal sentences",
      "Interactive audio conversation drills"
    ]
  },
  {
    id: "arabic-advanced",
    title: "Arabic Language — Intermediate & Advanced",
    desc: "Grammar, reading comprehension, and conversational Arabic for students ready to go deeper.",
    extendedDesc: "Designed for intermediate speakers wanting to unlock classical texts, poetry, and advanced Quranic linguistics. This program dives into the rich sciences of Arabic grammar (Nahw) and morphology (Sarf), alongside fluent conversational practice and reading comprehension.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    ageGroup: "Ages 12+ & Adults",
    lessons: "2-4 Sessions / Week",
    syllabus: [
      "Detailed syntax rules (Nahw - Arabic Grammar)",
      "Morphology and word derivation roots (Sarf)",
      "Reading classical and modern texts with comprehension",
      "Advanced essay writing and vocabulary expansion",
      "Live conversational debates and listening exercises"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah K.",
    location: "London, UK",
    stars: 5,
    feedback: "The 1-on-1 focus at NoorHub is unmatched. My 7-year-old went from struggling with letters to reciting short Surahs beautifully in just 3 months. The teacher is incredibly patient and warm.",
    initials: "SK"
  },
  {
    name: "Omar H.",
    location: "Texas, USA",
    stars: 5,
    feedback: "As a busy professional, finding flexible schedules was my priority. NoorHub provided high-quality Al-Azhar tutors available at my convenient times. My Tajweed has improved significantly.",
    initials: "OH"
  },
  {
    name: "Aisha M.",
    location: "Toronto, Canada",
    stars: 5,
    feedback: "We enrolled our two children in both Quran and Basic Islamiat. They absolutely love the gamified interactive methods. I highly recommend NoorHub Academy to any parent looking for authentic teachers.",
    initials: "AM"
  },
  {
    name: "Bilal A.",
    location: "Singapore",
    stars: 5,
    feedback: "The monthly progress reports are outstanding and keep us fully updated on our daughter's Hifz journey. The administrators are friendly and highly professional.",
    initials: "BA"
  }
];

export const TUTORS: Tutor[] = [
  {
    name: "Sheikh Ahmed Al-Masry",
    role: "Head of Quran Studies",
    bio: "Graduate of Al-Azhar University. Holds a high-level Sanad (unbroken chain of transmission) in Hafs and the Ten Recitations. Over 12 years of online and classroom tutoring experience.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
    credentials: [
      "B.A. in Islamic & Arabic Studies, Al-Azhar",
      "Ijazah in the Ten Qira'at",
      "12+ Years Teaching Globally"
    ],
    initials: "SAM"
  },
  {
    name: "Ustadha Fatima Hassan",
    role: "Head of Women & Children Programs",
    bio: "Distinguished Hafizah and graduate of Cairo University. Specializes in child pedagogy and interactive Quran reading, helping young learners and sisters build a profound love for the Holy Book.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600",
    credentials: [
      "Hafizah of the complete Quran",
      "Certified in Child Pedagogy",
      "8+ Years Experience"
    ],
    initials: "UFH"
  },
  {
    name: "Dr. Omar Khalil",
    role: "Head of Islamic Studies Department",
    bio: "PhD in Islamic Jurisprudence from Al-Azhar. Writer and lecturer dedicated to presenting the wisdom of Islamic history, ethics, and pillars to Western youth in an accessible, logical manner.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600",
    credentials: [
      "Ph.D. in Shariah & Fiqh, Al-Azhar",
      "Author of Multiple Islamic Textbooks",
      "Bilingual Educator"
    ],
    initials: "DOK"
  }
];
