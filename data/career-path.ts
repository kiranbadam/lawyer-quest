export interface CareerStage {
  id: number;
  name: string;
  emoji: string;
  ageRange: string;
  description: string;
  details: string;
  tips: string[];
}

export const careerStages: CareerStage[] = [
  {
    id: 1,
    name: "Middle School Explorer",
    emoji: "🔍",
    ageRange: "11-14",
    description: "Start building your foundation! This is where your legal journey begins.",
    details: "Middle school is the perfect time to develop the skills lawyers need: reading, writing, critical thinking, and public speaking. Join debate club, student government, or mock trial!",
    tips: [
      "Join your school's debate team or mock trial club",
      "Read books about famous court cases and legal heroes",
      "Practice persuasive writing in English class",
      "Watch age-appropriate legal documentaries",
      "Start a journal to practice clear thinking and writing",
    ],
  },
  {
    id: 2,
    name: "High School Advocate",
    emoji: "📢",
    ageRange: "14-18",
    description: "Build leadership skills and explore your interests in justice.",
    details: "High school is when you can start seriously preparing. Take challenging courses, especially in English, History, and Government. Participate in speech & debate competitions and explore volunteer opportunities.",
    tips: [
      "Take AP Government, AP History, and AP English",
      "Compete in speech & debate or Model UN",
      "Volunteer at legal aid organizations",
      "Aim for strong grades — law schools care about your overall GPA",
      "Start learning about different types of law that interest you",
    ],
  },
  {
    id: 3,
    name: "College Scholar",
    emoji: "🎓",
    ageRange: "18-22",
    description: "Earn your bachelor's degree — any major can lead to law school!",
    details: "There's no required 'pre-law' major. Political science, English, history, philosophy, and even STEM degrees are great choices. What matters most is developing strong analytical and writing skills.",
    tips: [
      "Choose a major you're passionate about (any major works!)",
      "Take courses in writing, logic, and public speaking",
      "Join pre-law societies and moot court teams",
      "Get internships at law firms, courts, or legal nonprofits",
      "Prepare for and take the LSAT in your junior or senior year",
    ],
  },
  {
    id: 4,
    name: "Law Student",
    emoji: "📚",
    ageRange: "22-25",
    description: "Three intense years of legal education — this is where it gets real!",
    details: "Law school (earning your J.D.) is three years of intensive study. First year ('1L') covers foundational courses like Contracts, Torts, and Constitutional Law. Second and third years let you specialize.",
    tips: [
      "First year is the hardest — study groups help!",
      "Join law review or a legal clinic for hands-on experience",
      "Do summer internships at firms, courts, or public interest orgs",
      "Choose electives that match your career interests",
      "Start networking — your classmates are your future colleagues",
    ],
  },
  {
    id: 5,
    name: "Bar Exam & New Lawyer",
    emoji: "⚖️",
    ageRange: "25-27",
    description: "Pass the bar exam and begin your legal career!",
    details: "After law school, you must pass your state's bar exam — a grueling 2-3 day test. Once you pass, you're officially a licensed attorney! Most new lawyers start as associates at firms or in government positions.",
    tips: [
      "Take a bar prep course (most people study 8-10 hours/day for 2-3 months)",
      "Don't panic — the vast majority of prepared students pass",
      "Consider clerkships with judges for incredible learning experiences",
      "Be open to different practice areas early in your career",
      "Find a mentor — experienced lawyers love to guide newcomers",
    ],
  },
  {
    id: 6,
    name: "Experienced Attorney",
    emoji: "💼",
    ageRange: "27-40+",
    description: "Build expertise, take on bigger cases, and develop your reputation.",
    details: "With experience, lawyers specialize and take on more complex cases. Some become partners at firms, others move to government roles, academia, or start their own practices. This is where you find your niche.",
    tips: [
      "Develop a specialty that you're passionate about",
      "Do pro bono work to give back to your community",
      "Consider teaching, writing, or speaking about your expertise",
      "Build relationships with other professionals in your field",
      "Stay current with changes in the law through continuing education",
    ],
  },
  {
    id: 7,
    name: "Partner, Judge, or Leader",
    emoji: "🌟",
    ageRange: "40+",
    description: "Reach the pinnacle of legal practice and shape the future of law.",
    details: "The most experienced lawyers may become partners at prestigious firms, be appointed or elected as judges, lead government agencies, or become professors shaping the next generation. Some even run for office!",
    tips: [
      "Consider the bench — becoming a judge is one of law's highest honors",
      "Mentor young lawyers and help diversify the profession",
      "Get involved in bar associations and legal reform efforts",
      "Write articles or books sharing your expertise",
      "Remember why you started — keep fighting for justice",
    ],
  },
];

export interface LegalSpecialty {
  id: number;
  name: string;
  emoji: string;
  description: string;
  dayInLife: string;
  salary: string;
}

export const legalSpecialties: LegalSpecialty[] = [
  {
    id: 1,
    name: "Criminal Law",
    emoji: "🔍",
    description: "Defend the accused or prosecute crimes on behalf of the government.",
    dayInLife: "Meeting with clients, reviewing evidence, arguing in court, negotiating plea deals, and preparing for trials.",
    salary: "$60K-$200K+",
  },
  {
    id: 2,
    name: "Civil Rights Law",
    emoji: "✊",
    description: "Fight for equality and protect people's constitutional rights.",
    dayInLife: "Researching discrimination cases, filing lawsuits against institutions, arguing constitutional issues, and advocating for policy changes.",
    salary: "$50K-$150K+",
  },
  {
    id: 3,
    name: "Environmental Law",
    emoji: "🌍",
    description: "Protect the planet through legal action and environmental policy.",
    dayInLife: "Reviewing environmental regulations, representing conservation groups, challenging polluters, and drafting environmental policies.",
    salary: "$55K-$160K+",
  },
  {
    id: 4,
    name: "Family Law",
    emoji: "👨‍👩‍👧‍👦",
    description: "Help families through divorce, custody, adoption, and other family matters.",
    dayInLife: "Mediating between parents, filing custody papers, handling adoptions, protecting children's interests, and negotiating settlements.",
    salary: "$55K-$130K+",
  },
  {
    id: 5,
    name: "Corporate Law",
    emoji: "🏢",
    description: "Advise businesses on legal matters, mergers, and contracts.",
    dayInLife: "Drafting contracts, advising on mergers and acquisitions, ensuring regulatory compliance, and protecting intellectual property.",
    salary: "$80K-$300K+",
  },
  {
    id: 6,
    name: "Immigration Law",
    emoji: "🌐",
    description: "Help people navigate the immigration system and fight for their rights.",
    dayInLife: "Filing visa applications, representing clients in immigration court, helping with citizenship applications, and fighting deportation cases.",
    salary: "$50K-$140K+",
  },
  {
    id: 7,
    name: "Technology Law",
    emoji: "💻",
    description: "Navigate the cutting edge of law where technology meets legal rights.",
    dayInLife: "Advising tech companies on privacy laws, handling data breach cases, protecting intellectual property, and navigating AI regulations.",
    salary: "$80K-$250K+",
  },
];
