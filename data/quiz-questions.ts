export type QuizCategory =
  | "Legal Terms"
  | "Constitutional Law"
  | "Famous Cases"
  | "Legal Career"
  | "Court Procedures"
  | "Fun Law Facts";

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: QuizCategory;
}

export const quizCategories: { name: QuizCategory; emoji: string; color: string }[] = [
  { name: "Legal Terms", emoji: "📚", color: "#4169E1" },
  { name: "Constitutional Law", emoji: "📜", color: "#D4AF37" },
  { name: "Famous Cases", emoji: "🏛️", color: "#E74C3C" },
  { name: "Legal Career", emoji: "🎓", color: "#2ECC71" },
  { name: "Court Procedures", emoji: "⚖️", color: "#9B59B6" },
  { name: "Fun Law Facts", emoji: "🎉", color: "#F39C12" },
];

export const quizQuestions: QuizQuestion[] = [
  // Legal Terms (6 questions)
  {
    id: 1,
    question: "What does 'habeas corpus' mean?",
    options: ["You shall have the body", "Guilty as charged", "Not guilty", "Order in the court"],
    correctAnswer: 0,
    explanation: "'Habeas corpus' is Latin for 'you shall have the body.' It's a legal right that protects people from being held in prison unlawfully.",
    category: "Legal Terms",
  },
  {
    id: 2,
    question: "What is a 'tort' in legal terms?",
    options: ["A type of cake", "A wrongful act leading to a civil lawsuit", "A criminal charge", "A type of contract"],
    correctAnswer: 1,
    explanation: "A tort is a wrongful act (other than a breach of contract) that results in injury to another person and leads to civil liability — not a delicious dessert!",
    category: "Legal Terms",
  },
  {
    id: 3,
    question: "What does 'voir dire' refer to?",
    options: ["A type of verdict", "The judge's opening statement", "Jury selection questioning", "A closing argument"],
    correctAnswer: 2,
    explanation: "'Voir dire' is the process where lawyers question potential jurors to decide who will serve on the jury. It comes from Old French meaning 'to speak the truth.'",
    category: "Legal Terms",
  },
  {
    id: 4,
    question: "What is a 'plaintiff'?",
    options: ["The judge in a trial", "The person being sued", "The person bringing a lawsuit", "A type of legal document"],
    correctAnswer: 2,
    explanation: "The plaintiff is the person or party who brings a case against another (the defendant) in a court of law.",
    category: "Legal Terms",
  },
  {
    id: 5,
    question: "What does 'pro bono' mean?",
    options: ["For the good of the public (free legal work)", "For profit", "Professional bonus", "Before the judge"],
    correctAnswer: 0,
    explanation: "'Pro bono' is short for 'pro bono publico' meaning 'for the public good.' Lawyers do pro bono work for free to help people who can't afford legal help.",
    category: "Legal Terms",
  },
  {
    id: 6,
    question: "What is a 'deposition'?",
    options: ["A bank deposit for bail", "Sworn testimony given outside of court", "The judge's final ruling", "A type of arrest"],
    correctAnswer: 1,
    explanation: "A deposition is sworn testimony given outside of court, usually in a lawyer's office. It's recorded and can be used as evidence at trial.",
    category: "Legal Terms",
  },
  // Constitutional Law (6 questions)
  {
    id: 7,
    question: "How many amendments are in the Bill of Rights?",
    options: ["5", "8", "10", "12"],
    correctAnswer: 2,
    explanation: "The Bill of Rights consists of the first 10 amendments to the Constitution, ratified in 1791. They protect fundamental rights like free speech and trial by jury.",
    category: "Constitutional Law",
  },
  {
    id: 8,
    question: "Which amendment abolished slavery?",
    options: ["12th Amendment", "13th Amendment", "14th Amendment", "15th Amendment"],
    correctAnswer: 1,
    explanation: "The 13th Amendment, ratified in 1865, abolished slavery and involuntary servitude throughout the United States.",
    category: "Constitutional Law",
  },
  {
    id: 9,
    question: "Which amendment gives you the right to remain silent?",
    options: ["First Amendment", "Fourth Amendment", "Fifth Amendment", "Sixth Amendment"],
    correctAnswer: 2,
    explanation: "The Fifth Amendment protects against self-incrimination — you don't have to testify against yourself. That's why people say 'I plead the Fifth!'",
    category: "Constitutional Law",
  },
  {
    id: 10,
    question: "What does the 19th Amendment guarantee?",
    options: ["Freedom of speech", "Right to bear arms", "Women's right to vote", "Freedom from slavery"],
    correctAnswer: 2,
    explanation: "The 19th Amendment, ratified in 1920, prohibits denying the right to vote based on sex. It was a landmark victory for the women's suffrage movement!",
    category: "Constitutional Law",
  },
  {
    id: 11,
    question: "How many justices serve on the U.S. Supreme Court?",
    options: ["7", "9", "11", "13"],
    correctAnswer: 1,
    explanation: "There are 9 Supreme Court justices: 1 Chief Justice and 8 Associate Justices. This number was set by Congress in 1869.",
    category: "Constitutional Law",
  },
  {
    id: 12,
    question: "Which branch of government interprets the Constitution?",
    options: ["Executive", "Legislative", "Judicial", "All three equally"],
    correctAnswer: 2,
    explanation: "The Judicial Branch, led by the Supreme Court, has the power of judicial review — it interprets the Constitution and can strike down laws that violate it.",
    category: "Constitutional Law",
  },
  // Famous Cases (6 questions)
  {
    id: 13,
    question: "Which case established the principle of 'judicial review'?",
    options: ["Roe v. Wade", "Marbury v. Madison", "Brown v. Board", "Plessy v. Ferguson"],
    correctAnswer: 1,
    explanation: "Marbury v. Madison (1803) established that the Supreme Court has the power to declare laws unconstitutional — one of the most important cases in history!",
    category: "Famous Cases",
  },
  {
    id: 14,
    question: "Brown v. Board of Education (1954) ruled that what was unconstitutional?",
    options: ["The death penalty", "School segregation", "Child labor", "Poll taxes"],
    correctAnswer: 1,
    explanation: "Brown v. Board declared that racially segregated schools were unconstitutional, overturning the 'separate but equal' doctrine and transforming civil rights.",
    category: "Famous Cases",
  },
  {
    id: 15,
    question: "Miranda v. Arizona established what right?",
    options: ["Right to a jury trial", "Right to be informed of your rights when arrested", "Right to a speedy trial", "Right to appeal"],
    correctAnswer: 1,
    explanation: "Miranda v. Arizona (1966) established that police must inform suspects of their rights (right to silence, right to a lawyer) before questioning — the famous 'Miranda Rights.'",
    category: "Famous Cases",
  },
  {
    id: 16,
    question: "Gideon v. Wainwright guaranteed what right?",
    options: ["Free speech", "Free lawyer for those who can't afford one", "Trial by jury", "The right to vote"],
    correctAnswer: 1,
    explanation: "Gideon v. Wainwright (1963) ruled that states must provide a free lawyer to anyone accused of a felony who can't afford one. Clarence Gideon wrote his appeal from prison by hand!",
    category: "Famous Cases",
  },
  {
    id: 17,
    question: "Which case was about students' free speech rights in school?",
    options: ["Tinker v. Des Moines", "Roe v. Wade", "Loving v. Virginia", "Obergefell v. Hodges"],
    correctAnswer: 0,
    explanation: "Tinker v. Des Moines (1969) ruled that students don't 'shed their constitutional rights at the schoolhouse gate' — wearing armbands to protest was protected speech!",
    category: "Famous Cases",
  },
  {
    id: 18,
    question: "What did the Loving v. Virginia case strike down?",
    options: ["Segregated buses", "Laws banning interracial marriage", "Poll taxes", "School prayer"],
    correctAnswer: 1,
    explanation: "Loving v. Virginia (1967) struck down laws banning interracial marriage. Richard and Mildred Loving fought for their right to be married across racial lines.",
    category: "Famous Cases",
  },
  // Legal Career (6 questions)
  {
    id: 19,
    question: "How many years of law school does it typically take to become a lawyer?",
    options: ["2 years", "3 years", "4 years", "5 years"],
    correctAnswer: 1,
    explanation: "Law school typically takes 3 years of full-time study after completing a 4-year college degree. Then you must pass the bar exam!",
    category: "Legal Career",
  },
  {
    id: 20,
    question: "What exam must you pass to become a licensed lawyer?",
    options: ["The LSAT", "The Bar Exam", "The MCAT", "The SAT"],
    correctAnswer: 1,
    explanation: "The Bar Exam is a grueling test (usually 2-3 days!) that tests your knowledge of law. Each state has its own bar exam. The LSAT is taken before law school.",
    category: "Legal Career",
  },
  {
    id: 21,
    question: "What degree do you earn in law school?",
    options: ["B.A. in Law", "M.D.", "Juris Doctor (J.D.)", "Ph.D. in Law"],
    correctAnswer: 2,
    explanation: "Law school graduates earn a Juris Doctor (J.D.) degree. 'Juris Doctor' is Latin for 'Doctor of Law.' It's a professional doctorate degree.",
    category: "Legal Career",
  },
  {
    id: 22,
    question: "What is a 'paralegal'?",
    options: ["A judge's assistant", "A legal professional who assists lawyers", "A police officer in court", "A retired lawyer"],
    correctAnswer: 1,
    explanation: "Paralegals assist lawyers with research, drafting documents, and case preparation. It's a great career that doesn't require law school!",
    category: "Legal Career",
  },
  {
    id: 23,
    question: "What does a public defender do?",
    options: ["Defends the government", "Represents defendants who can't afford a lawyer", "Prosecutes crimes", "Guards the courthouse"],
    correctAnswer: 1,
    explanation: "Public defenders are lawyers paid by the government to represent people accused of crimes who can't afford their own attorney. It's guaranteed by the Sixth Amendment!",
    category: "Legal Career",
  },
  {
    id: 24,
    question: "What is the LSAT?",
    options: ["A law school entrance exam", "A licensing exam for lawyers", "A court procedure", "A type of legal document"],
    correctAnswer: 0,
    explanation: "The LSAT (Law School Admission Test) is a standardized test that most law schools require for admission. It tests reading, reasoning, and analytical skills.",
    category: "Legal Career",
  },
  // Court Procedures (6 questions)
  {
    id: 25,
    question: "In a criminal trial, who has the 'burden of proof'?",
    options: ["The defendant", "The judge", "The prosecution", "The jury"],
    correctAnswer: 2,
    explanation: "The prosecution must prove the defendant is guilty 'beyond a reasonable doubt.' The defendant is presumed innocent until proven guilty!",
    category: "Court Procedures",
  },
  {
    id: 26,
    question: "What is a 'plea bargain'?",
    options: ["A discount on court fees", "An agreement where the defendant pleads guilty for a lesser sentence", "A request for a new judge", "A jury's decision"],
    correctAnswer: 1,
    explanation: "A plea bargain is when the defendant agrees to plead guilty to a lesser charge in exchange for a lighter sentence. About 90% of criminal cases are resolved this way!",
    category: "Court Procedures",
  },
  {
    id: 27,
    question: "What happens during 'cross-examination'?",
    options: ["The judge questions the jury", "A lawyer questions the other side's witness", "The defendant takes the stand", "The jury deliberates"],
    correctAnswer: 1,
    explanation: "Cross-examination is when a lawyer questions the opposing side's witness to challenge their testimony. It's one of the most dramatic parts of a trial!",
    category: "Court Procedures",
  },
  {
    id: 28,
    question: "What is a 'subpoena'?",
    options: ["A type of punishment", "A court order requiring someone to appear or produce evidence", "A lawyer's fee", "A not guilty verdict"],
    correctAnswer: 1,
    explanation: "A subpoena is a legal document ordering someone to appear in court or produce documents. Ignoring a subpoena can result in contempt of court charges!",
    category: "Court Procedures",
  },
  {
    id: 29,
    question: "What does 'sustained' mean when a judge says it?",
    options: ["The trial is over", "The objection is accepted", "The witness may continue", "The jury should ignore everything"],
    correctAnswer: 1,
    explanation: "When a judge 'sustains' an objection, they agree with the lawyer who objected. The question or evidence is not allowed. 'Overruled' means the objection is rejected.",
    category: "Court Procedures",
  },
  {
    id: 30,
    question: "What is 'bail'?",
    options: ["A type of prison", "Money paid to be released before trial", "A lawyer's fee", "The judge's final decision"],
    correctAnswer: 1,
    explanation: "Bail is money or property given to the court as a guarantee that the accused person will appear for trial. If they show up, they get their money back!",
    category: "Court Procedures",
  },
  // Fun Law Facts (6 questions)
  {
    id: 31,
    question: "In which city is the U.S. Supreme Court located?",
    options: ["New York City", "Philadelphia", "Washington, D.C.", "Boston"],
    correctAnswer: 2,
    explanation: "The Supreme Court is in Washington, D.C. The building's front says 'Equal Justice Under Law' — a reminder of the Court's mission!",
    category: "Fun Law Facts",
  },
  {
    id: 32,
    question: "What animal is often used as a symbol of justice?",
    options: ["Eagle", "Lion", "Owl", "Lady Justice (blindfolded woman)"],
    correctAnswer: 3,
    explanation: "Lady Justice, often shown blindfolded holding scales and a sword, is the most famous symbol. The blindfold represents impartiality — justice is blind to wealth, power, or status!",
    category: "Fun Law Facts",
  },
  {
    id: 33,
    question: "Which U.S. president was also a lawyer AND never went to law school?",
    options: ["George Washington", "Abraham Lincoln", "Thomas Jefferson", "John Adams"],
    correctAnswer: 1,
    explanation: "Abraham Lincoln was entirely self-taught! He studied law books on his own and passed the bar exam in Illinois in 1836. He became one of America's greatest leaders.",
    category: "Fun Law Facts",
  },
  {
    id: 34,
    question: "What is the oldest known written set of laws?",
    options: ["The Ten Commandments", "The Code of Hammurabi", "The Magna Carta", "The Constitution"],
    correctAnswer: 1,
    explanation: "The Code of Hammurabi (circa 1754 BC) from ancient Babylon is one of the oldest written legal codes. It had 282 laws carved into a stone pillar!",
    category: "Fun Law Facts",
  },
  {
    id: 35,
    question: "How many total amendments does the U.S. Constitution have?",
    options: ["10", "20", "27", "33"],
    correctAnswer: 2,
    explanation: "The Constitution has 27 amendments. The first 10 are the Bill of Rights (1791), and the most recent (the 27th) was ratified in 1992!",
    category: "Fun Law Facts",
  },
  {
    id: 36,
    question: "What is the famous phrase carved above the Supreme Court entrance?",
    options: ["In God We Trust", "Equal Justice Under Law", "We the People", "Liberty and Justice for All"],
    correctAnswer: 1,
    explanation: "'Equal Justice Under Law' is inscribed on the front of the Supreme Court building. It captures the fundamental promise of the American legal system.",
    category: "Fun Law Facts",
  },
];
