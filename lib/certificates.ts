/**
 * Captions for the images in public/certificates/ (created by
 * scripts/import_documents.py). The section lists entries in this order, then
 * any image that has no entry here, captioned "Document NN".
 */
export type CertificateGroup = "university" | "training" | "school";

export type CertificateMeta = {
  file: string;
  title: string;
  issuer: string;
  year?: string;
  group?: CertificateGroup;
  kind?: "Degree" | "Admission" | "Transcript" | "Certificate" | "Award" | "National exam" | "Letter";
};

export const certificateGroups: { id: CertificateGroup; label: string }[] = [
  { id: "university", label: "University" },
  { id: "training", label: "Training & awards" },
  { id: "school", label: "School & national exams" },
];

export const certificateMeta: CertificateMeta[] = [
  // University
  {
    file: "bsc-degree-certificate.jpg",
    title: "BSc in Electrical & Computer Engineering (Computer), Great Distinction, CGPA 3.74",
    issuer: "Addis Ababa University",
    year: "2025",
    group: "university",
    kind: "Degree",
  },
  {
    file: "bsc-transcript.jpg",
    title: "BSc academic record, page 1",
    issuer: "Addis Ababa University, Office of the Registrar",
    year: "2025",
    group: "university",
    kind: "Transcript",
  },
  {
    file: "bsc-transcript-p2.jpg",
    title: "BSc academic record, page 2 (exit exam 80%)",
    issuer: "Addis Ababa University, Office of the Registrar",
    year: "2025",
    group: "university",
    kind: "Transcript",
  },
  {
    file: "msc-ai-admission.jpg",
    title: "Admission to the MSc in Artificial Intelligence",
    issuer: "Addis Ababa University, Office of the Registrar",
    year: "2025",
    group: "university",
    kind: "Admission",
  },
  {
    file: "msc-adm-admission.jpg",
    title: "Admission to the MSc in Automation & Digital Manufacturing",
    issuer: "Addis Ababa University, Office of the Registrar",
    year: "2026",
    group: "university",
    kind: "Admission",
  },

  // Training & awards
  {
    file: "frontier-tech-ml-bootcamp.jpg",
    title: "Frontier Tech Leaders Programme: Ethiopia Machine Learning Bootcamp",
    issuer: "UNDP, UN Technology Bank & Ministry of Innovation and Technology",
    group: "training",
    kind: "Certificate",
  },
  {
    file: "aalto-5g-business.jpg",
    title: "5G for Business and Entrepreneurs",
    issuer: "Aalto University & Addis Ababa Institute of Technology",
    year: "2024",
    group: "training",
    kind: "Certificate",
  },
  {
    file: "insa-cyber-talent-camp.jpg",
    title: "3rd Cyber Talent Summer Camp Program",
    issuer: "Information Network Security Administration (INSA) & AASTU",
    year: "2025",
    group: "training",
    kind: "Certificate",
  },
  {
    file: "ess-agricultural-census.jpg",
    title: "Appreciation for technical contribution to the second Agricultural Census preparation",
    issuer: "Ethiopian Statistical Service",
    year: "2024",
    group: "training",
    kind: "Award",
  },
  {
    file: "uee-top-score-award.jpg",
    title: "Highest score in the university entrance exam (623)",
    issuer: "Memhir Akalewold Secondary School",
    year: "2021",
    group: "training",
    kind: "Award",
  },
  {
    file: "grade12-dessie-award.jpg",
    title: "Star student award for an outstanding Grade 12 national exam result",
    issuer: "Dessie City Administration Education Department",
    year: "2021",
    group: "training",
    kind: "Award",
  },

  // School & national exams
  {
    file: "ssle-grade12-national-exam.jpg",
    title: "Secondary School Leaving Examination: 623 total, Maths 95",
    issuer: "National Educational Assessment and Examinations Agency (NEAEA)",
    year: "2021",
    group: "school",
    kind: "National exam",
  },
  {
    file: "grade11-achievement.jpg",
    title: "Certificate of achievement: 94.4 cumulative average in Grade 11",
    issuer: "Memhir Akalewold Preparatory & Secondary School",
    year: "2019",
    group: "school",
    kind: "Award",
  },
  {
    file: "grade11-12-transcript.jpg",
    title: "Grades 11–12 transcript, ranked 1st",
    issuer: "Memhir Akalewold Preparatory & Secondary School",
    year: "2019–2020",
    group: "school",
    kind: "Transcript",
  },
  {
    file: "egsec-grade10-national-exam.jpg",
    title: "General Secondary Education Certificate: 9 A's, Very Great Distinction",
    issuer: "National Educational Assessment and Examinations Agency (NEAEA)",
    year: "2018",
    group: "school",
    kind: "National exam",
  },
  {
    file: "grade10-first-rank.jpg",
    title: "1st rank in Grade 10, 96.27% average",
    issuer: "Karagutu General Secondary School, Dessie",
    year: "2017/18",
    group: "school",
    kind: "Award",
  },
  {
    file: "grade9-10-transcript.jpg",
    title: "Grades 9–10 transcript, ranked 1st",
    issuer: "Karagutu General Secondary School, Dessie",
    year: "2017–2018",
    group: "school",
    kind: "Transcript",
  },
  {
    file: "primary-school-leaving.jpg",
    title: "Primary School Leaving Certificate",
    issuer: "Amhara National Regional State Education Bureau",
    year: "2016",
    group: "school",
    kind: "National exam",
  },
  {
    file: "moe-english-medium-letter.jpg",
    title: "Confirmation that English is the medium of instruction in Ethiopian secondary schools",
    issuer: "Ministry of Education",
    year: "2022",
    group: "school",
    kind: "Letter",
  },
];
