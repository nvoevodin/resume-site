const base = import.meta.env.BASE_URL;

export const profile = {
  name: "Nikita Voevodin",
  headline: "Senior Data Engineer · Analytics Lead · Full-Stack AI Developer",
  tagline:
    "I build cloud data platforms, automated ETL/OLAP warehouses and production LLM apps — and I like making them fast and cheap to run.",
  bio: [
    "I'm a data engineer and full-stack developer with 8+ years of experience building cloud data platforms, executive dashboards and production AI applications. I've led a Cloudera-to-AWS migration worth roughly $500k a year in savings at Subaru of America, and built the data engineering team behind NYC Taxi & Limousine Commission's open data and analytics.",
    "Most recently I worked as a Staff Site Reliability Engineer at Flock Safety, owning release workflows, CI/CD automation and AI-powered engineering bots. Outside of work I build mobile and web apps (VolleyPal, GeoHut, NaZabore) and wrote a book on R.",
  ],
  location: "Sarasota, FL · Open to fully remote US roles",
  image: `${base}images/profilepic.jpg`,
  email: "voevodin.nv@gmail.com",
  github: "https://github.com/nvoevodin",
  linkedin: "https://www.linkedin.com/in/nvoevodin",
  book: "https://bookdown.org/voevodin_nv/R_Not_the_Best_Practices/",
};

export const stats = [
  { value: "8+", label: "Years in data & software" },
  { value: "~$500k", label: "Yearly cloud savings (Subaru)" },
  { value: "400%+", label: "Reporting speedups (NYC TLC)" },
  { value: "6,000+", label: "Daily claims classified by AI" },
];

export const experience = [
  {
    company: "Flock Safety",
    title: "Staff Site Reliability Engineer",
    period: "May 2025 – Present",
    bullets: [
      "Defined and managed end-to-end software release workflows across device platforms — build execution, validation, rollout strategy and production monitoring.",
      "Built operational dashboards for software versions, rollout progress and device health, partnering with engineering and QA to improve reliability.",
      "Automated manual release tasks with Jenkins pipelines, reusable GitHub Actions workflows and Infrastructure as Code.",
      "Integrated AI into CI/CD build and release pipelines and built AI-powered engineering bots for release workflows and operational triage.",
    ],
  },
  {
    company: "Subaru of America",
    title: "Senior Data Scientist / Engineer",
    period: "Dec 2022 – May 2025",
    bullets: [
      "Led the migration of Big Data and compute workloads from Cloudera to AWS across QA, DEV and PROD, saving ~$500,000 per year.",
      "Refactored legacy database/Apache ETL into serverless medallion architectures on object storage (Parquet, Apache Iceberg, Delta) with Docker-backed SageMaker / RStudio compute.",
      "Shipped two production AI full-stack apps classifying 6,000+ daily repair claims and correspondences at 90%+ accuracy using GPT-4o / GPT-4o-mini chaining.",
      "Managed Azure AI Foundry model selection, fine-tuning and governance, plus Azure Databricks and middleware/API migrations.",
    ],
  },
  {
    company: "NYC Taxi & Limousine Commission",
    title: "Director of Data Engineering & Analytics",
    period: "Apr 2022 – Dec 2022",
    bullets: [
      "Built and led the data engineering and analytics team behind the Policy division, with Agile workflows tracked in Azure DevOps.",
      "Cut multi-hour SQL bottlenecks to seconds by pairing SQL Server with OLAP and local Parquet datasets.",
      "Expanded automated Open Data publishing pipelines, reducing manual FOIL data requests.",
    ],
  },
  {
    company: "NYC Taxi & Limousine Commission",
    title: "Senior Data Engineer (Unit Head) & Senior Data Analyst",
    period: "Oct 2019 – Apr 2022",
    bullets: [
      "Converted AWS Open Data sharing from CSV to Parquet with CloudFront caching and AWS WAF rules — $150,000 saved in hosting/egress over three years.",
      "Designed SQL Server, PostgreSQL, MySQL and ClickHouse warehouse schemas and parallelized R/SQL/Python ETL, improving reporting speed by 400%+.",
      "Built and operated public and internal data apps and dashboards, including TLC Data Hub and State of the Industry.",
    ],
  },
  {
    company: "NYC Taxi & Limousine Commission",
    title: "Data Analyst",
    period: "May 2018 – Oct 2019",
    bullets: [
      "Created apps and dashboards with their own backend databases for agency and public use (DataHub, VinDecoder, Data Meetup).",
      "Ran advanced analyses for agency initiatives such as the Congestion Study and TLC Vehicle Cap.",
    ],
  },
];

export const education = [
  {
    school: "Colin Powell School for Civic and Global Leadership (CUNY)",
    degree: "MPA, Data Analysis",
    period: "2015 – 2017",
  },
  {
    school: "Colin Powell School for Civic and Global Leadership (CUNY)",
    degree: "BA, Political Science & Government",
    period: "2012 – 2015",
  },
  {
    school: "Kaliningrad State Technical University",
    degree: "BS, Economics",
    period: "2008 – 2012",
  },
];

export const skills = [
  {
    group: "Data Engineering & Analytics",
    items: [
      "Python", "SQL", "R", "Parquet", "Apache Iceberg", "Delta Lake", "Medallion Lakehouse",
      "ClickHouse", "DuckDB", "PostgreSQL", "SQL Server", "MySQL", "MongoDB",
      "ETL / ELT", "OLAP", "Tableau", "Power BI", "RShiny",
    ],
  },
  {
    group: "Cloud & Platform",
    items: [
      "AWS (S3, Serverless, SageMaker, CloudFront, WAF, IAM)", "Azure (AI Foundry, Databricks)",
      "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Infrastructure as Code", "CI/CD", "SRE",
    ],
  },
  {
    group: "Full-Stack & AI",
    items: [
      "React", "React Native / Expo", "Node.js", "JavaScript", "HTML / CSS",
      "LLM pipelines (GPT-4o)", "Prompt chaining", "Classification pipelines",
    ],
  },
];

export const projects = [
  {
    title: "VolleyPal",
    tag: "React Native · Node · MySQL · MongoDB · Firebase",
    description: "Cross-platform social network app for volleyball players, built and shipped solo for iOS and Android.",
    url: "https://www.volleypal.site",
  },
  {
    title: "TLC Data Hub",
    tag: "R Shiny · SQL · ClickHouse",
    description: "Public data aggregator and dashboards for NYC taxi and for-hire vehicle data.",
    url: "https://tlcanalytics.shinyapps.io/tlc_dash/",
  },
  {
    title: "NaZabore",
    tag: "React · GraphQL",
    description: "A Russian urban dictionary with a GraphQL backend.",
    url: "https://www.nazabore.site",
  },
  {
    title: "GeoHut",
    tag: "React Native · Express",
    description: "Geofenced employee check-in app available on Google Play.",
    url: "https://play.google.com/store/apps/details?id=com.vcoolstudio.geohut",
  },
  {
    title: "DoublePark",
    tag: "React Native",
    description: "Transportation app for drivers, available on Google Play.",
    url: "https://play.google.com/store/apps/details?id=com.vcoolstudio.doublePark",
  },
  {
    title: "VIN Decoder",
    tag: "Python · R Shiny",
    description: "Vehicle identification number decoder backend used by TLC.",
    url: "https://github.com/nvoevodin/pyDecoder",
  },
  {
    title: "R, Not the Best Practices",
    tag: "Book · R · bookdown",
    description: "A practical, opinionated guide to R written from real analytics work.",
    url: "https://bookdown.org/voevodin_nv/R_Not_the_Best_Practices/",
  },
  {
    title: "Personal AI Assistant",
    tag: "Python · LLM",
    description: "A modular, self-hosted personal AI assistant.",
    url: "https://github.com/nvoevodin/personal-ai-assistant",
  },
];
