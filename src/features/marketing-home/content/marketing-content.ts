export const navItems = ["Work", "FAQ", "Get in touch"] as const;

export const services = [
  {
    name: "AI Engineering",
    detail: "Production agents, model interfaces, evaluation loops, and intelligent workflows."
  },
  {
    name: "Data Infrastructure",
    detail: "Clean pipelines from raw event streams to trusted analytical layers."
  },
  {
    name: "Cloud Systems",
    detail: "Secure deployment primitives, observability, and resilient runtime architecture."
  },
  {
    name: "Full-Stack Platforms",
    detail: "Scalable SaaS surfaces with coherent APIs, dashboards, and admin systems."
  },
  {
    name: "Automation",
    detail: "Back-office systems, scheduled intelligence, task runners, and approvals."
  },
  {
    name: "Analytics",
    detail: "Metrics layers, technical reporting, and decision systems for operators."
  }
] as const;

export const releases = [
  {
    type: "RAG COPILOT",
    date: "RELEASE 03",
    title: "Decision support layer for an enterprise knowledge system",
    body: "Ingested fragmented documents, normalized embeddings, added retrieval evaluation, and shipped a guarded assistant surface for internal operators.",
    stack: ["RAG", "evals", "vector search", "permissions"],
    visual: "dashboard"
  },
  {
    type: "DATA PLANE",
    date: "RELEASE 02",
    title: "Realtime ETL architecture for operational analytics",
    body: "Converted raw product telemetry into reliable warehouse tables, anomaly checks, and live executive dashboards.",
    stack: ["ETL", "dbt", "events", "BI"],
    visual: "pipeline"
  },
  {
    type: "CLOUD CORE",
    date: "RELEASE 01",
    title: "Multi-tenant SaaS foundation with deployment velocity",
    body: "Designed the application runtime, CI/CD flow, queueing layer, and observability model for a scaling platform team.",
    stack: ["Next.js", "queues", "infra", "SLOs"],
    visual: "architecture"
  }
] as const;

export const capabilities = [
  "AI pipelines",
  "RAG systems",
  "Computer vision",
  "ETL architecture",
  "Sensor systems",
  "Scalable deployments",
  "Inference infrastructure",
  "Developer tooling"
] as const;

export const philosophyItems = [
  {
    index: "01",
    title: "Precision over noise.",
    body: "Every decision earns its place in the system."
  },
  {
    index: "02",
    title: "Architecture designed for velocity.",
    body: "Move quickly because the foundation is coherent."
  },
  {
    index: "03",
    title: "Small but dangerous.",
    body: "Three developers focused on high-leverage systems."
  },
  {
    index: "04",
    title: "Everything unlocked.",
    body: "Full-weight open models never quantized. $10 in free credits stretches to $40 on DeepSeek V4 Pro."
  }
] as const;

export const marqueeItems = [
  "AI engineering",
  "RAG copilots",
  "ETL pipelines",
  "inference systems",
  "developer tooling",
  "sensor data",
  "analytics",
  "cloud architecture"
] as const;
