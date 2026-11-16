/* ============================================================
   EDITABLE CONTENT — everything factual on the page lives here.
   Source: Hil Patel's resume. Edit freely; the page renders from this.
   ============================================================ */
export type Row = [string, string | string[]];
export interface Project { n: string; metaphor: string; title: string; rows: Row[]; links: [string, string][]; note?: string }

export const DATA = {
  name: 'HIL PATEL',
  role: 'AI ENGINEER',
  location: 'Vadodara, Gujarat, India',
  email: 'hilpatel1502@gmail.com',
  phone: '+91 93136 35965', // shown in the contact card; set to '' to hide
  linkedin: { label: 'LinkedIn · Hil Patel', url: 'https://www.linkedin.com/in/hil-patel-b1b10b228/' },
  github: { label: 'GitHub · iamHil', url: 'https://github.com/iamHil' },
  resumeUrl: '', // paste a public link to your resume PDF here; empty = "request by email" dialog

  education: [
    { title: 'Parul Institute of Engineering & Technology', text: 'B.Tech, Computer Science Engineering — Artificial Intelligence · Sept 2020 – May 2024 · GPA 7.5/10' },
    { title: 'Key coursework', text: 'Artificial Intelligence · Machine Learning · Data Structures · Algorithms' },
    { title: 'Certifications', text: 'Microsoft Azure Fundamentals · Python Fundamentals (Infosys) · Fundamentals of Power BI · Introduction to IoT (NPTEL) · Career Skills in Data Analytics (LinkedIn) · Complete Data Science Bootcamp (Udemy) · Artificial Intelligence A–Z 2024 (Udemy)' },
    { title: 'Publication · Mar 2024', text: 'MedAssist: Health Analyze Prescription Suggestion System' }
  ],

  internships: <{ tag: string; role: string; org: string; points: string[] }[]>[
    { tag: 'FIRST STEPS BEYOND THE GATE', role: '.NET Developer Intern', org: 'Digikentro · Vadodara · Dec 2023 – Apr 2024', points: ['Developed and optimized CRUD operations for web applications, working extensively with SQL databases.', 'Designed and implemented a Licensed Management System in Blazor to track and manage software licenses.'] },
    { tag: 'THROUGH THE RAIN', role: 'RPA Engineer Intern', org: 'Harptec Software Pvt. Ltd · Vadodara · Sept 2024 – Feb 2025', points: ['Designed and implemented RPA solutions in Python and SQL for cybersecurity and finance workflows, automating repetitive tasks.'] }
  ],

  job: {
    company: 'Virtual Teams and Solution', alias: '(TechnoSmart)', role: 'AI ENGINEER', period: 'FEB 2025 – PRESENT', place: 'VADODARA',
    duties: [
      { h: 'Voice & messaging agents', p: 'Architecting scalable AI voice agents and SMS / WhatsApp agents for healthcare, customer support and enterprise automation — on a generic Node.js / Next.js backend and frontend built for rapid agent creation and deployment, integrated with Salesforce, Microsoft and Google platforms.' },
      { h: 'Production AWS', p: 'Operating production AWS infrastructure (ECS, EventBridge, DynamoDB, S3, Cognito, Bedrock) for a live voice-AI platform with containerized services on Docker and CI/CD. Diagnosed a failed EventBridge scheduled task caused by a missing IAM policy and restored automated call scheduling.' },
      { h: 'Pluggable CRM integrations', p: 'Architected an ICrmAdapter interface pattern for pluggable CRM integrations. Delivered production HubSpot and Zoho integrations, including custom-module support, and resolved two live auth / data-mapping defects.' },
      { h: 'Hybrid retrieval design', p: 'Designed a hybrid retrieval architecture — BM25 + dense embeddings + Reciprocal Rank Fusion + Cohere Rerank — for an internal Q&A assistant, scoped into 9 backlog tickets.' },
      { h: 'Cost intelligence', p: 'Analyzed Twilio invoice data, identified SIP trunking as the dominant cost driver, and built a monthly cost-projection model across live voice campaigns to support client cost proposals.' }
    ],
    tech: ['Node.js', 'Next.js', 'AWS ECS', 'EventBridge', 'DynamoDB', 'DocumentDB', 'S3', 'Cognito', 'Bedrock', 'Docker', 'CI/CD', 'HubSpot', 'Zoho', 'Salesforce', 'Twilio']
  },

  /* show:false = not on the resume yet. Flip to true once it's real experience. */
  skills: <{ cat: string; items: string[]; learning?: string; show?: boolean }[]>[
    { cat: 'PROGRAMMING & FOUNDATIONS', items: ['Python', 'C# / .NET', 'SQL', 'Node.js', 'Next.js · React', 'REST APIs', 'Data Structures & Algorithms'] },
    { cat: 'ARTIFICIAL INTELLIGENCE', items: ['Machine Learning — TensorFlow · PyTorch · scikit-learn', 'Reinforcement Learning (DQN, A3C)', 'LLM fine-tuning (Hugging Face)', 'Generative AI — Transformers · OpenAI APIs · AWS Bedrock · Gemini API'] },
    { cat: 'AI ENGINEERING', items: ['RAG — hybrid retrieval design (BM25 · dense embeddings · RRF · Cohere Rerank)', 'AI voice & SMS / WhatsApp agents', 'Multi-turn agent conversations', 'Structured JSON outputs from LLMs', 'Pluggable integrations (HubSpot · Zoho · Twilio)'] },
    { cat: 'INFRASTRUCTURE & DEPLOYMENT', items: ['AWS — EC2 · ECS · EventBridge · DynamoDB · DocumentDB · S3 · Cognito', 'Docker · CI/CD (GitHub Actions)', 'Linux · shell scripting', 'MySQL · PostgreSQL · SQL Server'], learning: 'learning: Terraform · Kubernetes · System Design' },
    { cat: 'UNCONFIRMED — EDIT ME', show: false, items: ['Prompt engineering', 'Vector databases', 'LangChain', 'LangGraph', 'Model Context Protocol', 'Tool calling'] }
  ],

  training: [
    { seal: '型', k: 'TECHNIQUE I · THE KATA', h: 'FOUNDATIONS', p: 'Data Structures · Algorithms · Python · C# · SQL' },
    { seal: '斬', k: 'TECHNIQUE II · THE BAMBOO CUT', h: 'PROBLEM SOLVING & AUTOMATION', p: 'Python & SQL automation (RPA) · Bash & cron scripting' },
    { seal: '巻', k: 'TECHNIQUE III · THE ANCIENT DIAGRAMS', h: 'MACHINE & DEEP LEARNING', p: 'TensorFlow · PyTorch · scikit-learn · DQN & A3C on Gymnasium' },
    { seal: '夜', k: 'TECHNIQUE IV · LATE NIGHTS', h: 'GENERATIVE AI & CODE', p: 'Hugging Face fine-tuning · OpenAI APIs · Gemini API · Bedrock · Node.js / Next.js' },
    { seal: '再', k: 'TECHNIQUE V · FALL, THEN RISE', h: 'DEBUGGING IN PRODUCTION', p: 'A failed EventBridge schedule → a missing IAM policy → calls restored' },
    { seal: '滝', k: 'TECHNIQUE VI · UNDER THE WATERFALL', h: 'CLOUD & DEVOPS', p: 'AWS · Docker · GitHub Actions · Linux — learning Terraform & Kubernetes' }
  ],

  enemies: [
    { n: 'ENEMY 001 · 言語の巨人', name: 'THE LANGUAGE<br>GIANT', concept: 'Large Language Models · Generative AI', quote: 'It emerged from the smoke, speaking in every language at once.', met: ['Built <b>AI Pitch Coach</b> on the Gemini API — multi-turn conversations with structured JSON parsing.', 'Used OpenAI APIs and AWS Bedrock while building production voice & messaging agents.', 'Fine-tuned Hugging Face LLMs in earlier experiments (15% BLEU improvement).'], status: 'FACED IN BATTLE' },
    { n: 'ENEMY 002 · 記憶の番人', name: 'THE MEMORY<br>KEEPER', concept: 'RAG · Embeddings · Semantic search', quote: 'Knowledge without context is incomplete.', met: ['Designed a <b>hybrid retrieval architecture</b> for an internal Q&A assistant: BM25 + dense embeddings, fused with Reciprocal Rank Fusion, reranked with Cohere Rerank.', 'Scoped the build into 9 backlog tickets.'], status: 'ARCHITECTURE DESIGNED' },
    { n: 'ENEMY 003 · 迷宮の主', name: 'THE LABYRINTH<br>MASTER', concept: 'Workflow orchestration · Multi-step reasoning', quote: 'Intelligence requires planning, not just a response.', met: ['Multi-turn agentic flow in AI Pitch Coach: generate questions → collect answers → score relevance, clarity, confidence and depth.', 'Generic systems for AI agent creation and lifecycle management.', 'LangGraph-style orchestration: still mapping these corridors.'], status: 'STILL LEARNING ITS PATHS' },
    { n: 'ENEMY 004 · 未知の結び手', name: 'THE UNKNOWN<br>CONNECTOR', concept: 'Tool integration · Context sharing · MCP', quote: 'It joined worlds that were never meant to speak.', met: ['Architected an <b>ICrmAdapter</b> interface for pluggable CRM integrations; HubSpot and Zoho shipped to production.', 'Resolved two live auth / data-mapping defects.', 'Model Context Protocol: the next gate I am learning to open.'], status: 'INTEGRATIONS SHIPPED · MCP IN STUDY' },
    { n: 'ENEMY 005 · 自律の影', name: 'THE AUTONOMOUS<br>SHADOW', concept: 'AI agents · Autonomous workflows', quote: 'At first it only copied me. Then it began to decide.', met: ['Architecting AI <b>voice agents</b> and SMS / WhatsApp agents for healthcare, customer support and enterprise automation.', 'Automated call scheduling through EventBridge on a live voice-AI platform.'], status: 'FACED IN PRODUCTION' }
  ],

  projects: <Project[]>[
    { n: '任務 01 · PROFESSIONAL', metaphor: 'Cloud infrastructure becomes a fortress', title: 'Live Voice-AI Agent Platform', rows: [['Problem', 'Healthcare, support and enterprise teams needed AI voice and messaging agents that could be created and deployed quickly.'], ['Solution', 'A generic Node.js / Next.js backend and frontend for agent creation and lifecycle management, on production AWS.'], ['Architecture', ['Next.js console', 'Node.js agents · ECS', 'EventBridge', 'DynamoDB · S3 · Cognito', 'Bedrock', 'ICrmAdapter → HubSpot · Zoho']], ['Results', 'Automated call scheduling restored · HubSpot & Zoho live, two production defects fixed · SIP trunking identified as the dominant cost driver.']], links: [], note: 'Company work · private' },
    { n: '任務 02 · DESIGN', metaphor: 'A vector index becomes a living library', title: 'Hybrid Retrieval Q&A Assistant', rows: [['Problem', 'An internal assistant needs exact keyword precision and semantic recall.'], ['Solution', 'Sparse and dense search fused, then reranked.'], ['Architecture', ['Query', 'BM25 ‖ dense embeddings', 'Reciprocal Rank Fusion', 'Cohere Rerank', 'Grounded answer']], ['Status', 'Architecture designed and scoped into 9 backlog tickets.']], links: [], note: 'Internal · design stage' },
    { n: '任務 03 · PERSONAL', metaphor: 'An agent workflow becomes a sparring partner', title: 'AI Pitch Coach', rows: [['Problem', 'Candidates rehearse with generic questions that don’t match the job.'], ['Solution', 'Generates targeted interview questions from a job description and background, then scores answers for relevance, clarity, confidence and depth.'], ['Key details', 'Multi-turn agentic conversation handling; structured JSON parsing from the Gemini API.'], ['Stack', ['React 18', 'Vite', 'Tailwind CSS', 'Gemini API', 'Vercel']]], links: [['GitHub · hire-ready', 'https://github.com/iamHil/hire-ready']] },
    { n: '任務 04 · PERSONAL', metaphor: 'A pipeline becomes a river with locks', title: 'DevOps Linux Project', rows: [['Problem', 'Learn to run software the way operations teams do.'], ['Solution', 'Phased project: Linux administration, Bash, Docker / Compose for a Flask app, CI/CD with GitHub Actions.'], ['Key details', 'Cron-scheduled scripts for health monitoring, disk usage, backups and log cleanup.'], ['Stack', ['Linux', 'Bash', 'Docker Compose', 'Flask', 'GitHub Actions']]], links: [['GitHub · devops-linux-project', 'https://github.com/iamHil/devops-linux-project']] },
    { n: '任務 05 · ONGOING', metaphor: 'APIs become bridges between islands', title: 'Cloud-Native Platform', rows: [['Problem', 'Build production-style cloud skills without a production bill.'], ['Solution', 'AWS simulated locally with LocalStack: S3 bucket lifecycle; DynamoDB CRUD, queries, GSIs and TTL.'], ['Roadmap', ['Terraform', 'Docker', 'CI/CD', 'Kubernetes']]], links: [], note: 'Private repository · in progress' },
    { n: '任務 06 · EARLIER BATTLES', metaphor: 'The archive of first victories', title: 'Research & Foundations', rows: [['Publication', 'MedAssist: Health Analyze Prescription Suggestion System (Mar 2024).'], ['RL & LLMs', 'DQN and A3C agents (PyTorch, Gymnasium); Hugging Face fine-tuning with a 15% BLEU improvement.'], ['Licensed Management System', 'Blazor app for tracking software licenses (Digikentro).'], ['Kaggle', 'Generative AI competition work — Transformers, GANs, Gemini.'], ['Web', 'WordPress client sites (Elementor, HTML / CSS / PHP), theming and SEO.']], links: [] }
  ],

  openTo: ['AI Engineering opportunities', 'Generative AI projects', 'AI agent development', 'Software engineering', 'Research & collaboration']
};
