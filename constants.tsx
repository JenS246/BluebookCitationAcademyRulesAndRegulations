import { Level, QuestionType } from './types';

export const CURRICULUM: Level[] = [
  {
    id: 1,
    title: "Level 1: The Code of Federal Regulations",
    description: "Master the basics of citing federal regulations found in the C.F.R.",
    xpReward: 100,
    questions: [
      {
        id: 'q1-1',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: "Which component appears first in a standard C.F.R. citation?",
        options: [
          "The abbreviation 'C.F.R.'",
          "The section symbol (§)",
          "The Title Number",
          "The year of publication"
        ],
        correctOptionIndex: 2,
        explanation: "Correct Answer: The Title Number. Standard C.F.R. citations begin with the Title Number, followed by the abbreviation 'C.F.R.', the section symbol, the specific section, and the year."
      },
      {
        id: 'q1-2',
        type: QuestionType.BUILD_CITATION,
        prompt: "Construct a citation for Title 7, Section 319.56 of the Code of Federal Regulations, published in 2020.",
        // Updated to include the period in the correct segments
        citationSegments: ["7", "C.F.R.", "§", "319.56", "(2020)."],
        // The version without the period is now the distractor
        distractorSegments: ["CFR", "s", "319", "(2020)"],
        explanation: "Correct Citation: 7 C.F.R. § 319.56 (2020).\n\nNote that 'C.F.R.' requires periods and the section symbol (§) is separated from the number by a space. Citation sentences must end with a period."
      },
      {
        id: 'q1-3',
        type: QuestionType.REDLINING,
        prompt: "Identify and fix the formatting errors in this citation.",
        redlineText: [
          { id: '1', text: "See ", isInteractive: false },
          { id: '2', text: "12 CFR", isInteractive: true, wrongVariant: "12 CFR", correctVariant: "12 C.F.R." },
          { id: '3', text: " ", isInteractive: false },
          { id: '4', text: "s 226.1", isInteractive: true, wrongVariant: "s 226.1", correctVariant: "§ 226.1" },
          { id: '5', text: " ", isInteractive: false },
          { id: '6', text: "(2019)", isInteractive: false },
          { id: '7', text: ".", isInteractive: false },
        ],
        explanation: "Correct Citation: 12 C.F.R. § 226.1 (2019).\n\n'C.F.R.' must have periods. The section symbol (§) should be used instead of 's' or 'sec.'."
      }
    ]
  },
  {
    id: 2,
    title: "Level 2: The Federal Register",
    description: "Citing regulations not yet codified in the C.F.R.",
    xpReward: 150,
    questions: [
      {
        id: 'q2-1',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: "When should you cite the Federal Register instead of the C.F.R.?",
        options: [
          "Always, it is more authoritative.",
          "When the regulation is not yet codified in the C.F.R.",
          "Only for tax regulations.",
          "Whenever you want to save space."
        ],
        correctOptionIndex: 1,
        explanation: "Correct Answer: When the regulation is not yet codified in the C.F.R.\n\nYou cite the Federal Register (Fed. Reg.) only when the rule does not yet appear in the Code of Federal Regulations."
      },
      {
        id: 'q2-2',
        type: QuestionType.BUILD_CITATION,
        prompt: "Construct a citation for a rule found in Volume 85, Page 1234 of the Federal Register, published Jan 10, 2020.",
        citationSegments: ["85", "Fed. Reg.", "1234", "(Jan. 10, 2020)"],
        distractorSegments: ["Vol. 85", "F.R.", "pg. 1234", "(2020)"],
        explanation: "Correct Citation: 85 Fed. Reg. 1234 (Jan. 10, 2020).\n\nFormat: [Vol] Fed. Reg. [Page] [Date]. Common abbreviation is 'Fed. Reg.', not 'F.R.'."
      },
    ]
  },
  {
    id: 3,
    title: "Level 3: Rules of Procedure & Evidence",
    description: "Federal Rules of Civil Procedure and Evidence.",
    xpReward: 200,
    questions: [
      {
        id: 'q3-1',
        type: QuestionType.BUILD_CITATION,
        prompt: "Cite Federal Rule of Civil Procedure 12(b)(6).",
        citationSegments: ["Fed.", "R.", "Civ.", "P.", "12(b)(6)"],
        distractorSegments: ["FRCP", "Rule", "Civ. Pro.", "12-b-6"],
        explanation: "Correct Citation: Fed. R. Civ. P. 12(b)(6).\n\nBluebook requires 'Fed. R. Civ. P.' with spaces between abbreviations."
      },
      {
        id: 'q3-2',
        type: QuestionType.REDLINING,
        prompt: "Fix the citation for the Federal Rules of Evidence.",
        redlineText: [
          { id: '1', text: "According to ", isInteractive: false },
          { id: '2', text: "F.R.E. 403", isInteractive: true, wrongVariant: "F.R.E. 403", correctVariant: "Fed. R. Evid. 403" },
          { id: '3', text: ", relevant evidence may be excluded.", isInteractive: false },
        ],
        explanation: "Correct Citation: Fed. R. Evid. 403.\n\nThe correct abbreviation is 'Fed. R. Evid.', not 'F.R.E.' or 'FRE'."
      }
    ]
  },
  {
    id: 4,
    title: "Level 4: Tax Materials",
    description: "Internal Revenue Code and Treasury Regulations.",
    xpReward: 250,
    questions: [
      {
        id: 'q4-1',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: "Which is the correct abbreviation for the Internal Revenue Code?",
        options: [
          "Int. Rev. Code",
          "I.R.C.",
          "IRC",
          "26 U.S.C."
        ],
        correctOptionIndex: 1,
        explanation: "Correct Answer: I.R.C.\n\nIn legal documents and memoranda, 'I.R.C.' is the standard abbreviation for the Internal Revenue Code."
      },
      {
        id: 'q4-2',
        type: QuestionType.BUILD_CITATION,
        prompt: "Cite Treasury Regulation section 1.482-1(a).",
        citationSegments: ["Treas.", "Reg.", "§", "1.482-1(a)", "(as amended in 2020)"],
        distractorSegments: ["Tr. Reg.", "Sec.", "1.482", "(2020)"],
        explanation: "Correct Citation: Treas. Reg. § 1.482-1(a) (as amended in 2020).\n\nTreasury Regulations are cited as 'Treas. Reg.', followed by section and year."
      }
    ]
  },
  {
    id: 5,
    title: "Level 5: Administrative Adjudications",
    description: "Citing agency decisions and reports.",
    xpReward: 300,
    questions: [
      {
        id: 'q5-1',
        type: QuestionType.BUILD_CITATION,
        prompt: "Cite 'Charles v. United States', found in vol 12, page 34 of 'Decisions of the Comptroller General' (Comp. Gen.), 1956.",
        citationSegments: ["Charles v. United States,", "12", "Comp. Gen.", "34", "(1956)"],
        distractorSegments: ["Charles", "v.", "US", "Dec. Comp. Gen."],
        explanation: "Correct Citation: Charles v. United States, 12 Comp. Gen. 34 (1956).\n\nFormat is similar to case law: [Name], [Vol] [Reporter Abbrev.] [Page] [Year]."
      }
    ]
  },
  {
    id: 6,
    title: "Level 6: The Partner's Review",
    description: "Complex mixed scenarios requiring keen attention to detail.",
    xpReward: 500,
    questions: [
      {
        id: 'q6-1',
        type: QuestionType.REDLINING,
        prompt: "The Partner marked this brief up. Toggle the errors to fix the procedural rule citation.",
        redlineText: [
          { id: '1', text: "Pursuant to ", isInteractive: false },
          { id: '2', text: "FRCP Rule 56", isInteractive: true, wrongVariant: "FRCP Rule 56", correctVariant: "Fed. R. Civ. P. 56" },
          { id: '3', text: ", summary judgment is appropriate. See also ", isInteractive: false },
          { id: '4', text: "29 CFR 1606.8", isInteractive: true, wrongVariant: "29 CFR 1606.8", correctVariant: "29 C.F.R. § 1606.8" },
          { id: '5', text: " ", isInteractive: false },
          { id: '6', text: "(2022)", isInteractive: false },
          { id: '7', text: ".", isInteractive: false },
        ],
        explanation: "Correct Citations: Fed. R. Civ. P. 56 and 29 C.F.R. § 1606.8 (2022).\n\nAvoid colloquial acronyms like 'FRCP'. Always use 'Fed. R. Civ. P.'. Ensure 'C.F.R.' has periods and a section symbol (§)."
      },
      {
        id: 'q6-2',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: "Which citation correctly cites a proposed rule?",
        options: [
          "Control of Air Pollution, 56 Fed. Reg. 50,444 (proposed Oct. 22, 1991).",
          "Control of Air Pollution, 56 F.R. 50444 (1991).",
          "56 Fed. Reg. 50,444 (Oct. 22, 1991).",
          "Control of Air Pollution, 56 Fed. Reg. 50,444 (to be codified at 40 C.F.R. pt. 51)."
        ],
        correctOptionIndex: 3,
        explanation: "Correct Answer: Control of Air Pollution, 56 Fed. Reg. 50,444 (to be codified at 40 C.F.R. pt. 51).\n\nWhen citing a proposed rule, include the title, Fed. Reg. volume/page, and parenthetical 'to be codified at...' if known, or date."
      }
    ]
  }
];