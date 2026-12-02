export type RecognitionItem = {
  id: string;
  title: string;
  distinction: string;
  issuer: string;
  year: string;
  context: string;
  evidenceImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type CourseCompletionItem = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  note: string;
};

export const RECOGNITION: RecognitionItem[] = [
  {
    id: "sih-2024",
    title: "Smart India Hackathon 2024",
    distinction: "Grand Finale / National Finalist",
    issuer: "Ministry of Education's Innovation Cell & AICTE",
    year: "2024",
    context:
      "Team Lead of six-member Team Byte_Benders for Problem Statement SIH1699 (Ministry of Law & Justice), Grand Finale held 11–12 December 2024.",
  },
  {
    id: "nec-2022",
    title: "National Entrepreneurship Challenge (NEC) 2022",
    distinction: "Top 15, Basic Track",
    issuer: "E-Cell, IIT Bombay",
    year: "2022",
    context:
      "Certificate of Appreciation for securing a position in Top 15 in the Basic Track of the six-month national competition.",
    evidenceImage: {
      src: "/assets/credentials/CREDENTIAL_NEC_TOP15_BASIC_TRACK_2022.jpg",
      alt: "Certificate of Appreciation from E-Cell IIT Bombay awarded to Vishank Mishra for securing Top 15 in the Basic Track of NEC 2022.",
      width: 1287,
      height: 994,
    },
  },
  {
    id: "eureka-2022",
    title: "Eureka! 2022",
    distinction: "Zonalists",
    issuer: "E-Cell, IIT Bombay",
    year: "2022",
    context:
      "Certificate of Appreciation awarded to Team Connecting Signs for reaching the Zonalists stage.",
    evidenceImage: {
      src: "/assets/credentials/CREDENTIAL_EUREKA_ZONALISTS_2022.jpg",
      alt: "Certificate of Appreciation from E-Cell IIT Bombay awarded to Team Connecting Signs as Zonalists in Eureka! 2022.",
      width: 1287,
      height: 994,
    },
  },
];

export const COURSE_COMPLETIONS: CourseCompletionItem[] = [
  {
    id: "gcp-career-readiness",
    title: "Google Cloud Career Readiness — Associate Cloud Engineer Track",
    issuer: "Google Cloud",
    date: "3 May 2024",
    category: "Learning Track Completion",
    note: "Structured cloud engineering learning track (not an externally examined professional certification).",
  },
  {
    id: "aws-academy-cloud-sem1",
    title: "AWS Academy Graduate — AWS Academy Introduction to Cloud Semester 1",
    issuer: "AWS Academy",
    date: "3 May 2024",
    category: "Course Completion (60 hours)",
    note: "60-hour foundational cloud curriculum.",
  },
];
