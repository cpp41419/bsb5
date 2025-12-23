
import { Provider, CourseUnit, RedFlag, AssessmentMethod, FAQ, StateProfile, Review, CareerTier, Qualification, BlogPost } from './types';

export const QUALIFICATIONS: Qualification[] = [
  {
    code: "BSB40520",
    name: "Certificate IV in Leadership & Management",
    level: "Cert IV",
    description: "Foundational management skills for new or aspiring team leaders.",
    salary_range: { low: "$60,000", high: "$90,000" }
  },
  {
    code: "BSB50820",
    name: "Diploma of Project Management",
    level: "Diploma",
    description: "The industry standard for Project Managers. Master scope, time, cost, and risk.",
    salary_range: { low: "$100,750", high: "$165,790+" }
  }
];

export const PROVIDERS: Provider[] = [
  // BSB40520 Providers
  {
    provider_id: "rto_001",
    name: "Leadership Institute Aus",
    course_code: "BSB40520",
    course_name: "Cert IV in Leadership & Management",
    price_standard: 2450,
    price_current: 2450,
    review_avg: 4.9,
    review_count: 215,
    match_score: 0.95,
    completion_score: 0.92,
    delivery_mode: "Online",
    duration_months: 12,
    features: ["Dedicated Mentor", "BSBPEF402 Included", "Weekly Webinars"],
    red_flag_count: 0,
    description: "A premium provider focused on corporate leadership transitions.",
    pros: ["Dedicated industry mentor", "High-quality video"],
    cons: ["Higher price point", "Strict deadlines"],
    website_url: "#"
  },
  {
    provider_id: "rto_002",
    name: "Budget Skills Direct",
    course_code: "BSB40520",
    course_name: "Certificate IV Leadership",
    price_standard: 990,
    price_current: 799,
    discount_valid_until: "2025-12-30",
    review_avg: 3.8,
    review_count: 540,
    match_score: 0.65,
    completion_score: 0.55,
    delivery_mode: "Online",
    duration_months: 6,
    features: ["Self-paced", "PDF Materials"],
    red_flag_count: 2,
    description: "The budget-conscious choice. No-frills model.",
    pros: ["Lowest price", "Instant access"],
    cons: ["PDF-heavy content", "Email-only support"],
    website_url: "#"
  },
  // BSB50820 Providers (Updated Mock Data)
  {
    provider_id: "rto_tafensw_dip",
    name: "TAFE NSW",
    course_code: "BSB50820",
    course_name: "Diploma of Project Management",
    price_standard: 7500,
    price_current: 2850,
    review_avg: 4.6,
    review_count: 1200,
    match_score: 0.90,
    completion_score: 0.88,
    delivery_mode: "Hybrid",
    duration_months: 12,
    features: ["Subsidised Training", "Gov Backing", "Blended Learning"],
    red_flag_count: 0,
    description: "The gold standard for government-subsidised vocational training in NSW.",
    pros: ["Highly respected", "Gov subsidies", "Practical workshops"],
    cons: ["Administrative bureaucracy", "Limited intake dates"],
    website_url: "#"
  },
  {
    provider_id: "rto_aim_dip",
    name: "Aust. Institute of Management (AIM)",
    course_code: "BSB50820",
    course_name: "Diploma of Project Management",
    price_standard: 4900,
    price_current: 4900,
    review_avg: 4.8,
    review_count: 312,
    match_score: 0.94,
    completion_score: 0.90,
    delivery_mode: "Online",
    duration_months: 12,
    features: ["AIPM Endorsed", "Industry Faculty", "Elite Networking"],
    red_flag_count: 0,
    description: "Premium professional development for career climbers. Endorsed by the AIPM.",
    pros: ["Industry prestige", "Excellent LMS", "Endorsed by AIPM"],
    cons: ["Expensive fee-for-service"],
    website_url: "#"
  },
  {
    provider_id: "rto_national_dip",
    name: "National Training",
    course_code: "BSB50820",
    course_name: "Diploma of Project Management",
    price_standard: 3500,
    price_current: 1975,
    discount_valid_until: "2025-01-15",
    review_avg: 4.2,
    review_count: 420,
    match_score: 0.85,
    completion_score: 0.75,
    delivery_mode: "Online",
    duration_months: 12,
    features: ["Flexible Payment", "Online Only", "Quick Access"],
    red_flag_count: 1,
    description: "Efficient online delivery with aggressive pricing for self-starters.",
    pros: ["Value for money", "Instant enrollment"],
    cons: ["Lower support touchpoints"],
    website_url: "#"
  }
];

export const CORE_UNITS_BSB40520: CourseUnit[] = [
  {
    code: "BSBLDR411",
    title: "Demonstrate leadership in the workplace",
    reframe_title: "How to build a team that doesn't hate you.",
    description: "Align actions with values and build trust.",
    topics: ["Values-based leadership", "Ethical decision making"],
    track_a_app: "Running toolbox talks and leading by example on site.",
    track_b_app: "Motivating direct reports and navigating office politics.",
    track_c_app: "Establishing company culture as a small biz owner."
  },
  {
    code: "BSBOPS402",
    title: "Coordinate business operational plans",
    reframe_title: "Resource allocation and keeping the lights on.",
    description: "Prepare and adjust operational plans.",
    topics: ["Resource planning", "KPI monitoring"],
    track_a_app: "Managing materials and equipment on a job site.",
    track_b_app: "Planning departmental budgets and team resources.",
    track_c_app: "Cash flow planning for daily operations."
  }
];

export const CORE_UNITS_BSB50820: CourseUnit[] = [
  // Project Planning & Strategy
  {
    code: "BSBPMG530",
    cluster: "Project Planning & Strategy",
    title: "Manage project scope",
    reframe_title: "Defining boundaries before they break.",
    description: "Define clear project boundaries and deliverables from the outset, preventing scope creep and managing client expectations.",
    topics: ["Requirements Gathering", "WBS Creation", "Change Control"],
    track_a_app: "Ensuring site variations are documented and billed.",
    track_b_app: "Managing stakeholder expectations in IT rollouts.",
    track_c_app: "Keeping client projects within the original quote."
  },
  {
    code: "BSBPMG531",
    cluster: "Project Planning & Strategy",
    title: "Manage project time",
    reframe_title: "Mastering the Critical Path.",
    description: "Develop realistic schedules, allocate resources efficiently, and track progress using Gantt charts and critical path analysis.",
    topics: ["Gantt Charts", "Critical Path Analysis", "Milestone Tracking"],
    track_a_app: "Coordinating subs to ensure nobody is standing around.",
    track_b_app: "Managing sprint cycles and release deadlines.",
    track_c_app: "Balancing multiple client delivery dates."
  },
  {
    code: "BSBPMG533",
    cluster: "Project Planning & Strategy",
    title: "Manage project cost",
    reframe_title: "Financial control and budget integrity.",
    description: "Accurately estimate project budgets, monitor expenditure, and control costs to stay within financial constraints without compromising quality.",
    topics: ["Cost Estimation", "Budget Monitoring", "Financial Reporting"],
    track_a_app: "Tracking material costs against the BOQ.",
    track_b_app: "Managing departmental CapEx and OpEx budgets.",
    track_c_app: "Ensuring project profitability and cash flow."
  },
  {
    code: "BSBPMG540",
    cluster: "Project Planning & Strategy",
    title: "Manage project integration",
    reframe_title: "Orchestrating the chaos.",
    description: "Orchestrate all project elements (scope, time, cost, quality, resources) to work cohesively towards the overall objective.",
    topics: ["Project Charter", "Integrated Change Control", "Project Closure"],
    track_a_app: "Aligning architectural plans with engineering reality.",
    track_b_app: "Merging software dev, marketing, and sales timelines.",
    track_c_app: "Delivering a full service package to a client."
  },
  // Project Execution & Quality
  {
    code: "BSBPMG532",
    cluster: "Project Execution & Quality",
    title: "Manage project quality",
    reframe_title: "Delivering what was actually promised.",
    description: "Implement quality assurance processes and controls to ensure project deliverables meet defined standards and stakeholder expectations.",
    topics: ["Quality Assurance", "Quality Control", "Continuous Improvement"],
    track_a_app: "Meeting building codes and safety standards.",
    track_b_app: "UAT testing and bug tracking in software.",
    track_c_app: "Ensuring service deliverables meet client specs."
  },
  // Team & Stakeholder Management
  {
    code: "BSBPMG534",
    cluster: "Team & Stakeholder Management",
    title: "Manage project human resources",
    reframe_title: "Building high-performance squads.",
    description: "Build and lead effective project teams, assign roles, foster collaboration, and manage performance to maximize productivity.",
    topics: ["Team Acquisition", "Performance Management", "Conflict Resolution"],
    track_a_app: "Managing a mix of full-time staff and subcontractors.",
    track_b_app: "Leading cross-functional agile teams.",
    track_c_app: "Hiring freelancers for specific project phases."
  },
  {
    code: "BSBPMG535",
    cluster: "Team & Stakeholder Management",
    title: "Manage project information",
    reframe_title: "Communication is currency.",
    description: "Establish clear communication channels to keep all stakeholders informed, manage expectations, and facilitate timely decision-making.",
    topics: ["Communication Plans", "Stakeholder Analysis", "Reporting"],
    track_a_app: "Site diaries and RFI management.",
    track_b_app: "SteerCo reporting and executive updates.",
    track_c_app: "Client status updates and feedback loops."
  },
  // Risk & Compliance
  {
    code: "BSBPMG536",
    cluster: "Risk & Compliance",
    title: "Manage project risk",
    reframe_title: "Predicting the disaster before it happens.",
    description: "Identify potential project risks, assess their impact, and develop mitigation strategies to minimize disruptions.",
    topics: ["Risk Identification", "Qualitative Analysis", "Mitigation Plans"],
    track_a_app: "Anticipating weather delays or supply chain gaps.",
    track_b_app: "Data security and compliance risks.",
    track_c_app: "Liability and contract risks with clients."
  }
];

export const CAREER_PATHWAYS_BSB40520: CareerTier[] = [
  {
    level: "Entry-Level (Cert IV)",
    roles: { general: "Team Leader, Supervisor", construction: "Leading Hand", corporate: "Project Coordinator" },
    salary_range: { low: "$60,000", high: "$80,000" }
  }
];

export const CAREER_PATHWAYS_BSB50820: CareerTier[] = [
  {
    level: "Entry-Level (Diploma Grad)",
    roles: { general: "Project Coordinator", construction: "Site Administrator", corporate: "Junior Project Manager" },
    salary_range: { low: "$59,830", high: "$85,000" }
  },
  {
    level: "Mid-Career (2-5 Years)",
    roles: { general: "Project Manager", construction: "Project Engineer", corporate: "Operations Lead" },
    salary_range: { low: "$100,750", high: "$135,000" }
  },
  {
    level: "Senior-Level (5+ Years)",
    roles: { general: "Senior PM", construction: "Construction Manager", corporate: "Program Manager" },
    salary_range: { low: "$145,000", high: "$165,790+" }
  }
];

export const RED_FLAGS: RedFlag[] = [
  { id: 'duration', label: '“Complete in 2 weeks”', riskWeight: 3, explanation: 'Diplomas require 1200+ hours. 2 weeks is a red flag.' },
  { id: 'assessment', label: '100% multiple choice', riskWeight: 3, explanation: 'Management requires practical demonstration.' }
];

export const STATE_DATA: StateProfile[] = [
  { code: 'NSW', name: 'New South Wales', fundingName: 'Smart & Skilled', fundingStatus: 'Available', insight: 'High demand in construction sectors.' },
  { code: 'VIC', name: 'Victoria', fundingName: 'Skills First', fundingStatus: 'Restricted', insight: 'Check eligibility for upskilling rules.' },
  { code: 'QLD', name: 'Queensland', fundingName: 'Higher Level Skills', fundingStatus: 'Available', insight: 'Subsidies available for priority industries.' },
  { code: 'WA', name: 'Western Australia', fundingName: 'Jobs & Skills WA', fundingStatus: 'Available', insight: 'Focus on mining and infrastructure support.' }
];

export const FAQS: FAQ[] = [
  { question: "Is BSB50820 a license?", answer: "No, it's a nationally recognised qualification. It does not strictly act as a trade license." },
  { question: "Can I be a Project Manager without it?", answer: "Technically yes, but 85% of job ads now list it as a mandatory requirement." }
];

export const ASSESSMENT_METHODS: AssessmentMethod[] = [
  {
    title: "Project Portfolios",
    icon: "FolderOpen",
    description: "Scope docs, risk logs, and budgets.",
    realityCheck: "This is the bulk of the work."
  }
];

export const MOCK_REVIEWS: Review[] = [
  { id: '1', provider_id: 'rto_tafensw_dip', provider_name: 'TAFE NSW', author: 'Project Admin', role: 'Construction', rating: 5, date: '2024-11-20', text: 'Great structure, very practical.', tags: ['Gov Funding', 'Practical'] }
];

export const CONTEXTS = {
  Corporate: { title: "Corporate" },
  Trade: { title: "Trade" },
  SmallBusiness: { title: "Small Business" }
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "asqa-blitz-2025",
    title: "The ASQA Crackdown: Why 'Tick-and-Flick' RTOs are Vanishing",
    excerpt: "The national regulator has launched its most aggressive audit blitz in a decade. Here is what the 'Integrity Unit' is targeting and why your $500 diploma might be worthless.",
    content: [
      "If you've noticed fewer ads for 'Fast Track 2-Week Diplomas' on Facebook lately, it's not a coincidence. The Australian Skills Quality Authority (ASQA) has deployed its new Integrity Unit, and the results are brutal.",
      "For years, certain providers operated on a volume model: enroll students cheaply, provide a PDF textbook, and issue a certificate after a multiple-choice quiz. This devalued the qualification for everyone.",
      "The new standards are strictly enforcing 'Amount of Training' requirements. A Diploma of Project Management (BSB50820) requires approximately 1,200 to 2,400 hours of learning. If a provider claims you can do it in a weekend, they are waving a giant red flag at the regulator.",
      "**What this means for you:** If you hold a qualification from a provider that gets cancelled, your certificate remains valid—but employers are becoming savvy. We are seeing major construction firms blacklist qualifications from known 'mills'. Choose a provider that actually makes you do the work."
    ],
    category: "Regulation",
    author: "James Sterling",
    role: "Editor-in-Chief",
    date: "Oct 12, 2024",
    readTime: "4 min read"
  },
  {
    id: "ai-project-management",
    title: "Project Management in 2025: AI vs The Human Element",
    excerpt: "Will Gemini and ChatGPT replace the Project Manager? No. But they will replace the Project Manager who refuses to use them. Here is the new competency baseline.",
    content: [
      "The administrative burden of Project Management—Gantt chart updates, meeting minutes, risk register maintenance—is collapsing to near-zero cost due to Generative AI.",
      "This doesn't mean the role is dead. It means the *value* of the role has shifted upwards. If your value proposition was 'I am good at updating Excel spreadsheets', you are in trouble.",
      "**The New Core Competencies:**",
      "1. **Stakeholder Negotiation:** AI cannot sit in a room with a furious client and a stressed subcontractor and find a middle ground.",
      "2. **Strategic Alignment:** Ensuring the project actually delivers business value, not just outputs.",
      "3. **Ethical Decision Making:** Algorithms optimize for efficiency, not safety or ethics.",
      "The BSB50820 curriculum is slowly catching up, but the best providers are already integrating AI tools into their 'Manage Project Information' units."
    ],
    category: "Industry",
    author: "Sarah Jenkins",
    role: "Head of Research",
    date: "Nov 03, 2024",
    readTime: "3 min read"
  },
  {
    id: "salary-report-2025",
    title: "2025 Salary Guide: The 'Paper Ceiling' is Real",
    excerpt: "Analysis of 5,000 job ads reveals a hard truth: experience gets you in the room, but the Diploma gets you the pay bracket.",
    content: [
      "We scraped data from Seek, LinkedIn, and Jora for Project Manager roles across Construction, IT, and General Business sectors.",
      "**The findings:** Roles paying over $130,000 AUD now list 'Tertiary Qualification' as Mandatory in 84% of cases, up from 72% in 2022.",
      "We call this the 'Paper Ceiling'. You might have 10 years of experience running sites, but without the formal AQF Level 5 qualification, automated HR filters (ATS) are rejecting your application before a human ever sees it.",
      "The ROI on a BSB50820 remains one of the highest in the education sector. A $3,000 course investment can unlock a $20k-$40k salary bump in the first year alone."
    ],
    category: "Career",
    author: "James Sterling",
    role: "Editor-in-Chief",
    date: "Sep 28, 2024",
    readTime: "5 min read"
  }
];