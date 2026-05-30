import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const colleges = [
  {
    name: "IIT Bombay", slug: "iit-bombay", location: "Mumbai", state: "Maharashtra",
    type: "Government", rating: 4.8, totalFees: 900000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "Ph.D"],
    overview: "IIT Bombay, established in 1958, is one of India's premier engineering institutions on a 550-acre Powai campus.",
    placements: { averagePackage: 2200000, highestPackage: 7500000, placementRate: 96, topRecruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs"] },
    facilities: ["Central Library", "Olympic Pool", "Sports Complex", "Research Labs", "Hospital"],
    established: 1958,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 900000, seats: 120 },
      { name: "B.Tech Electrical Engineering", duration: "4 years", fees: 900000, seats: 80 },
      { name: "M.Tech AI & Data Science", duration: "2 years", fees: 450000, seats: 40 },
      { name: "MBA", duration: "2 years", fees: 1200000, seats: 60 },
    ],
  },
  {
    name: "IIT Delhi", slug: "iit-delhi", location: "New Delhi", state: "Delhi",
    type: "Government", rating: 4.7, totalFees: 850000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "Ph.D"],
    overview: "IIT Delhi, founded in 1961, is a top technical institution located in Hauz Khas, New Delhi.",
    placements: { averagePackage: 2000000, highestPackage: 6800000, placementRate: 94, topRecruiters: ["Adobe", "Qualcomm", "Samsung", "Flipkart"] },
    facilities: ["Library", "Sports Complex", "Hostels", "Research Labs", "Medical Centre"],
    established: 1961,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 850000, seats: 110 },
      { name: "B.Tech Mechanical Engineering", duration: "4 years", fees: 850000, seats: 90 },
      { name: "M.Tech Data Science", duration: "2 years", fees: 420000, seats: 30 },
    ],
  },
  {
    name: "IIT Madras", slug: "iit-madras", location: "Chennai", state: "Tamil Nadu",
    type: "Government", rating: 4.8, totalFees: 880000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "M.Sc", "Ph.D"],
    overview: "IIT Madras, established in 1959, is India's top-ranked engineering institution on a forested 617-acre campus.",
    placements: { averagePackage: 2100000, highestPackage: 7000000, placementRate: 95, topRecruiters: ["Apple", "Google", "Uber", "Boston Consulting Group"] },
    facilities: ["Library", "Forest Reserve", "Swimming Pool", "Hostels", "Hospital"],
    established: 1959,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 880000, seats: 100 },
      { name: "MBA", duration: "2 years", fees: 1100000, seats: 60 },
    ],
  },
  {
    name: "BITS Pilani", slug: "bits-pilani", location: "Pilani", state: "Rajasthan",
    type: "Deemed", rating: 4.6, totalFees: 1800000,
    coursesOffered: ["B.E.", "M.E.", "MBA", "M.Sc", "Ph.D"],
    overview: "BITS Pilani, founded in 1964, is known for its dual-degree programmes and the Practice School industry placement.",
    placements: { averagePackage: 1500000, highestPackage: 5200000, placementRate: 90, topRecruiters: ["Microsoft", "Oracle", "Cisco", "Schlumberger"] },
    facilities: ["Library", "Auditorium", "Sports Ground", "Hostels", "Food Court"],
    established: 1964,
    courses: [
      { name: "B.E. Computer Science", duration: "4 years", fees: 1800000, seats: 150 },
      { name: "B.E. Electronics", duration: "4 years", fees: 1800000, seats: 100 },
    ],
  },
  {
    name: "NIT Trichy", slug: "nit-trichy", location: "Tiruchirappalli", state: "Tamil Nadu",
    type: "Government", rating: 4.5, totalFees: 600000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "MCA", "Ph.D"],
    overview: "NIT Trichy, established in 1964, is a top NIT on an 800-acre campus on the Cauvery river.",
    placements: { averagePackage: 1100000, highestPackage: 4200000, placementRate: 88, topRecruiters: ["TCS", "Infosys", "Cognizant", "L&T"] },
    facilities: ["Library", "Sports Complex", "Hostels", "Workshop", "Bank"],
    established: 1964,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 600000, seats: 100 },
      { name: "MBA", duration: "2 years", fees: 350000, seats: 60 },
    ],
  },
  {
    name: "IIM Ahmedabad", slug: "iim-ahmedabad", location: "Ahmedabad", state: "Gujarat",
    type: "Government", rating: 4.9, totalFees: 2800000,
    coursesOffered: ["MBA (PGP)", "MBA (PGPX)", "Ph.D", "Executive MBA"],
    overview: "IIM Ahmedabad, established in 1961, is India's premier business school and one of the top globally.",
    placements: { averagePackage: 3500000, highestPackage: 12000000, placementRate: 100, topRecruiters: ["McKinsey", "BCG", "Bain", "Goldman Sachs"] },
    facilities: ["Library", "Executive Centre", "Sports Complex", "Hostels", "Health Centre"],
    established: 1961,
    courses: [
      { name: "MBA (PGP)", duration: "2 years", fees: 2800000, seats: 385 },
      { name: "MBA (PGPX)", duration: "1 year", fees: 3200000, seats: 65 },
    ],
  },
  {
    name: "VIT Vellore", slug: "vit-vellore", location: "Vellore", state: "Tamil Nadu",
    type: "Deemed", rating: 4.2, totalFees: 1600000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "MCA", "M.Sc"],
    overview: "VIT Vellore, founded in 1984, is known for its FFCS credit system and diverse student body.",
    placements: { averagePackage: 900000, highestPackage: 4400000, placementRate: 82, topRecruiters: ["Wipro", "CTS", "HCL", "Accenture"] },
    facilities: ["Library", "Olympic Pool", "Hostels", "Food Courts", "Hospital"],
    established: 1984,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 1600000, seats: 300 },
      { name: "MBA", duration: "2 years", fees: 1200000, seats: 120 },
    ],
  },
  {
    name: "Delhi University", slug: "delhi-university", location: "New Delhi", state: "Delhi",
    type: "Government", rating: 4.3, totalFees: 120000,
    coursesOffered: ["B.A.", "B.Com", "B.Sc", "M.A.", "LLB", "MBA"],
    overview: "University of Delhi, established in 1922, has 300,000+ students across 86 colleges offering affordable world-class education.",
    placements: { averagePackage: 600000, highestPackage: 2800000, placementRate: 72, topRecruiters: ["Deloitte", "EY", "PwC", "KPMG"] },
    facilities: ["Central Library", "Sports Ground", "Cafeterias", "Labs"],
    established: 1922,
    courses: [
      { name: "B.Com (Honours)", duration: "3 years", fees: 30000, seats: 400 },
      { name: "MBA", duration: "2 years", fees: 120000, seats: 60 },
    ],
  },
];

async function main() {
  console.log("Seeding database…");
  await db.review.deleteMany();
  await db.savedCollege.deleteMany();
  await db.course.deleteMany();
  await db.college.deleteMany();
  await db.user.deleteMany();

  for (const { courses, ...data } of colleges) {
    await db.college.create({
      data: {
        ...data,
        placements: data.placements,
        courses: { create: courses },
      },
    });
  }
  console.log(`Seeded ${colleges.length} colleges.`);
}

main().catch(console.error).finally(() => db.$disconnect());
