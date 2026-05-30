import type { College, CollegeListItem } from "@/types";

type CollegeFull = College & { courses: College["courses"] };

export const MOCK_COLLEGES: CollegeFull[] = [
  {
    id: "clg_iit_bombay", name: "IIT Bombay", slug: "iit-bombay",
    location: "Mumbai", state: "Maharashtra", type: "Government",
    rating: 4.8, totalFees: 900000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "Ph.D"],
    overview: "Indian Institute of Technology Bombay, established in 1958, is one of India's premier engineering institutions. Located on a 550-acre campus in Powai, Mumbai, IIT Bombay is renowned for rigorous academics, cutting-edge research, and outstanding placement records. It consistently ranks among Asia's top technical universities.",
    placements: { averagePackage: 2200000, highestPackage: 7500000, placementRate: 96, topRecruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs", "McKinsey"] },
    facilities: ["Central Library", "Olympic Pool", "Sports Complex", "Research Labs", "Hospital", "Hostels"],
    established: 1958, website: "https://www.iitb.ac.in", imageUrl: null,
    courses: [
      { id: "c1", name: "B.Tech Computer Science", duration: "4 Years", fees: 900000, seats: 120 },
      { id: "c2", name: "B.Tech Electrical Engineering", duration: "4 Years", fees: 900000, seats: 80 },
      { id: "c3", name: "M.Tech AI & Data Science", duration: "2 Years", fees: 450000, seats: 40 },
      { id: "c4", name: "MBA", duration: "2 Years", fees: 1200000, seats: 60 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_iit_delhi", name: "IIT Delhi", slug: "iit-delhi",
    location: "New Delhi", state: "Delhi", type: "Government",
    rating: 4.7, totalFees: 850000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "Ph.D"],
    overview: "Indian Institute of Technology Delhi, founded in 1961 in Hauz Khas, New Delhi, is one of India's most prestigious technical institutions. Spanning 320 acres, IIT Delhi is celebrated for interdisciplinary research and strong industry connections.",
    placements: { averagePackage: 2000000, highestPackage: 6800000, placementRate: 94, topRecruiters: ["Adobe", "Qualcomm", "Samsung", "Flipkart", "D.E. Shaw"] },
    facilities: ["Library", "Sports Complex", "Hostels", "Research Labs", "Medical Centre"],
    established: 1961, website: "https://www.iitd.ac.in", imageUrl: null,
    courses: [
      { id: "c5", name: "B.Tech Computer Science", duration: "4 Years", fees: 850000, seats: 110 },
      { id: "c6", name: "B.Tech Mechanical Engineering", duration: "4 Years", fees: 850000, seats: 90 },
      { id: "c7", name: "M.Tech Data Science", duration: "2 Years", fees: 420000, seats: 30 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_iit_madras", name: "IIT Madras", slug: "iit-madras",
    location: "Chennai", state: "Tamil Nadu", type: "Government",
    rating: 4.8, totalFees: 880000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "M.Sc", "Ph.D"],
    overview: "IIT Madras, established in 1959, is India's top-ranked engineering institution on a forested 617-acre campus in Chennai. It was the first Indian university to host a startup incubator and leads in engineering research output.",
    placements: { averagePackage: 2100000, highestPackage: 7000000, placementRate: 95, topRecruiters: ["Apple", "Google", "Uber", "Boston Consulting Group", "JP Morgan"] },
    facilities: ["Library", "Forest Reserve", "Swimming Pool", "Hostels", "Hospital", "Shopping Complex"],
    established: 1959, website: "https://www.iitm.ac.in", imageUrl: null,
    courses: [
      { id: "c8", name: "B.Tech Computer Science", duration: "4 Years", fees: 880000, seats: 100 },
      { id: "c9", name: "B.Tech Ocean Engineering", duration: "4 Years", fees: 880000, seats: 50 },
      { id: "c10", name: "MBA", duration: "2 Years", fees: 1100000, seats: 60 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_iit_kharagpur", name: "IIT Kharagpur", slug: "iit-kharagpur",
    location: "Kharagpur", state: "West Bengal", type: "Government",
    rating: 4.6, totalFees: 820000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "M.Sc", "BArch", "Ph.D"],
    overview: "IIT Kharagpur, founded in 1951, is the oldest and largest IIT. Spread across a 2,100-acre campus, it offers the broadest range of academic programs in the IIT system including law, architecture, and humanities.",
    placements: { averagePackage: 1900000, highestPackage: 6800000, placementRate: 93, topRecruiters: ["Google", "Microsoft", "Samsung", "ISRO", "L&T"] },
    facilities: ["Library", "Hospital", "Schools", "Golf Course", "Swimming Pool", "Shopping Area"],
    established: 1951, website: "https://www.iitkgp.ac.in", imageUrl: null,
    courses: [
      { id: "c11", name: "B.Tech Computer Science", duration: "4 Years", fees: 820000, seats: 115 },
      { id: "c12", name: "B.Tech Aerospace Engineering", duration: "4 Years", fees: 820000, seats: 45 },
      { id: "c13", name: "MBA", duration: "2 Years", fees: 1000000, seats: 120 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_bits_pilani", name: "BITS Pilani", slug: "bits-pilani",
    location: "Pilani", state: "Rajasthan", type: "Deemed",
    rating: 4.6, totalFees: 1800000,
    coursesOffered: ["B.E.", "M.E.", "MBA", "M.Sc", "Ph.D"],
    overview: "Birla Institute of Technology and Science, Pilani, founded in 1964 by G.D. Birla, is known for its dual-degree programmes and Practice School which places students in top firms for real-world training.",
    placements: { averagePackage: 1500000, highestPackage: 5200000, placementRate: 90, topRecruiters: ["Microsoft", "Oracle", "Cisco", "Schlumberger", "American Express"] },
    facilities: ["Library", "Auditorium", "Sports Ground", "Hostels", "Food Court", "Shopping Centre"],
    established: 1964, website: "https://www.bits-pilani.ac.in", imageUrl: null,
    courses: [
      { id: "c14", name: "B.E. Computer Science", duration: "4 Years", fees: 1800000, seats: 150 },
      { id: "c15", name: "B.E. Electronics & Instrumentation", duration: "4 Years", fees: 1800000, seats: 100 },
      { id: "c16", name: "M.Sc Mathematics", duration: "2 Years", fees: 900000, seats: 40 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_nit_trichy", name: "NIT Trichy", slug: "nit-trichy",
    location: "Tiruchirappalli", state: "Tamil Nadu", type: "Government",
    rating: 4.5, totalFees: 600000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "MCA", "Ph.D"],
    overview: "National Institute of Technology Trichy, established in 1964, is one of India's top NITs on an 800-acre campus along the Cauvery river. Known for strong academics, vibrant campus life, and consistent placement performance.",
    placements: { averagePackage: 1100000, highestPackage: 4200000, placementRate: 88, topRecruiters: ["TCS", "Infosys", "Cognizant", "L&T", "Samsung"] },
    facilities: ["Library", "Sports Complex", "Hostels", "Workshop", "Bank", "Labs"],
    established: 1964, website: "https://www.nitt.edu", imageUrl: null,
    courses: [
      { id: "c17", name: "B.Tech Computer Science", duration: "4 Years", fees: 600000, seats: 100 },
      { id: "c18", name: "B.Tech Civil Engineering", duration: "4 Years", fees: 600000, seats: 80 },
      { id: "c19", name: "MBA", duration: "2 Years", fees: 350000, seats: 60 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_iim_ahmedabad", name: "IIM Ahmedabad", slug: "iim-ahmedabad",
    location: "Ahmedabad", state: "Gujarat", type: "Government",
    rating: 4.9, totalFees: 2800000,
    coursesOffered: ["MBA (PGP)", "MBA (PGPX)", "Ph.D", "Executive MBA"],
    overview: "Indian Institute of Management Ahmedabad, established in 1961, is India's premier business school. Its flagship PGP programme accepts less than 2% of applicants. IIM-A alumni include top CEOs, ministers, and global business leaders.",
    placements: { averagePackage: 3500000, highestPackage: 12000000, placementRate: 100, topRecruiters: ["McKinsey", "BCG", "Bain", "Goldman Sachs", "Amazon"] },
    facilities: ["Library", "Executive Education Centre", "Sports Complex", "Hostels", "Health Centre", "Auditorium"],
    established: 1961, website: "https://www.iima.ac.in", imageUrl: null,
    courses: [
      { id: "c20", name: "MBA (PGP)", duration: "2 Years", fees: 2800000, seats: 385 },
      { id: "c21", name: "MBA (PGPX)", duration: "1 Year", fees: 3200000, seats: 65 },
      { id: "c22", name: "Ph.D Programme", duration: "4-5 Years", fees: 600000, seats: 20 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_vit_vellore", name: "VIT Vellore", slug: "vit-vellore",
    location: "Vellore", state: "Tamil Nadu", type: "Deemed",
    rating: 4.2, totalFees: 1600000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "MCA", "M.Sc"],
    overview: "Vellore Institute of Technology, founded in 1984, is one of India's largest private universities with over 40,000 students. Known for its Fully Flexible Credit System (FFCS) allowing students to customize timetables.",
    placements: { averagePackage: 900000, highestPackage: 4400000, placementRate: 82, topRecruiters: ["Wipro", "CTS", "HCL", "Accenture", "Capgemini"] },
    facilities: ["Library", "Olympic Pool", "Hostels", "Food Courts", "ATMs", "Hospital"],
    established: 1984, website: "https://vit.ac.in", imageUrl: null,
    courses: [
      { id: "c23", name: "B.Tech Computer Science", duration: "4 Years", fees: 1600000, seats: 300 },
      { id: "c24", name: "B.Tech Biomedical Engineering", duration: "4 Years", fees: 1400000, seats: 60 },
      { id: "c25", name: "MBA", duration: "2 Years", fees: 1200000, seats: 120 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_manipal", name: "Manipal Academy of Higher Education", slug: "manipal-university",
    location: "Manipal", state: "Karnataka", type: "Deemed",
    rating: 4.1, totalFees: 1500000,
    coursesOffered: ["MBBS", "B.Tech", "BBA", "MBA", "B.Pharm", "MCA"],
    overview: "Manipal Academy of Higher Education, established in 1953, attracts students from over 57 countries. Located in coastal Karnataka, MAHE is especially renowned for its medical and engineering programmes.",
    placements: { averagePackage: 850000, highestPackage: 4000000, placementRate: 80, topRecruiters: ["Philips", "GE Healthcare", "Infosys", "Wipro", "Apollo Hospitals"] },
    facilities: ["Teaching Hospital", "Library", "Hostels", "Sports Complex", "Food Courts", "Bank"],
    established: 1953, website: "https://manipal.edu", imageUrl: null,
    courses: [
      { id: "c26", name: "MBBS", duration: "5.5 Years", fees: 6000000, seats: 250 },
      { id: "c27", name: "B.Tech CSE", duration: "4 Years", fees: 1500000, seats: 180 },
      { id: "c28", name: "MBA Healthcare Management", duration: "2 Years", fees: 1200000, seats: 60 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_symbiosis", name: "Symbiosis International University", slug: "symbiosis-pune",
    location: "Pune", state: "Maharashtra", type: "Deemed",
    rating: 4.0, totalFees: 1100000,
    coursesOffered: ["BBA", "MBA", "LLB", "B.Tech", "B.Sc"],
    overview: "Symbiosis International University, established in 2002 in Lavale, Pune, is known for management, law, and engineering programmes. With 35,000+ students and a strong international community.",
    placements: { averagePackage: 950000, highestPackage: 3500000, placementRate: 83, topRecruiters: ["Deloitte", "EY", "HDFC Bank", "Amazon", "Reliance"] },
    facilities: ["Library", "Amphitheatre", "Hostels", "Medical Centre", "Food Court"],
    established: 2002, website: "https://www.siu.edu.in", imageUrl: null,
    courses: [
      { id: "c29", name: "BBA", duration: "3 Years", fees: 600000, seats: 180 },
      { id: "c30", name: "MBA International Business", duration: "2 Years", fees: 1100000, seats: 120 },
      { id: "c31", name: "LLB", duration: "3 Years", fees: 550000, seats: 80 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_du", name: "Delhi University", slug: "delhi-university",
    location: "New Delhi", state: "Delhi", type: "Government",
    rating: 4.3, totalFees: 120000,
    coursesOffered: ["B.A.", "B.Com", "B.Sc", "M.A.", "LLB", "MBA"],
    overview: "University of Delhi, established in 1922, has over 300,000 students across 86 colleges offering world-class liberal arts education at highly affordable fees. A top destination for humanities, commerce, and sciences.",
    placements: { averagePackage: 600000, highestPackage: 2800000, placementRate: 72, topRecruiters: ["Deloitte", "EY", "PwC", "KPMG", "HUL"] },
    facilities: ["Central Library", "Sports Ground", "Cafeterias", "Labs", "Auditorium"],
    established: 1922, website: "https://www.du.ac.in", imageUrl: null,
    courses: [
      { id: "c32", name: "B.Com (Honours)", duration: "3 Years", fees: 30000, seats: 400 },
      { id: "c33", name: "B.Sc Computer Science", duration: "3 Years", fees: 45000, seats: 200 },
      { id: "c34", name: "MBA", duration: "2 Years", fees: 120000, seats: 60 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_anna", name: "Anna University", slug: "anna-university",
    location: "Chennai", state: "Tamil Nadu", type: "Government",
    rating: 4.2, totalFees: 300000,
    coursesOffered: ["B.E.", "B.Tech", "M.E.", "M.Tech", "MBA", "MCA"],
    overview: "Anna University, established in 1978, is the largest technical university in Asia by affiliated colleges, with over 550 engineering colleges across Tamil Nadu. The Guindy main campus is a heritage site.",
    placements: { averagePackage: 700000, highestPackage: 3000000, placementRate: 80, topRecruiters: ["TCS", "CTS", "Infosys", "Ford", "Saint-Gobain"] },
    facilities: ["Central Library", "Research Centres", "Hostels", "Sports Ground", "Health Centre"],
    established: 1978, website: "https://www.annauniv.edu", imageUrl: null,
    courses: [
      { id: "c35", name: "B.E. Computer Science", duration: "4 Years", fees: 300000, seats: 120 },
      { id: "c36", name: "B.Tech Information Technology", duration: "4 Years", fees: 300000, seats: 80 },
      { id: "c37", name: "MBA", duration: "2 Years", fees: 200000, seats: 60 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_srm", name: "SRM Institute of Science & Technology", slug: "srm-chennai",
    location: "Chennai", state: "Tamil Nadu", type: "Deemed",
    rating: 4.0, totalFees: 1400000,
    coursesOffered: ["B.Tech", "M.Tech", "MBA", "MBBS", "BCA"],
    overview: "SRM Institute of Science and Technology, founded in 1985 in Kattankulathur near Chennai, is a leading private university with strong research focus and industry collaboration. Alumni work across the globe.",
    placements: { averagePackage: 700000, highestPackage: 3600000, placementRate: 78, topRecruiters: ["TCS", "Infosys", "Wipro", "IBM", "Zoho"] },
    facilities: ["Library", "Hostels", "Swimming Pool", "Gymnasium", "Medical Centre", "Cafeteria"],
    established: 1985, website: "https://www.srmist.edu.in", imageUrl: null,
    courses: [
      { id: "c38", name: "B.Tech CSE with AI", duration: "4 Years", fees: 1400000, seats: 240 },
      { id: "c39", name: "B.Tech Mechanical Engineering", duration: "4 Years", fees: 1200000, seats: 120 },
      { id: "c40", name: "MBA International Business", duration: "2 Years", fees: 1000000, seats: 80 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_amity", name: "Amity University Noida", slug: "amity-noida",
    location: "Noida", state: "Uttar Pradesh", type: "Private",
    rating: 3.8, totalFees: 1200000,
    coursesOffered: ["B.Tech", "MBA", "BBA", "LLB", "B.Sc", "BA"],
    overview: "Amity University, established in 2005, is India's largest private research university with a 150-acre campus in Noida. Offers 200+ programmes across 25+ schools with 150+ clubs and active campus life.",
    placements: { averagePackage: 650000, highestPackage: 2500000, placementRate: 74, topRecruiters: ["TCS", "Wipro", "HCL", "Tech Mahindra", "Genpact"] },
    facilities: ["Smart Library", "Hostels", "Swimming Pool", "Cricket Ground", "Hospital", "Bank"],
    established: 2005, website: "https://www.amity.edu", imageUrl: null,
    courses: [
      { id: "c41", name: "B.Tech CSE", duration: "4 Years", fees: 1200000, seats: 200 },
      { id: "c42", name: "BBA", duration: "3 Years", fees: 600000, seats: 150 },
      { id: "c43", name: "MBA", duration: "2 Years", fees: 1100000, seats: 100 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_christ", name: "CHRIST University Bangalore", slug: "christ-bangalore",
    location: "Bengaluru", state: "Karnataka", type: "Deemed",
    rating: 4.0, totalFees: 500000,
    coursesOffered: ["B.Com", "BBA", "B.Sc", "BA", "MBA", "LLB"],
    overview: "CHRIST (Deemed to be University), established in 1969, is known for holistic education combining academics with character development. Located in central Bengaluru with an excellent reputation for commerce and management.",
    placements: { averagePackage: 600000, highestPackage: 2200000, placementRate: 76, topRecruiters: ["Deloitte", "KPMG", "EY", "Accenture", "Mu Sigma"] },
    facilities: ["Library", "Auditorium", "Sports Courts", "Cafeteria", "Chapel", "Counselling Centre"],
    established: 1969, website: "https://christuniversity.in", imageUrl: null,
    courses: [
      { id: "c44", name: "B.Com (Professional)", duration: "3 Years", fees: 210000, seats: 160 },
      { id: "c45", name: "BBA", duration: "3 Years", fees: 270000, seats: 120 },
      { id: "c46", name: "MBA", duration: "2 Years", fees: 500000, seats: 120 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
  {
    id: "clg_lpu", name: "Lovely Professional University", slug: "lovely-professional-university",
    location: "Phagwara", state: "Punjab", type: "Private",
    rating: 3.7, totalFees: 800000,
    coursesOffered: ["B.Tech", "MBA", "BCA", "BBA", "B.Com", "LLB"],
    overview: "Lovely Professional University, founded in 2005, is India's largest single-campus university with 40,000+ students in Phagwara, Punjab. Known for industry-focused curriculum, world-class sports facilities, and active placement cell.",
    placements: { averagePackage: 550000, highestPackage: 2800000, placementRate: 70, topRecruiters: ["TCS", "Infosys", "Wipro", "Capgemini", "HCL"] },
    facilities: ["World-class Sports Complex", "Library", "Hostels", "Multiple Cafeterias", "Airport Shuttle"],
    established: 2005, website: "https://www.lpu.in", imageUrl: null,
    courses: [
      { id: "c47", name: "B.Tech CSE", duration: "4 Years", fees: 800000, seats: 500 },
      { id: "c48", name: "MBA Marketing", duration: "2 Years", fees: 700000, seats: 200 },
      { id: "c49", name: "BCA", duration: "3 Years", fees: 400000, seats: 300 },
    ],
    reviews: [], isSaved: false, _count: { reviews: 0, savedBy: 0 },
  },
];

// List items (no full courses/reviews arrays needed for cards)
export const MOCK_LIST: CollegeListItem[] = MOCK_COLLEGES.map((c) => { const { courses: _c, reviews: _r, ...rest } = c; void _c; void _r; return rest; });

export function getMockCollege(slugOrId: string): CollegeFull | undefined {
  return MOCK_COLLEGES.find((c) => c.slug === slugOrId || c.id === slugOrId);
}

export function filterMockColleges(params: {
  search?: string; state?: string; type?: string;
  minFees?: number; maxFees?: number; minRating?: number;
  sortBy?: string; page?: number; limit?: number;
}): { colleges: CollegeListItem[]; total: number; totalPages: number; page: number } {
  const { search, state, type, minFees, maxFees, minRating, sortBy = "rating", page = 1, limit = 12 } = params;

  let results = [...MOCK_LIST];

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (c) => c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    );
  }
  if (state) results = results.filter((c) => c.state === state);
  if (type) results = results.filter((c) => c.type === type);
  if (minFees) results = results.filter((c) => c.totalFees >= minFees);
  if (maxFees) results = results.filter((c) => c.totalFees <= maxFees);
  if (minRating) results = results.filter((c) => c.rating >= minRating);

  if (sortBy === "fees_asc") results.sort((a, b) => a.totalFees - b.totalFees);
  else if (sortBy === "fees_desc") results.sort((a, b) => b.totalFees - a.totalFees);
  else if (sortBy === "name") results.sort((a, b) => a.name.localeCompare(b.name));
  else results.sort((a, b) => b.rating - a.rating);

  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const colleges = results.slice((page - 1) * limit, page * limit);
  return { colleges, total, totalPages, page };
}
