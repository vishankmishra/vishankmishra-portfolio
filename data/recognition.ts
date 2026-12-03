export type CredentialItem = {
  id: string;
  title: string;
  distinction: string;
  issuer: string;
  year: string;
  context: string;
  evidenceImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type AwardTableItem = {
  id: string;
  projectOrHonor: string;
  platformOrIssuer: string;
  year: string;
  detail: string;
};

/**
 * Verified competition certificates (Credentials section — excludes Award duplicate rows & Coursework).
 */
export const CREDENTIALS: CredentialItem[] = [
  {
    id: "nec-2022",
    title: "National Entrepreneurship Challenge (NEC) 2022",
    distinction: "Top 15, Basic Track",
    issuer: "E-Cell, IIT Bombay",
    year: "2022",
    context:
      "Certificate of Appreciation awarded for leading team milestones to a Top 15 position in the Basic Track of the six-month national competition.",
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
      "Certificate of Appreciation awarded to Team Connecting Signs for advancing to the Zonalists stage of Asia's largest B-Model competition.",
    evidenceImage: {
      src: "/assets/credentials/CREDENTIAL_EUREKA_ZONALISTS_2022.jpg",
      alt: "Certificate of Appreciation from E-Cell IIT Bombay awarded to Team Connecting Signs as Zonalists in Eureka! 2022.",
      width: 1287,
      height: 994,
    },
  },
];

/**
 * Distinct Awards & Recognition table rows (separated cleanly from Credentials per owner §4.8).
 */
export const AWARDS_RECOGNITION: AwardTableItem[] = [
  {
    id: "sih-2024",
    projectOrHonor: "Sansthaein & Samvidhan — SIH 2024 National Finalist",
    platformOrIssuer: "Ministry of Law & Justice · Smart India Hackathon Grand Finale",
    year: "2024",
    detail:
      "Team Lead of six-member Team Byte_Benders for Problem Statement SIH1699 (Grand Finale, 11–12 December 2024).",
  },
  {
    id: "jetir-2025",
    projectOrHonor: "ScryptSync — Co-Authored Peer-Reviewed Paper (JETIR2504985)",
    platformOrIssuer: "Journal of Emerging Technologies & Innovative Research",
    year: "2025",
    detail:
      "Published Vol. 12, Issue 4 (April 2025) documenting real-time collaborative coding interviews and Piston sandbox execution.",
  },
];

// Preserved alias if older imports reference RECOGNITION
export const RECOGNITION = AWARDS_RECOGNITION;
