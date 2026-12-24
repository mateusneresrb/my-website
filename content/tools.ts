export type Job = "vdclip" | "pagbank" | "upwork" | "futurium" | "turo";

export const jobColors: Record<Job, string> = {
  vdclip: "#e05500",
  pagbank: "#059669",
  upwork: "#3b82f6",
  futurium: "#a855f7",
  turo: "#ef4444",
};

export type Tool = { name: string; icon: string; jobs: Job[] };

export const tools: Tool[] = [
  { name: "Java", icon: "java", jobs: ["pagbank", "upwork", "futurium", "turo"] },
  { name: "Kotlin", icon: "kotlin", jobs: ["pagbank", "upwork"] },
  { name: "Python", icon: "python", jobs: ["vdclip"] },
  { name: "TypeScript", icon: "typescript", jobs: ["vdclip"] },
  { name: "Spring", icon: "spring", jobs: ["pagbank", "upwork"] },
  { name: "FastAPI", icon: "fastapi", jobs: ["vdclip"] },
  { name: "React", icon: "react", jobs: ["vdclip"] },
  { name: "Kafka", icon: "apachekafka", jobs: ["pagbank"] },
  { name: "PostgreSQL", icon: "postgresql", jobs: ["vdclip", "turo"] },
  { name: "MongoDB", icon: "mongodb", jobs: ["upwork"] },
  { name: "DynamoDB", icon: "amazondynamodb", jobs: ["vdclip"] },
  { name: "Redis", icon: "redis", jobs: ["futurium"] },
  { name: "MariaDB", icon: "mariadb", jobs: ["futurium"] },
  { name: "AWS", icon: "amazonwebservices", jobs: ["vdclip", "pagbank"] },
  { name: "Terraform", icon: "terraform", jobs: ["vdclip"] },
  { name: "Docker", icon: "docker", jobs: ["pagbank", "futurium", "turo"] },
  { name: "Kubernetes", icon: "kubernetes", jobs: ["pagbank", "futurium"] },
  { name: "AWS Lambda", icon: "awslambda", jobs: ["vdclip"] },
  { name: "Cloudflare", icon: "cloudflare", jobs: ["vdclip"] },
  { name: "Linux", icon: "linux", jobs: ["upwork", "futurium"] },
  { name: "Nginx", icon: "nginx", jobs: ["futurium"] },
  { name: "New Relic", icon: "newrelic", jobs: ["vdclip", "pagbank"] },
  { name: "Grafana", icon: "grafana", jobs: ["pagbank"] },
  { name: "Splunk", icon: "chevrons-right", jobs: ["pagbank"] },
  { name: "Prometheus", icon: "prometheus", jobs: ["pagbank"] },
  { name: "JUnit", icon: "junit5", jobs: ["pagbank"] },
  { name: "Selenium", icon: "selenium", jobs: ["upwork", "turo"] },
  { name: "MCP", icon: "modelcontextprotocol", jobs: ["vdclip"] },
  { name: "LLMs", icon: "brain", jobs: ["vdclip"] },
  { name: "OpenCV", icon: "opencv", jobs: ["vdclip"] },
  { name: "FFmpeg", icon: "ffmpeg", jobs: ["vdclip"] },
  { name: "Shopify", icon: "shopify", jobs: ["upwork"] },
];

export const matrixJobs: { id: Job; name: string }[] = [
  { id: "vdclip", name: "VDClip" },
  { id: "pagbank", name: "PagBank" },
  { id: "upwork", name: "Upwork" },
  { id: "futurium", name: "Futurium" },
  { id: "turo", name: "Turo" },
];

export const sharedTools: Tool[] = [
  { name: "Java", icon: "java", jobs: ["pagbank", "upwork", "futurium", "turo"] },
  { name: "Docker", icon: "docker", jobs: ["pagbank", "futurium", "turo"] },
  { name: "Kotlin", icon: "kotlin", jobs: ["pagbank", "upwork"] },
  { name: "Spring", icon: "spring", jobs: ["pagbank", "upwork"] },
  { name: "PostgreSQL", icon: "postgresql", jobs: ["vdclip", "turo"] },
  { name: "AWS", icon: "amazonwebservices", jobs: ["vdclip", "pagbank"] },
  { name: "Kubernetes", icon: "kubernetes", jobs: ["pagbank", "futurium"] },
  { name: "Linux", icon: "linux", jobs: ["upwork", "futurium"] },
  { name: "New Relic", icon: "newrelic", jobs: ["vdclip", "pagbank"] },
  { name: "Selenium", icon: "selenium", jobs: ["upwork", "turo"] },
];

export const alsoUsed =
  "Node.js, JavaScript, Groovy, C, Ruby, Oracle, OpenTelemetry, Jenkins, Atlantis, GCP, Azure, SonarQube";

export const jobStacks: Record<Job, string> = {
  vdclip:
    "Python, FastAPI, PostgreSQL, TypeScript, React, Remotion, AWS, DynamoDB, Terraform, Cloudflare, MCP, pytest",
  pagbank:
    "Java, Kotlin, Spring, Gradle, Kafka, SQL, AWS, Docker, Kubernetes, New Relic, Grafana, Prometheus, Splunk, JUnit, Mockito, PITest",
  upwork: "Java, Kotlin, Spring Boot, Selenium, MongoDB, SQL, Linux, Shopify, React Native",
  turo: "Java, Selenium, PostgreSQL, Docker, WireMock",
  futurium: "Java, Redis, MariaDB, Kubernetes, Docker, Nginx, Linux, VisualVM",
};
