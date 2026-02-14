export interface LawFact {
  id: number;
  fact: string;
  category: string;
}

export const lawFacts: LawFact[] = [
  { id: 1, fact: "The U.S. Constitution is the oldest written national constitution still in use, ratified in 1788.", category: "Constitutional Law" },
  { id: 2, fact: "The Supreme Court wasn't given its own building until 1935 — before that, it met in the Capitol basement.", category: "Court History" },
  { id: 3, fact: "The word 'attorney' comes from the French word 'atorner,' meaning 'to turn to another.'", category: "Legal Terms" },
  { id: 4, fact: "The longest trial in U.S. history lasted 3.5 years — the McMartin preschool trial (1987–1990).", category: "Famous Cases" },
  { id: 5, fact: "A 'bar exam' is called that because courts historically had a physical bar separating lawyers from spectators.", category: "Legal Terms" },
  { id: 6, fact: "The First Amendment protects five freedoms: religion, speech, press, assembly, and petition.", category: "Constitutional Law" },
  { id: 7, fact: "Sandra Day O'Connor was the first woman to serve on the U.S. Supreme Court, appointed in 1981.", category: "Court History" },
  { id: 8, fact: "In ancient Rome, lawyers were forbidden from charging fees — it was considered a public service.", category: "Legal History" },
  { id: 9, fact: "The 'Miranda Rights' warning comes from the 1966 case Miranda v. Arizona.", category: "Famous Cases" },
  { id: 10, fact: "There are over 1.3 million lawyers in the United States — more than any other country.", category: "Legal Career" },
  { id: 11, fact: "The gavel is not actually required in courtrooms — many judges never use one!", category: "Court Procedures" },
  { id: 12, fact: "The Sixth Amendment guarantees the right to a speedy and public trial.", category: "Constitutional Law" },
  { id: 13, fact: "Abraham Lincoln was a self-taught lawyer who never attended law school.", category: "Legal History" },
  { id: 14, fact: "'Habeas corpus' is Latin for 'you shall have the body' — it prevents unlawful imprisonment.", category: "Legal Terms" },
  { id: 15, fact: "The Supreme Court receives about 7,000–8,000 petitions per year but only hears around 80 cases.", category: "Court Procedures" },
  { id: 16, fact: "Jury duty dates back to ancient Athens, where juries could have 500 members!", category: "Legal History" },
  { id: 17, fact: "The youngest person to pass the bar exam was Gabrielle Turnquest at age 18.", category: "Legal Career" },
  { id: 18, fact: "The 'double jeopardy' clause means you can't be tried twice for the same crime.", category: "Constitutional Law" },
  { id: 19, fact: "Brown v. Board of Education (1954) declared school segregation unconstitutional.", category: "Famous Cases" },
  { id: 20, fact: "The International Court of Justice in The Hague settles disputes between countries.", category: "Legal System" },
  { id: 21, fact: "A 'tort' isn't a dessert — it's a wrongful act that leads to a civil lawsuit!", category: "Legal Terms" },
  { id: 22, fact: "The Fourth Amendment protects against unreasonable searches and seizures.", category: "Constitutional Law" },
  { id: 23, fact: "Thurgood Marshall was the first African American Supreme Court Justice, appointed in 1967.", category: "Court History" },
  { id: 24, fact: "In the UK, barristers still wear wigs in court — a tradition from the 1600s.", category: "Legal History" },
  { id: 25, fact: "The Equal Protection Clause of the 14th Amendment has been used in landmark civil rights cases.", category: "Constitutional Law" },
];

export interface LawyerQuote {
  id: number;
  quote: string;
  author: string;
  role: string;
}

export const lawyerQuotes: LawyerQuote[] = [
  { id: 1, quote: "Injustice anywhere is a threat to justice everywhere.", author: "Martin Luther King Jr.", role: "Civil Rights Leader & Lawyer" },
  { id: 2, quote: "The good lawyer is not the man who has an eye to every side and angle of contingency, but who throws himself on your behalf with all his might.", author: "Ralph Waldo Emerson", role: "Philosopher" },
  { id: 3, quote: "A lawyer's time and advice are his stock in trade.", author: "Abraham Lincoln", role: "16th U.S. President & Lawyer" },
  { id: 4, quote: "The law is reason, free from passion.", author: "Aristotle", role: "Ancient Greek Philosopher" },
  { id: 5, quote: "I ask no favor for my sex. All I ask of our brethren is that they take their feet off our necks.", author: "Ruth Bader Ginsburg", role: "Supreme Court Justice" },
  { id: 6, quote: "In the end, we will remember not the words of our enemies, but the silence of our friends.", author: "Martin Luther King Jr.", role: "Civil Rights Leader & Lawyer" },
  { id: 7, quote: "Equal justice under law is not merely a caption on the facade of the Supreme Court building. It is perhaps the most inspiring ideal of our society.", author: "Thurgood Marshall", role: "Supreme Court Justice" },
  { id: 8, quote: "Until the great mass of the people shall be filled with the sense of responsibility for each other's welfare, social justice can never be attained.", author: "Helen Keller", role: "Author & Activist" },
  { id: 9, quote: "The arc of the moral universe is long, but it bends toward justice.", author: "Theodore Parker", role: "Abolitionist & Minister" },
  { id: 10, quote: "I have a dream that one day this nation will rise up and live out the true meaning of its creed.", author: "Martin Luther King Jr.", role: "Civil Rights Leader & Lawyer" },
];
