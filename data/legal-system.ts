export interface CourtPart {
  id: number;
  name: string;
  emoji: string;
  description: string;
  details: string;
  level: "federal" | "state" | "role";
  funFact: string;
}

export const courtParts: CourtPart[] = [
  {
    id: 1,
    name: "U.S. Supreme Court",
    emoji: "🏛️",
    description: "The highest court in the land — the final word on the Constitution.",
    details: "The Supreme Court has 9 justices and hears about 80 cases per year. Their decisions apply to every court in the country. They choose which cases to hear through a process called 'certiorari.'",
    level: "federal",
    funFact: "Supreme Court justices serve for life! The longest-serving justice, William O. Douglas, served for 36 years.",
  },
  {
    id: 2,
    name: "Federal Courts of Appeals",
    emoji: "⚖️",
    description: "13 circuit courts that review decisions from lower federal courts.",
    details: "If you lose your case in a federal trial court, you can appeal to one of the 13 Circuit Courts. A panel of 3 judges reviews whether the law was applied correctly — no jury, no witnesses, just legal arguments.",
    level: "federal",
    funFact: "The Ninth Circuit is the largest and covers 9 western states plus Guam and the Northern Mariana Islands!",
  },
  {
    id: 3,
    name: "Federal District Courts",
    emoji: "🏢",
    description: "94 trial courts where federal cases are first heard.",
    details: "These are the 'trial courts' of the federal system. This is where witnesses testify, evidence is presented, and juries make decisions. There are 94 district courts across the country.",
    level: "federal",
    funFact: "Every state has at least one federal district court, but California, Texas, and New York each have four!",
  },
  {
    id: 4,
    name: "State Supreme Courts",
    emoji: "🏛️",
    description: "The highest court in each state for state law matters.",
    details: "Each state has its own supreme court (some call it the 'Court of Appeals' or 'Supreme Judicial Court'). They have the final say on state law questions and can only be overruled by the U.S. Supreme Court on federal issues.",
    level: "state",
    funFact: "In New York, the highest court is called the 'Court of Appeals' — the 'Supreme Court' is actually a trial court!",
  },
  {
    id: 5,
    name: "State Trial Courts",
    emoji: "🏛️",
    description: "Where most legal cases in America begin.",
    details: "About 95% of all court cases in America are heard in state courts. These handle everything from traffic tickets to murder trials, divorces to business disputes.",
    level: "state",
    funFact: "State trial courts handle about 100 million cases every year!",
  },
  {
    id: 6,
    name: "The Judge",
    emoji: "👨‍⚖️",
    description: "The referee of the courtroom who ensures fair proceedings.",
    details: "Judges interpret the law, make rulings on evidence and objections, instruct the jury, and in bench trials, decide the verdict. Federal judges are appointed for life; state judges may be elected or appointed.",
    level: "role",
    funFact: "The phrase 'Your Honor' has been used to address judges since medieval England!",
  },
  {
    id: 7,
    name: "The Jury",
    emoji: "👥",
    description: "A group of citizens who decide the facts of a case.",
    details: "In criminal cases, 12 jurors must reach a unanimous verdict. In civil cases, it varies — sometimes 6 jurors are enough. Jurors are selected through a process called 'voir dire' where lawyers question potential jurors.",
    level: "role",
    funFact: "You must be at least 18 to serve on a jury, but some states are considering lowering it to 16!",
  },
  {
    id: 8,
    name: "The Prosecutor",
    emoji: "⚔️",
    description: "The government lawyer who brings criminal charges.",
    details: "Prosecutors represent 'the people' and must prove the defendant is guilty 'beyond a reasonable doubt.' At the federal level, they're called U.S. Attorneys; at the state level, they're District Attorneys (DAs).",
    level: "role",
    funFact: "The prosecutor's duty isn't just to win — it's to seek justice, even if that means dropping charges!",
  },
  {
    id: 9,
    name: "The Defense Attorney",
    emoji: "🛡️",
    description: "The lawyer who protects the rights of the accused.",
    details: "Everyone accused of a crime has the right to a lawyer. If you can't afford one, a public defender is provided for free. Defense attorneys ensure the government follows the rules and that their client gets a fair trial.",
    level: "role",
    funFact: "The right to a defense attorney was guaranteed for all felony cases by the 1963 case Gideon v. Wainwright!",
  },
  {
    id: 10,
    name: "The Bailiff",
    emoji: "🔒",
    description: "The court officer who maintains order and security.",
    details: "The bailiff swears in witnesses, maintains courtroom order, and escorts the jury. They also announce the judge's entry with 'All rise!' and protect the jury from outside contact during deliberations.",
    level: "role",
    funFact: "The bailiff is often the first person to say 'order in the court!' — not the judge!",
  },
  {
    id: 11,
    name: "The Court Reporter",
    emoji: "⌨️",
    description: "Records every word spoken during court proceedings.",
    details: "Court reporters use a special machine called a stenograph to type at 200+ words per minute. Their transcripts become the official record of the trial and are critical for appeals.",
    level: "role",
    funFact: "Court reporters use a special phonetic code — they don't type regular letters but sound combinations!",
  },
  {
    id: 12,
    name: "Specialty Courts",
    emoji: "🌟",
    description: "Specialized courts for specific types of cases.",
    details: "These include Family Courts, Juvenile Courts, Bankruptcy Courts, Tax Courts, and Drug Courts. Each is designed to handle specific types of cases with specialized judges and procedures.",
    level: "state",
    funFact: "Drug courts focus on rehabilitation instead of punishment and have been shown to reduce repeat offenses by up to 75%!",
  },
  {
    id: 13,
    name: "The Clerk of Court",
    emoji: "📁",
    description: "Manages all court records and administrative duties.",
    details: "The clerk files legal documents, manages the court calendar, collects fees and fines, and maintains records. In many courts, they also administer oaths and manage jury selection logistics.",
    level: "role",
    funFact: "The Clerk of the Supreme Court is appointed by the justices and keeps the official seal of the Court!",
  },
];

export interface CaseFlowStep {
  id: number;
  name: string;
  emoji: string;
  description: string;
  details: string;
}

export const caseFlowSteps: CaseFlowStep[] = [
  {
    id: 1,
    name: "Incident Occurs",
    emoji: "⚡",
    description: "Something happens that may lead to a legal case.",
    details: "A crime is committed, a contract is broken, or someone is injured. This is the event that starts the legal process. Not every incident becomes a case — someone must decide to take legal action.",
  },
  {
    id: 2,
    name: "Investigation",
    emoji: "🔍",
    description: "Police or lawyers gather evidence and facts.",
    details: "In criminal cases, police investigate and collect evidence. In civil cases, lawyers research the facts. This phase determines whether there's enough evidence to move forward.",
  },
  {
    id: 3,
    name: "Filing / Charges",
    emoji: "📄",
    description: "The case is officially brought to court.",
    details: "In criminal cases, the prosecutor files charges (sometimes after a grand jury indictment). In civil cases, the plaintiff files a complaint. This is when the court officially knows about the case.",
  },
  {
    id: 4,
    name: "Arraignment / Response",
    emoji: "🏛️",
    description: "The defendant appears in court and responds.",
    details: "In criminal cases, the defendant is arraigned — they hear the charges and enter a plea (guilty, not guilty, or no contest). In civil cases, the defendant files an answer to the complaint.",
  },
  {
    id: 5,
    name: "Discovery",
    emoji: "📋",
    description: "Both sides share evidence and information.",
    details: "Lawyers from both sides exchange documents, take depositions (recorded interviews), and request information. This ensures no surprises at trial — both sides know what evidence exists.",
  },
  {
    id: 6,
    name: "Pre-Trial Motions",
    emoji: "📝",
    description: "Lawyers argue about rules before the trial starts.",
    details: "Lawyers may ask the judge to exclude certain evidence, dismiss the case, or make other rulings. Many cases are settled or dismissed at this stage without ever going to trial.",
  },
  {
    id: 7,
    name: "Trial",
    emoji: "⚖️",
    description: "Both sides present their case to a judge or jury.",
    details: "Opening statements, witness testimony, cross-examination, evidence presentation, and closing arguments. The prosecution/plaintiff goes first, then the defense. This is what you see on TV!",
  },
  {
    id: 8,
    name: "Verdict",
    emoji: "🔨",
    description: "The jury or judge announces the decision.",
    details: "In criminal cases, the jury must be unanimous to convict. 'Guilty' or 'not guilty' — there's no 'innocent' verdict! In civil cases, the jury decides if the defendant is 'liable' and how much to pay.",
  },
  {
    id: 9,
    name: "Appeal",
    emoji: "📜",
    description: "The losing side can ask a higher court to review.",
    details: "If you think the trial court made a legal error, you can appeal. The appeals court reviews the record but doesn't hold a new trial. They can uphold, reverse, or send the case back for a new trial.",
  },
];
