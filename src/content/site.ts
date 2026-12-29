// All placeholder text lives in this folder. Replace it with the real content.

export const site = {
  name: "Consult",
  tagline: "Study abroad counselling in Nepal",
  description:
    "Placeholder description: counselling, test preparation, applications and visa guidance for students from Nepal.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+977 1-0000000",
  email: "hello@example.com",
};

export const levels = ["+2", "Bachelor's", "Master's"] as const;

export const countries = [
  { slug: "canada", name: "Canada", intakes: "September, January, May" },
  { slug: "usa", name: "USA", intakes: "August, January" },
  { slug: "uk", name: "United Kingdom", intakes: "September, January" },
  { slug: "australia", name: "Australia", intakes: "February, July" },
  { slug: "new-zealand", name: "New Zealand", intakes: "February, July" },
  { slug: "europe", name: "Europe", intakes: "September, February" },
];

/** Europe has a study guide only, with no university or course lists. */
export const listedCountries = countries.filter((c) => c.slug !== "europe");

export const tests = [
  {
    slug: "ielts",
    name: "IELTS",
    fullName: "International English Language Testing System",
    sections: ["Listening", "Reading", "Writing", "Speaking"],
  },
  {
    slug: "pte",
    name: "PTE",
    fullName: "Pearson Test of English",
    sections: ["Speaking and writing", "Reading", "Listening"],
  },
];

export const offices = [
  { slug: "putalisadak", area: "Putalisadak", city: "Kathmandu" },
  { slug: "kamaladi", area: "Kamaladi", city: "Kathmandu" },
  { slug: "new-baneshwor", area: "New Baneshwor", city: "Kathmandu" },
  { slug: "kumaripati", area: "Kumaripati", city: "Lalitpur" },
  { slug: "chitwan", area: "Bharatpur", city: "Chitwan" },
  { slug: "butwal", area: "Butwal", city: "Rupandehi" },
];

export const events = [
  { title: "Canada admissions day", venue: "Putalisadak office" },
  { title: "Meet a UK university representative", venue: "New Baneshwor office" },
  { title: "Australia visa question session", venue: "Online" },
];

export const posts = [
  { slug: "gpa-needed-for-usa", title: "What GPA do you need to study in the USA?" },
  { slug: "australia-dependent-visa", title: "Taking your family on an Australian student visa" },
  { slug: "choosing-canada-or-australia", title: "Canada or Australia: how to compare them" },
];

export const services = [
  {
    name: "Career counselling",
    text: "Work out which course and country fit your grades, budget and plans.",
    points: ["Profile review", "Country and course shortlist", "Budget planning"],
    action: "Ask about counselling",
  },
  {
    name: "Applications",
    text: "Shortlist institutions, prepare documents and track each application.",
    points: ["Document checklist", "Statement of purpose feedback", "Offer tracking"],
    action: "Ask about applications",
  },
  {
    name: "Visa and interview preparation",
    text: "Check your file, explain the requirements and practise the interview.",
    points: ["File check", "Proof of funds guidance", "Mock interviews"],
    action: "Ask about visas",
  },
  {
    name: "Test preparation",
    text: "IELTS and PTE classes with mock tests.",
    points: ["IELTS", "PTE", "Mock tests"],
    action: "Ask about classes",
  },
];

export const steps = [
  { name: "Talk to a counsellor", text: "Bring your transcripts and any test scores." },
  { name: "Choose and apply", text: "Agree a shortlist, then submit applications." },
  { name: "Accept your offer", text: "Pay the deposit and collect your enrolment documents." },
  { name: "Lodge your visa", text: "Submit the file and prepare for the interview." },
  { name: "Get ready to leave", text: "Arrange flights, accommodation and a pre-departure briefing." },
];
