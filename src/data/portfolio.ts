export type ProjectCategory = 'AI & Agentic' | 'Cloud & Systems';

export type CredentialCategory = 'Cloud' | 'AI' | 'Engineering & Agile';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  description: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: boolean;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** Optional polyline curve control for feedback loops */
  loop?: 'bottom' | 'top';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  timeframe: string;
  context: string;
  sourceLabel: string;
  githubUrl?: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  metricsNote?: string;
  architecture: {
    caption: string;
    viewBoxWidth: number;
    viewBoxHeight: number;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
}

export interface AdditionalRepo {
  id: string;
  title: string;
  repoName: string;
  url: string;
  language: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  category: CredentialCategory;
}

export const PROFILE = {
  name: 'Muhammad Huzaifa',
  shortRole: 'Software Engineer',
  headline: 'Building cloud-native backends and agentic AI systems.',
  summary:
    'Software Engineer with 3 years of experience deploying scalable backends and AI-powered systems across AWS, Azure, and GCP. Focused on multi-stage LLM pipelines, autonomous agent evaluation, containerization, and resilient distributed engineering.',
  location: 'Karachi, Pakistan',
  email: 'huzaifaa.ayyazz@gmail.com',
  githubUrl: 'https://github.com/Huzaifa-cloud-crypto',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-huzaifa-20b91a361',
  resumePath: '/assets/aistudio/Muhammad_Huzaifa_Resume_c5651d25.pdf',
  resumeFilename: 'Muhammad_Huzaifa_Resume.pdf',
  metrics: [
    { value: '3 Years', label: 'Cloud & AI engineering' },
    { value: '22', label: 'Public GitHub repositories' },
    { value: '3 Clouds', label: 'AWS · Azure · GCP' },
    { value: '11', label: 'Certifications & hackathons' },
  ],
} as const;

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'pitchiq',
    title: 'PitchIQ — Multi-Stage AI Pipeline',
    subtitle: 'Production-deployed chained LLM analysis platform',
    category: 'AI & Agentic',
    timeframe: 'Jan 2026 – Apr 2026',
    context: 'Google AISeekho',
    sourceLabel: 'Production Deployment',
    featured: true,
    summary:
      'Production Node.js/Express backend and React frontend deployed on Google Cloud Run with secure server-side API key management and a 5-stage chained AI pipeline delivering end-to-end analysis in under 2 minutes.',
    highlights: [
      'Deployed containerized Node.js/Express backend and React frontend on Google Cloud Run with strict server-side API key isolation and access controls.',
      'Engineered a 5-stage chained AI pipeline with stage routing logic that balances end-to-end latency and inference cost, finishing full analysis in under 2 minutes.',
      'Shipped publicly and earned 40+ reactions and 1,020+ LinkedIn impressions from the developer community.',
    ],
    stack: ['Node.js', 'Express', 'React', 'Google Cloud Run', 'Multi-Stage AI Pipelines'],
    metricsNote: '< 2 min full analysis · 1,020+ LinkedIn impressions',
    architecture: {
      caption: 'Chained 5-stage inference pipeline fronted by a Cloud Run key-isolating API proxy.',
      viewBoxWidth: 820,
      viewBoxHeight: 260,
      nodes: [
        {
          id: 'client',
          label: 'React Client',
          sublabel: 'Web Frontend',
          layer: 'Presentation',
          description:
            'Browser interface submitting analysis requests, tracking stage progress, and rendering structured final output without exposing credentials.',
          x: 20,
          y: 94,
          w: 114,
          h: 72,
        },
        {
          id: 'proxy',
          label: 'Express Proxy',
          sublabel: 'Cloud Run',
          layer: 'API & Security',
          description:
            'Stateless Node.js/Express container handling request validation, access control, and secure server-side API key injection on Google Cloud Run.',
          x: 168,
          y: 94,
          w: 122,
          h: 72,
          accent: true,
        },
        {
          id: 'router',
          label: 'Stage Router',
          sublabel: 'Latency & Cost',
          layer: 'Orchestration',
          description:
            'Coordinates prompt handoffs and routes each step across cost- and latency-appropriate tiers so total execution consistently completes under 2 minutes.',
          x: 328,
          y: 38,
          w: 128,
          h: 64,
        },
        {
          id: 'pipeline',
          label: '5-Stage Chain',
          sublabel: 'LLM Analysis',
          layer: 'AI Pipeline',
          description:
            'Sequential five-stage inference chain converting raw input into intermediate representations, critique passes, and synthesized recommendations.',
          x: 328,
          y: 150,
          w: 128,
          h: 64,
          accent: true,
        },
        {
          id: 'guard',
          label: 'Output Structurer',
          sublabel: 'Validation',
          layer: 'Evaluation',
          description:
            'Normalizes model responses into predictable schemas and handles stage retries before returning the completed analysis payload.',
          x: 494,
          y: 94,
          w: 136,
          h: 72,
        },
        {
          id: 'result',
          label: 'Final Report',
          sublabel: '< 2 min SLA',
          layer: 'Delivery',
          description:
            'Structured analysis delivered back to the React client ready for interactive inspection.',
          x: 668,
          y: 94,
          w: 132,
          h: 72,
        },
      ],
      edges: [
        { from: 'client', to: 'proxy', label: 'HTTPS' },
        { from: 'proxy', to: 'router' },
        { from: 'router', to: 'pipeline', label: 'Route' },
        { from: 'pipeline', to: 'guard' },
        { from: 'guard', to: 'result' },
        { from: 'router', to: 'guard', dashed: true },
      ],
    },
  },
  {
    id: 'khidmat-ai',
    title: 'Khidmat.ai — Agentic AI Service Orchestrator',
    subtitle: 'Multi-agent service matching for the informal economy',
    category: 'AI & Agentic',
    timeframe: 'May 2026',
    context: 'Google AI Seekho Phase II',
    sourceLabel: 'GitHub Repository',
    githubUrl: 'https://github.com/Huzaifa-cloud-crypto/khidmat-ai',
    featured: true,
    summary:
      'Multi-agent orchestration backend on Google Cloud Run paired with a React Native/Expo mobile client. Coordinates an Intent Agent (Gemini 2.5 Flash), a 10-factor Matching Agent across 60 providers, and a dynamic Pricing Agent with SQLite execution traces.',
    highlights: [
      'Designed an Orchestrator Agent delegating requests across specialized Intent (Gemini 2.5 Flash), 10-factor Matching, and surge-plus-loyalty Pricing agents.',
      'Built full execution observability logging every agent decision via trace storage in SQLite alongside a companion React Native/Expo app with map pins and booking views.',
      'Containerized and deployed the Node.js/Express orchestrator backend to Google Cloud Run with structured JSON REST contracts.',
    ],
    stack: ['Node.js', 'Express', 'Gemini 2.5 Flash', 'Google Cloud Run', 'React Native / Expo', 'SQLite'],
    metricsNote: '10-factor matching · 60 indexed providers · 3 specialist agents',
    architecture: {
      caption: 'Orchestrator delegates user requests across Intent, Matching, and Pricing agents with trace logging.',
      viewBoxWidth: 760,
      viewBoxHeight: 270,
      nodes: [
        {
          id: 'mobile',
          label: 'Expo Mobile',
          sublabel: 'Chat · Map · Logs',
          layer: 'Client',
          description:
            'React Native / Expo app providing natural-language service requests, GPS map view of 60 providers, booking flow, and trace log viewer.',
          x: 24,
          y: 96,
          w: 124,
          h: 74,
        },
        {
          id: 'orch',
          label: 'Orchestrator',
          sublabel: 'Cloud Run API',
          layer: 'Coordinator',
          description:
            'Central Express endpoint (POST /api/service/request) coordinating specialist agent calls, aggregating results, and persisting traces.',
          x: 190,
          y: 96,
          w: 126,
          h: 74,
          accent: true,
        },
        {
          id: 'intent',
          label: 'Intent Agent',
          sublabel: 'Gemini 2.5 Flash',
          layer: 'NLU',
          description:
            'Parses unstructured service requests into structured categories, urgency, location context, and job complexity attributes.',
          x: 368,
          y: 26,
          w: 146,
          h: 62,
        },
        {
          id: 'match',
          label: 'Matching Agent',
          sublabel: '10-Factor Rank',
          layer: 'Ranking',
          description:
            'Scores 60 service providers across a weighted 10-factor rubric balancing proximity, skill fit, reliability, and availability.',
          x: 368,
          y: 104,
          w: 146,
          h: 62,
          accent: true,
        },
        {
          id: 'price',
          label: 'Pricing Agent',
          sublabel: 'Surge & Loyalty',
          layer: 'Economics',
          description:
            'Computes transparent price estimates based on service complexity rules, real-time demand adjustments, and loyalty modifiers.',
          x: 368,
          y: 182,
          w: 146,
          h: 62,
        },
        {
          id: 'traces',
          label: 'SQLite Traces',
          sublabel: 'Agent Audit Log',
          layer: 'Observability',
          description:
            'Records every prompt, decision factor, latency measurement, and pricing breakdown via logTrace() for transparent evaluation.',
          x: 570,
          y: 96,
          w: 158,
          h: 74,
        },
      ],
      edges: [
        { from: 'mobile', to: 'orch', label: 'REST' },
        { from: 'orch', to: 'intent' },
        { from: 'orch', to: 'match' },
        { from: 'orch', to: 'price' },
        { from: 'intent', to: 'traces', dashed: true },
        { from: 'match', to: 'traces', dashed: true },
        { from: 'price', to: 'traces', dashed: true },
      ],
    },
  },
  {
    id: 'rl-gym-scheduler',
    title: 'RL Gym — Distributed Job Scheduler',
    subtitle: 'Coding-agent benchmark with black-box contract verification',
    category: 'Cloud & Systems',
    timeframe: 'Nov 2026',
    context: 'RL Gym Benchmark',
    sourceLabel: 'GitHub Repository',
    githubUrl:
      'https://github.com/Huzaifa-cloud-crypto/Build-a-Real-World-Software-Engineering-RL-Gym-for-Coding-Agents',
    summary:
      'Repository-level software engineering benchmark designed to evaluate autonomous AI coding agents implementing a file-backed distributed CLI job scheduler against strict correctness and crash-recovery guarantees.',
    highlights: [
      'Specified deterministic time injection (--now ISO8601 and SCHEDULER_FAKE_NOW) for repeatable black-box testing of retries and lease expirations.',
      'Enforced atomic state persistence via temp-file writes and rename operations, idempotent keyed enqueueing, and a store-wide mutex preventing double-claims.',
      'Tested exponential backoff (1000 * 2^(attempts - 1)), dead-letter queue routing, and SIGKILL crash recovery once lock leases expire.',
    ],
    stack: ['TypeScript', 'Node.js', 'Concurrency', 'Fault Tolerance', 'Black-Box Evaluation'],
    metricsNote: '6 distributed invariants verified via black-box harness',
    architecture: {
      caption: 'Reference contract verified under deterministic clock injection, concurrency, and SIGKILL faults.',
      viewBoxWidth: 820,
      viewBoxHeight: 268,
      nodes: [
        {
          id: 'cli',
          label: 'CLI Enqueue',
          sublabel: 'Idempotent Key',
          layer: 'Ingress',
          description:
            'Accepts keyed jobs with deterministic --now timestamps and deduplicates submissions unless --force revives a dead-letter entry.',
          x: 20,
          y: 94,
          w: 116,
          h: 72,
        },
        {
          id: 'mutex',
          label: 'Store Mutex',
          sublabel: 'Lock Lease',
          layer: 'Concurrency',
          description:
            'Prevents concurrent workers from double-claiming tasks or producing lost writes during parallel queue mutations.',
          x: 168,
          y: 94,
          w: 118,
          h: 72,
          accent: true,
        },
        {
          id: 'state',
          label: 'Atomic Store',
          sublabel: 'Temp + Rename',
          layer: 'Persistence',
          description:
            'Persists scheduler state using atomic write-to-temp plus fs.renameSync so crashes never leave torn JSON files or leftover temps.',
          x: 324,
          y: 36,
          w: 128,
          h: 64,
        },
        {
          id: 'worker',
          label: 'Worker Lease',
          sublabel: 'Crash Recovery',
          layer: 'Execution',
          description:
            'Tracks lock_expires_at deadlines so jobs abandoned by a SIGKILL’d worker are safely reclaimed by healthy workers.',
          x: 324,
          y: 152,
          w: 128,
          h: 64,
        },
        {
          id: 'backoff',
          label: 'Backoff / DLQ',
          sublabel: 'Exp. Retry Policy',
          layer: 'Resilience',
          description:
            'Applies 1000 * 2^(attempts - 1) ms retry backoff and routes jobs to the dead-letter queue once attempts reach max_retries.',
          x: 490,
          y: 94,
          w: 128,
          h: 72,
          accent: true,
        },
        {
          id: 'verifier',
          label: 'RL Verifier',
          sublabel: 'Black-Box Suite',
          layer: 'Evaluation',
          description:
            'Private evaluation suite scoring agent-built implementations strictly on observable scheduler behavior and edge-case invariants.',
          x: 656,
          y: 94,
          w: 144,
          h: 72,
        },
      ],
      edges: [
        { from: 'cli', to: 'mutex' },
        { from: 'mutex', to: 'state' },
        { from: 'mutex', to: 'worker' },
        { from: 'worker', to: 'backoff' },
        { from: 'backoff', to: 'worker', loop: 'bottom', label: 'Retry', dashed: true },
        { from: 'state', to: 'verifier', dashed: true },
        { from: 'backoff', to: 'verifier' },
      ],
    },
  },
  {
    id: 'rag-placement-analyzer',
    title: 'RAG Placement Readiness Analyzer',
    subtitle: 'Grounded resume-to-JD gap analysis with cross-encoder re-ranking',
    category: 'AI & Agentic',
    timeframe: 'Aug 2026',
    context: 'Open-Source Engineering',
    sourceLabel: 'GitHub Repository',
    githubUrl: 'https://github.com/Huzaifa-cloud-crypto/rag-placement-analyzer',
    summary:
      'End-to-end Retrieval-Augmented Generation platform comparing resumes against job descriptions with ChromaDB, cross-encoder re-ranking, local Ollama or OpenAI generation, FastAPI, RAGAS evaluation, and Dockerized deployment.',
    highlights: [
      'Implemented document ingestion (pypdf, python-docx), recursive chunking, dense embeddings (all-MiniLM-L6-v2), and persistent ChromaDB vector storage.',
      'Added ms-marco-MiniLM-L-6-v2 cross-encoder re-ranking plus retrieval evaluation benchmarks (Precision@K, Recall@K, MRR, NDCG, and RAGAS).',
      'Packaged FastAPI backend, frontend dashboard, and Nginx reverse proxy via Docker and Docker Compose with Ollama (llama3.1:8b) and OpenAI fallback.',
    ],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'Sentence Transformers', 'Ollama / OpenAI', 'RAGAS', 'Docker'],
    metricsNote: 'Precision@K · Recall@K · MRR · NDCG · RAGAS',
    architecture: {
      caption: 'Grounded RAG workflow combining dense retrieval, cross-encoder re-ranking, and quantitative evaluation.',
      viewBoxWidth: 820,
      viewBoxHeight: 260,
      nodes: [
        {
          id: 'ingest',
          label: 'PDF / DOCX',
          sublabel: 'Parser & Chunker',
          layer: 'Ingestion',
          description:
            'Extracts text from resumes and job descriptions via pypdf and python-docx, then splits passages with RecursiveCharacterTextSplitter.',
          x: 20,
          y: 94,
          w: 116,
          h: 72,
        },
        {
          id: 'embed',
          label: 'Embeddings',
          sublabel: 'MiniLM-L6-v2',
          layer: 'Vectorization',
          description:
            'Encodes document chunks into dense semantic vectors using sentence-transformers for similarity retrieval.',
          x: 168,
          y: 94,
          w: 116,
          h: 72,
        },
        {
          id: 'chroma',
          label: 'ChromaDB',
          sublabel: 'Persistent Store',
          layer: 'Vector DB',
          description:
            'Local persistent vector database supporting fast candidate retrieval across uploaded resume and job description collections.',
          x: 320,
          y: 38,
          w: 128,
          h: 64,
          accent: true,
        },
        {
          id: 'rerank',
          label: 'Cross-Encoder',
          sublabel: 'MS-MARCO Rerank',
          layer: 'Precision Layer',
          description:
            'Re-scores top-K retrieved pairs with cross-encoder/ms-marco-MiniLM-L-6-v2 to elevate high-signal skill evidence.',
          x: 320,
          y: 150,
          w: 128,
          h: 64,
        },
        {
          id: 'llm',
          label: 'Gap Analyzer',
          sublabel: 'Ollama / OpenAI',
          layer: 'Generation',
          description:
            'Generates grounded skill-gap findings and recommendations strictly anchored to retrieved context via Llama 3.1 8B or OpenAI fallback.',
          x: 486,
          y: 94,
          w: 128,
          h: 72,
          accent: true,
        },
        {
          id: 'eval',
          label: 'RAGAS Eval',
          sublabel: 'MRR · NDCG · P@K',
          layer: 'Quality',
          description:
            'Automated benchmark suite measuring Precision@K, Recall@K, MRR, NDCG, and grounding quality across retrieval changes.',
          x: 652,
          y: 94,
          w: 148,
          h: 72,
        },
      ],
      edges: [
        { from: 'ingest', to: 'embed' },
        { from: 'embed', to: 'chroma' },
        { from: 'chroma', to: 'rerank', label: 'Top-K' },
        { from: 'rerank', to: 'llm' },
        { from: 'llm', to: 'eval', dashed: true },
      ],
    },
  },
  {
    id: 'aws-simulearn',
    title: 'AWS SimuLearn Cloud Infrastructure Labs',
    subtitle: 'Secure, fault-tolerant serverless & networked AWS topologies',
    category: 'Cloud & Systems',
    timeframe: '2026',
    context: 'Amazon Web Services',
    sourceLabel: 'Cloud Architecture Labs',
    summary:
      'Hands-on AWS Solutions Architect and Serverless architecture labs covering VPC networking, EC2 Auto Scaling, Lambda event-driven workflows, Cognito authentication, WAF edge protection, and automated CodePipeline deployments.',
    highlights: [
      'Provisioned EC2, VPC subnets, Lambda functions, API Gateway, SNS fan-out, and Cognito identity flows for secure event-driven workloads.',
      'Configured AWS WAF rules and CodePipeline CI/CD automation alongside Auto Scaling Groups and Load Balancers for high availability.',
      'Completed a timed AWS Serverless microcredential lab focused on live troubleshooting and cost/performance optimization.',
    ],
    stack: ['AWS EC2', 'VPC', 'Lambda', 'API Gateway', 'SNS', 'Cognito', 'WAF', 'CodePipeline'],
    metricsNote: 'AWS Well-Architected Proficient · Solutions Architect Lab',
    architecture: {
      caption: 'Defense-in-depth AWS reference topology combining edge WAF, VPC auto scaling, serverless events, and CI/CD.',
      viewBoxWidth: 760,
      viewBoxHeight: 266,
      nodes: [
        {
          id: 'waf',
          label: 'WAF & Cognito',
          sublabel: 'Edge Auth Layer',
          layer: 'Security',
          description:
            'Blocks malicious traffic patterns at the edge while authenticating users via Cognito token-based identity pools.',
          x: 24,
          y: 96,
          w: 126,
          h: 72,
          accent: true,
        },
        {
          id: 'apigw',
          label: 'API Gateway',
          sublabel: '& Load Balancer',
          layer: 'Ingress',
          description:
            'Routes REST invocations to serverless functions and distributes HTTP traffic across healthy EC2 targets.',
          x: 190,
          y: 96,
          w: 126,
          h: 72,
        },
        {
          id: 'ec2',
          label: 'VPC + EC2 ASG',
          sublabel: 'Multi-AZ Fleet',
          layer: 'Compute',
          description:
            'Private/public VPC subnets hosting auto-scaled EC2 instances engineered for fault tolerance and elastic demand.',
          x: 364,
          y: 34,
          w: 136,
          h: 64,
        },
        {
          id: 'lambda',
          label: 'AWS Lambda',
          sublabel: 'Serverless API',
          layer: 'Serverless',
          description:
            'Stateless event-driven compute triggered asynchronously or via API Gateway with least-privilege IAM roles.',
          x: 364,
          y: 162,
          w: 136,
          h: 64,
          accent: true,
        },
        {
          id: 'sns',
          label: 'Amazon SNS',
          sublabel: 'Event Fan-Out',
          layer: 'Messaging',
          description:
            'Decouples producers and downstream notification or worker subscribers for resilient asynchronous processing.',
          x: 548,
          y: 162,
          w: 124,
          h: 64,
        },
        {
          id: 'cicd',
          label: 'CodePipeline',
          sublabel: 'Automated CI/CD',
          layer: 'Delivery',
          description:
            'Automated build, validation, and staged deployment pipeline rolling out infrastructure and app updates safely.',
          x: 548,
          y: 34,
          w: 124,
          h: 64,
        },
      ],
      edges: [
        { from: 'waf', to: 'apigw' },
        { from: 'apigw', to: 'ec2' },
        { from: 'apigw', to: 'lambda' },
        { from: 'lambda', to: 'sns', label: 'Publish' },
        { from: 'cicd', to: 'ec2', dashed: true, label: 'Deploy' },
        { from: 'cicd', to: 'lambda', dashed: true },
      ],
    },
  },
  {
    id: 'agentic-pee',
    title: 'Agentic AI System — Planner-Executor-Evaluator',
    subtitle: 'Autonomous multi-step loop with tool calling and evaluation',
    category: 'AI & Agentic',
    timeframe: 'May 2026',
    context: 'National AI Hackathon',
    sourceLabel: 'Hackathon Architecture',
    summary:
      'Modular multi-step agentic system built with Python and the Claude API implementing explicit task decomposition, tool-invoking execution, and self-checking output evaluation loops.',
    highlights: [
      'Architected clean separation between Planner, Executor, and Evaluator stages so reasoning, tool calls, and quality checks stay independently testable.',
      'Built iterative refinement loops allowing failed evaluator assertions to feed targeted corrections back to the executor.',
      'Structured reusable Python modules to swap tool adapters and evaluation rubrics with minimal orchestration changes.',
    ],
    stack: ['Python', 'Claude API', 'Agentic Workflows', 'Tool Calling', 'AI Evaluation'],
    architecture: {
      caption: 'Closed-loop Planner–Executor–Evaluator cycle with targeted validation retries.',
      viewBoxWidth: 820,
      viewBoxHeight: 260,
      nodes: [
        {
          id: 'goal',
          label: 'User Objective',
          sublabel: 'Task Input',
          layer: 'Input',
          description:
            'High-level natural language objective paired with constraints and success criteria entering the autonomous loop.',
          x: 20,
          y: 88,
          w: 128,
          h: 72,
        },
        {
          id: 'planner',
          label: 'Planner Agent',
          sublabel: 'Decomposition',
          layer: 'Reasoning',
          description:
            'Breaks complex objectives into ordered subtasks with explicit dependencies and required tool capabilities.',
          x: 182,
          y: 88,
          w: 130,
          h: 72,
          accent: true,
        },
        {
          id: 'executor',
          label: 'Executor Agent',
          sublabel: 'Tool Invocation',
          layer: 'Action',
          description:
            'Runs individual subtasks using modular Python tool adapters and captures structured execution observations.',
          x: 346,
          y: 88,
          w: 130,
          h: 72,
        },
        {
          id: 'evaluator',
          label: 'Evaluator Agent',
          sublabel: 'Output Checks',
          layer: 'Validation',
          description:
            'Validates intermediate and final outputs against quality criteria; rejects incomplete outputs and triggers corrective iterations.',
          x: 510,
          y: 88,
          w: 130,
          h: 72,
          accent: true,
        },
        {
          id: 'done',
          label: 'Verified Output',
          sublabel: 'Final Delivery',
          layer: 'Output',
          description:
            'Returns the validated result only after passing evaluator criteria or exhausting bounded retry steps.',
          x: 674,
          y: 88,
          w: 126,
          h: 72,
        },
      ],
      edges: [
        { from: 'goal', to: 'planner' },
        { from: 'planner', to: 'executor', label: 'Subtasks' },
        { from: 'executor', to: 'evaluator', label: 'Artifacts' },
        { from: 'evaluator', to: 'done', label: 'Pass' },
        { from: 'evaluator', to: 'executor', loop: 'bottom', label: 'Refine on fail', dashed: true },
      ],
    },
  },
  {
    id: 'flowsync-ai',
    title: 'FlowSync AI — Document Triage Agent',
    subtitle: 'Automated request classification, prioritization, and routing',
    category: 'AI & Agentic',
    timeframe: 'Sep 2026',
    context: 'Productivity Automation',
    sourceLabel: 'GitHub Repository',
    githubUrl: 'https://github.com/Huzaifa-cloud-crypto/flowsync-ai',
    summary:
      'Python and Streamlit workflow automation agent backed by the Gemini API and FAISS vector search to ingest unstructured operational requests, extract entities, assign business-rule priorities, and draft contextual responses.',
    highlights: [
      'Combined LLM intent classification with FAISS semantic retrieval to ground categorization and routing decisions on historical operational context.',
      'Automated entity extraction, rule-based urgency scoring, and drafted follow-up replies through a clean Streamlit triage interface.',
      'Engineered to reduce manual ticket sorting time by 75% and cut initial response latency from hours to under 30 seconds.',
    ],
    stack: ['Python', 'Streamlit', 'Gemini API', 'FAISS', 'RAG'],
    metricsNote: 'Target: 75% triage reduction · < 30s initial response',
    architecture: {
      caption: 'Ingestion pipeline pairing FAISS similarity lookup with Gemini intent classification and routing rules.',
      viewBoxWidth: 760,
      viewBoxHeight: 256,
      nodes: [
        {
          id: 'intake',
          label: 'Request Intake',
          sublabel: 'Streamlit UI',
          layer: 'Input',
          description:
            'Accepts raw support tickets, operational requests, or unstructured text documents for immediate triage.',
          x: 24,
          y: 90,
          w: 126,
          h: 72,
        },
        {
          id: 'faiss',
          label: 'FAISS Index',
          sublabel: 'Vector Retrieval',
          layer: 'Memory',
          description:
            'Retrieves similar past requests and routing policies to anchor classification and response drafting in domain context.',
          x: 192,
          y: 34,
          w: 132,
          h: 64,
        },
        {
          id: 'classifier',
          label: 'Intent Engine',
          sublabel: 'Gemini API',
          layer: 'Classification',
          description:
            'Extracts structured entities, detects user intent, and assigns standardized request categories.',
          x: 192,
          y: 148,
          w: 132,
          h: 64,
          accent: true,
        },
        {
          id: 'rules',
          label: 'Priority Rules',
          sublabel: 'SLA Routing',
          layer: 'Decision',
          description:
            'Applies deterministic business rules over extracted severity and department tags to assign queue priority.',
          x: 374,
          y: 90,
          w: 136,
          h: 72,
        },
        {
          id: 'draft',
          label: 'Response Draft',
          sublabel: 'Action & Route',
          layer: 'Output',
          description:
            'Generates a contextual reply draft alongside routing metadata ready for immediate team dispatch.',
          x: 556,
          y: 90,
          w: 164,
          h: 72,
          accent: true,
        },
      ],
      edges: [
        { from: 'intake', to: 'faiss' },
        { from: 'intake', to: 'classifier' },
        { from: 'faiss', to: 'classifier', dashed: true },
        { from: 'classifier', to: 'rules' },
        { from: 'rules', to: 'draft', label: '< 30s' },
      ],
    },
  },
  {
    id: 'skyfleet-commander',
    title: 'SkyFleet Commander (AGDRONE)',
    subtitle: 'Swarm intelligence & collision avoidance in C# .NET 10',
    category: 'Cloud & Systems',
    timeframe: 'May 2026',
    context: 'Object-Oriented Systems',
    sourceLabel: 'GitHub Repository',
    githubUrl: 'https://github.com/Huzaifa-cloud-crypto/SkyFleet-Commander',
    summary:
      'Centralized C# .NET 10 desktop fleet management application coordinating heterogeneous UAVs with geometric V-shape swarm formation calculations, Euclidean collision avoidance, and polymorphic drone specialization.',
    highlights: [
      'Built swarm deployment algorithms mathematically arranging selected drones into V-shape formations while dispatching polymorphic hardware duties.',
      'Implemented real-time Euclidean proximity monitoring enforcing a 5.0-unit safety radius with autonomous separation overrides and warning logs.',
      'Modeled specialized fleet classes (Delivery, Medical, Surveillance, Agricultural, High-Speed Racing) backed by a unified mission activity console.',
    ],
    stack: ['C#', '.NET 10', 'OOP Architecture', 'Swarm Algorithms', 'Desktop UI'],
    metricsNote: '5.0-unit safety radius · 5 polymorphic UAV classes',
    architecture: {
      caption: 'Centralized fleet coordinator applying geometric swarm formations and continuous safety-radius checks.',
      viewBoxWidth: 760,
      viewBoxHeight: 256,
      nodes: [
        {
          id: 'console',
          label: 'Command UI',
          sublabel: 'Main / Fleet Forms',
          layer: 'Operator',
          description:
            'Desktop control forms for registering UAVs, dispatching swarm formations, and monitoring fleet telemetry.',
          x: 24,
          y: 90,
          w: 130,
          h: 72,
        },
        {
          id: 'models',
          label: 'UAV Hierarchy',
          sublabel: 'Polymorphic OOP',
          layer: 'Domain Model',
          description:
            'Shared base abstractions specialized across Delivery, Medical, Surveillance, Agricultural, and Racing drones.',
          x: 196,
          y: 90,
          w: 132,
          h: 72,
        },
        {
          id: 'swarm',
          label: 'Swarm Engine',
          sublabel: 'V-Shape Geometry',
          layer: 'Coordination',
          description:
            'Calculates relative offsets for coordinated multi-drone formations and assigns mission tasks dynamically.',
          x: 372,
          y: 34,
          w: 140,
          h: 64,
          accent: true,
        },
        {
          id: 'collision',
          label: 'Safety Monitor',
          sublabel: 'Euclidean Check',
          layer: 'Avoidance',
          description:
            'Continuously evaluates pairwise X/Y distances; overrides coordinates whenever drones breach the 5.0-unit safety threshold.',
          x: 372,
          y: 148,
          w: 140,
          h: 64,
          accent: true,
        },
        {
          id: 'storage',
          label: 'DB & Mission Log',
          sublabel: 'Activity Feed',
          layer: 'Persistence',
          description:
            'Persists fleet registry state via DatabaseManager and records color-coded warnings and mission events.',
          x: 560,
          y: 90,
          w: 162,
          h: 72,
        },
      ],
      edges: [
        { from: 'console', to: 'models' },
        { from: 'models', to: 'swarm' },
        { from: 'models', to: 'collision' },
        { from: 'swarm', to: 'storage' },
        { from: 'collision', to: 'storage', label: 'Alerts', dashed: true },
      ],
    },
  },
];

export const ADDITIONAL_REPOS: AdditionalRepo[] = [
  {
    id: 'career-copilot',
    title: 'AI Career Copilot',
    repoName: 'CAREER-COPILOT-ACTAI',
    url: 'https://github.com/Huzaifa-cloud-crypto/CAREER-COPILOT-ACTAI',
    language: 'TypeScript · React 19 · Express · Firestore',
    description:
      'Full-stack career mentor translating resumes and job targets into ATS feedback, skill-gap maps, and interview preparation roadmaps with Gemini API.',
  },
  {
    id: 'smart-crm',
    title: 'Smart Personal CRM',
    repoName: 'smart-personal-crm',
    url: 'https://github.com/Huzaifa-cloud-crypto/smart-personal-crm',
    language: 'Python · Django · PostgreSQL / SQLite',
    description:
      'Relational networking database system with custom User auth, Contact and Interaction models, unique constraints, indexes, and dual SQLite/PostgreSQL support.',
  },
  {
    id: 'api-platform',
    title: 'API Development Platform',
    repoName: 'nodejs-react',
    url: 'https://github.com/Huzaifa-cloud-crypto/nodejs-react',
    language: 'React · Node.js · Express · Axios',
    description:
      'Postman-style HTTP testing workspace featuring a server-side CORS-bypass proxy, request builder, latency tracking, and formatted JSON inspection.',
  },
  {
    id: 'chess-engine',
    title: 'Chess Engine',
    repoName: 'chess-engine',
    url: 'https://github.com/Huzaifa-cloud-crypto/chess-engine',
    language: 'TypeScript · Web App',
    description:
      'Interactive browser-based chess engine application exploring board representation, move validation, and responsive gameplay UI.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages & Frameworks',
    items: ['Python', 'TypeScript', 'Bash', 'C++', 'C# / .NET 10', 'Node.js', 'Express', 'React', 'React Native / Expo', 'FastAPI', 'Django', 'Streamlit'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    items: [
      'AWS (EC2, S3, IAM, VPC, RDS, Lambda, ECS, DynamoDB, CloudWatch, API Gateway, SNS, Cognito, WAF, CodePipeline, Auto Scaling)',
      'Azure (Functions, AKS, DevOps, Azure AI)',
      'GCP (Cloud Run, BigQuery, GKE)',
    ],
  },
  {
    id: 'infra',
    title: 'Infrastructure & Security',
    items: ['Linux Administration', 'Docker & Docker Compose', 'Kubernetes', 'Nginx', 'GitHub Actions CI/CD', 'IAM & Network Security', 'Secure API Key Management'],
  },
  {
    id: 'ai',
    title: 'AI & Agentic Systems',
    items: ['Agentic AI Workflows', 'Multi-Stage AI Pipelines', 'AI Evaluation & RAGAS', 'Claude API', 'Gemini API', 'Cross-Encoder Re-Ranking', 'Task Decomposition & Validation', 'Data Annotation'],
  },
  {
    id: 'database',
    title: 'Databases & Vector Stores',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase Firestore', 'SQLite', 'DynamoDB', 'Amazon RDS', 'ChromaDB', 'FAISS'],
  },
  {
    id: 'architecture',
    title: 'Architecture & Platforms',
    items: ['Microservices Architecture', 'MVC', 'OOP & Design Patterns', 'Distributed Fault Tolerance', 'Salesforce'],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  { title: 'Google AI Professional Certificate', issuer: 'Coursera / Google', date: '2026', category: 'AI' },
  { title: 'Microsoft Certified: Transformation Leader (AB-731)', issuer: 'Microsoft', date: '2026', category: 'AI' },
  { title: 'AWS Well-Architected Proficient', issuer: 'Amazon Web Services', date: 'Apr 2026', category: 'Cloud' },
  { title: 'AWS Solutions Architect', issuer: 'AWS SimuLearn', date: '2026', category: 'Cloud' },
  { title: 'Microsoft Azure AI Fundamentals (AI-900)', issuer: 'Microsoft', date: '2026', category: 'AI' },
  { title: 'Microsoft Azure Fundamentals (AZ-900)', issuer: 'Microsoft', date: '2026', category: 'Cloud' },
  { title: 'GitHub Copilot (GH-300)', issuer: 'Microsoft', date: 'Apr 2026 – Apr 2028', category: 'Engineering & Agile' },
  { title: 'Scrum Fundamentals Certified (SFC)', issuer: 'SCRUMstudy', date: '2026', category: 'Engineering & Agile' },
  { title: 'Python Developer', issuer: 'DataCamp', date: '2025', category: 'Engineering & Agile' },
  { title: 'Microsoft Agentic AI Hackathon', issuer: 'Microsoft', date: '2026', category: 'AI' },
  { title: 'Microsoft Fabric Hackathon', issuer: 'Microsoft', date: '2026', category: 'Cloud' },
];

export const EDUCATION = {
  degree: 'B.E. Software Engineering',
  institution: 'NED University of Engineering and Technology (NEDUET)',
  period: 'Aug 2025 – Aug 2029',
  gpa: '3.49 / 4.00',
  location: 'Karachi, Pakistan',
  coursework: [
    'Software Design & Architecture',
    'Operating Systems',
    'Database Management Systems',
    'Software Construction & Development',
    'Software Quality Engineering',
    'Software Engineering',
    'Object-Oriented Programming',
    'Data Structures & Algorithms',
    'Discrete Mathematics',
    'Linear Algebra & ODEs',
  ],
} as const;
