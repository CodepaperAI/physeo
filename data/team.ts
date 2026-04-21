const teamMownigan = "/assets/team-mownigan.jpg";
const teamKarandish = "/assets/team-karandish.jpg";
const teamTapan = "/assets/team-tapan.jpg";
const teamRajal = "/assets/team-rajal.jpg";
const teamHeer = "/assets/team-heer.jpg";
const teamDhruti = "/assets/team-dhruti.jpg";

export interface TeamMember {
  name: string;
  slug: string;
  role: string;
  image: string;
  shortSummary: string;
  specialties: string[];
  detailedProfile: string;
  ctaLabel: string;
  ctaLink: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Dr. Mownigan Naganathan",
    slug: "dr-mownigan-naganathan",
    role: "Chiropractor",
    image: teamMownigan,
    shortSummary: "Dr. Naganathan focuses on active care, soft tissue therapy, and rehabilitation to help patients recover, improve mobility, and restore function.",
    specialties: ["Active care", "Soft tissue therapy", "Rehabilitation", "Joint mobilization", "Spinal and joint adjustments", "Mobility-focused movement programs", "Dry needling"],
    detailedProfile: "Dr. Mownigan Naganathan is a chiropractor at Apex Rehab. His approach focuses on active care, soft tissue therapy, and rehabilitation to help patients improve movement and function. Public booking information also describes his care as including joint mobilizations, spinal and joint adjustments, dry needling, and mobility-focused rehabilitation programs.",
    ctaLabel: "Book Appointment",
    ctaLink: "/contact",
  },
  {
    name: "Dr. Karandish",
    slug: "dr-karandish",
    role: "Naturopathic Doctor",
    image: teamKarandish,
    shortSummary: "Dr. Karandish bridges conventional and natural medicine with a focus on mental health, digestive wellness, and pain management.",
    specialties: ["Mental health support", "Digestive wellness", "Pain management", "Natural medicine", "Holistic care"],
    detailedProfile: "Dr. Karandish is the naturopathic doctor at Apex Rehab. Her profile highlights an approach that bridges conventional and natural medicine. Her areas of focus include mental health, digestive wellness, and pain management, with an emphasis on whole-person care and personalized support.",
    ctaLabel: "Book Appointment",
    ctaLink: "/contact",
  },
  {
    name: "Tapan Patel",
    slug: "tapan-patel",
    role: "Resident Physiotherapist",
    image: teamTapan,
    shortSummary: "Tapan Patel specializes in sports rehabilitation and musculoskeletal conditions with a personalized, hands-on approach to recovery.",
    specialties: ["Sports rehabilitation", "Musculoskeletal conditions", "Hands-on recovery support", "Mobility improvement", "Exercise-based rehabilitation"],
    detailedProfile: "Tapan Patel is a resident physiotherapist at Apex Rehab. His team profile states that he specializes in sports rehabilitation and musculoskeletal conditions and uses a personalized, hands-on approach to recovery. His profile should emphasize active rehabilitation, recovery planning, and movement restoration.",
    ctaLabel: "Book Appointment",
    ctaLink: "/contact",
  },
  {
    name: "Rajal Shah",
    slug: "rajal-shah",
    role: "Registered Massage Therapist",
    image: teamRajal,
    shortSummary: "Rajal Shah helps patients reduce muscle tension and recover through therapeutic massage.",
    specialties: ["Deep tissue release", "Injury rehabilitation", "Prenatal support", "Postnatal support", "Soft tissue recovery"],
    detailedProfile: "Rajal Shah is a registered massage therapist at Apex Rehab. Her profile highlights deep tissue release, injury rehabilitation, and prenatal/postnatal support. Her care can be presented as focused on reducing muscular tension, supporting recovery, and improving quality of life through therapeutic massage.",
    ctaLabel: "Book Appointment",
    ctaLink: "/contact",
  },
  {
    name: "Heer Barot",
    slug: "heer-barot",
    role: "Clinic Administrator & Healthcare Lead",
    image: teamHeer,
    shortSummary: "Heer Barot supports clinic operations and helps create a welcoming, coordinated care experience for patients.",
    specialties: ["Patient care coordination", "Clinic operations", "Healthcare administration", "Supportive patient experience"],
    detailedProfile: "Heer Barot is the Clinic Administrator & Healthcare Lead at Apex Rehab. Her profile notes a background in cardiorespiratory physiotherapy and health administration. She helps ensure patients receive coordinated care in a supportive and holistic clinic environment.",
    ctaLabel: "Contact Clinic",
    ctaLink: "/contact",
  },
  {
    name: "Dhruti Patel",
    slug: "dhruti-patel",
    role: "Physiotherapy Assistant",
    image: teamDhruti,
    shortSummary: "Dhruti Patel supports patients through rehabilitation exercises and compassionate day-to-day care.",
    specialties: ["Rehabilitation support", "Exercise guidance", "Mobility improvement", "Recovery assistance"],
    detailedProfile: "Dhruti Patel is a physiotherapy assistant at Apex Rehab. Her profile describes her as dedicated to helping patients recover from injuries and improve mobility through compassionate, personalized care. Her role can be shown as supporting physiotherapists and guiding patients through recovery-focused exercises.",
    ctaLabel: "Book Appointment",
    ctaLink: "/contact",
  },
];
