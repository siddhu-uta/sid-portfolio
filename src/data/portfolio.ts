export const profile = {
  name: "Vinayak Siddhu Bandaru",
  short: "Sid",
  role: "Software Engineer",
  location: "Arlington, TX",
  timezone: "America/Chicago",
  github: "https://github.com/siddhu-uta",
  linkedin: "https://www.linkedin.com/in/vinayak-siddhu-bandaru/",
  email: "vinayaksiddhu.devs@gmail.com",
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
};

export const layers = [
  { id: "01", name: "Interface", line: "Make it intuitive.", tech: "React · TypeScript" },
  { id: "02", name: "Services", line: "Make it dependable.", tech: "Java · Spring Boot · FastAPI" },
  { id: "03", name: "Intelligence", line: "Make it meaningful.", tech: "RAG · LLMs · pgvector" },
  { id: "04", name: "Infrastructure", line: "Make it scale.", tech: "AWS · GCP · Kafka · Docker" },
];

export type ProjectKey = "contextflow" | "streamvault" | "commerce";

export const projects: {
  key: ProjectKey;
  name: string;
  category: string;
  tagline: string;
  description: string;
  detail: string;
  stack: string[];
  stages: string[];
  facts: { value: string; label: string }[];
}[] = [
  {
    key: "contextflow",
    name: "ContextFlow",
    category: "AI engineering",
    tagline: "From documents to answers.",
    description:
      "An AI document intelligence platform that turns 400+ documents into grounded, context-aware answers, built on an agentic retrieval workflow with asynchronous ingestion.",
    detail:
      "Kafka separates uploads from parsing and indexing. A retrieval evaluation pipeline checks relevance and answer grounding, while containerized services run on GCP Cloud Run.",
    stack: ["React", "FastAPI", "pgvector", "Kafka", "GCP"],
    stages: ["Documents", "Embeddings", "Retrieval", "Grounded answer"],
    facts: [
      { value: "400+", label: "documents indexed" },
      { value: "Async", label: "ingestion over Kafka" },
    ],
  },
  {
    key: "streamvault",
    name: "StreamVault",
    category: "Distributed systems",
    tagline: "Every event. Accounted for.",
    description:
      "A fault-tolerant event processing platform with authenticated ingestion, asynchronous consumers and resilient failure recovery.",
    detail:
      "Batch consumers use retries, idempotent handling and a dead-letter queue. AWS SAM and GitHub Actions automate infrastructure, with X-Ray and CloudWatch for tracing and troubleshooting.",
    stack: ["AWS Lambda", "SQS", "DynamoDB", "AWS SAM"],
    stages: ["API Gateway", "SQS queue", "Lambda", "DynamoDB"],
    facts: [
      { value: "DLQ", label: "for poison messages" },
      { value: "Idempotent", label: "consumers, safe to redeliver" },
    ],
  },
  {
    key: "commerce",
    name: "Commerce Engine",
    category: "Full-stack engineering",
    tagline: "Transactions meet real time.",
    description:
      "An end-to-end e-commerce platform connecting a React storefront to Spring Boot services, with real-time analytics and low-latency caching.",
    detail:
      "Relational data models support transactional workflows, while Kafka keeps analytics off the request path. Services are containerized on AWS, with Jenkins automating build, test and deployment.",
    stack: ["React", "Spring Boot", "Kafka", "Redis", "AWS"],
    stages: ["React client", "REST API", "Kafka events", "Analytics"],
    facts: [
      { value: "Redis", label: "low-latency caching" },
      { value: "Kafka", label: "analytics off the request path" },
    ],
  },
];

export const experience = [
  {
    org: "State Farm",
    logo: `${import.meta.env.BASE_URL}logos/statefarm.png`,
    role: "Software Engineering Intern",
    kind: "Internship",
    dates: "May – Aug 2026",
    place: "Remote",
    summary:
      "Shipped Java / Spring Boot backend features, designed explicit API contracts, and built more resilient asynchronous workflows with Amazon SQS.",
    impact: [
      { value: "60+", label: "automated tests written" },
      { value: "40%", label: "less manual release overhead" },
    ],
    tools: "JUnit · Mockito · AWS X-Ray · CloudWatch · CI/CD",
  },
  {
    org: "UT Arlington",
    logo: `${import.meta.env.BASE_URL}logos/uta.png`,
    role: "Student Assistant",
    kind: "Campus",
    dates: "Jan – May 2026",
    place: "Arlington, TX",
    summary:
      "Connected students, employers and staff across internal systems. Managed concurrent requests and translated stakeholder needs into clear next steps.",
    impact: [],
    tools: "",
  },
];

export const toolbox = [
  {
    title: "Application engineering",
    items: ["Java", "Python", "TypeScript", "React", "Spring Boot", "FastAPI", "REST APIs"],
  },
  {
    title: "Data & intelligence",
    items: ["PostgreSQL", "Redis", "Kafka", "DynamoDB", "RAG", "LLMs", "pgvector"],
  },
  {
    title: "Cloud & delivery",
    items: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "Observability"],
  },
];

export const education = {
  degree: "MS, Computer Science",
  school: "University of Texas at Arlington",
  dates: "Aug 2025 – May 2027",
};
