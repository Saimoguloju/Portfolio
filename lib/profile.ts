import type { StaticImageData } from "next/image";
import type { WorkArtName } from "@/components/work-art";
import expedifyLogo from "@/Images/Expedify.png";
import githubIcon from "@/Images/GitHub.png";
import heliosLogo from "@/Images/Helios Core AI.png";
import huggingfaceIcon from "@/Images/Hugging Face.png";
import linkedinIcon from "@/Images/LinkedIn.png";
import profilePhoto from "@/Images/profile_image.png";
import instagramIcon from "@/Images/Instagram.jpeg";
import mediumIcon from "@/Images/Medium.png";
import twitterIcon from "@/Images/twitter.jpeg";

export type ProfileLink = {
  label: string;
  href: string;
  icon?: StaticImageData;
};

export type WorkItem = {
  title: string;
  meta?: string;
  art?: WorkArtName;
  summary: string;
  highlights?: { label: string; text: string }[];
  details?: string;
  keywords?: string[];
  links?: ProfileLink[];
};

export type SystemItem = {
  name: string;
  summary: string;
  stack: string[];
};

export type Principle = {
  label: string;
  text: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type Role = {
  title: string;
  org: string;
  dates: string;
  summary: string;
  highlights?: string[];
  orgUrl?: string;
  logo?: StaticImageData;
};

export const profile = {
  name: "Moguloju Sai",
  roles: [
    "Forward Deployed Engineer",
    "Full Stack AI Engineer",
    "Integration Engineer",
    "Automation Specialist",
  ],
  location: "India",
  email: "saimoguloju2@gmail.com",
  phone: "+91 9398053071",
  phoneHref: "tel:+919398053071",
  photo: profilePhoto,
  headline: "I deploy AI into real customer operations, and make it work.",
  availability:
    "Based in India. Open to relocating to the US, UK, or UAE, and to remote roles with US or UK time-zone overlap.",
  resume: "/Moguloju-Sai-Resume.pdf",
  summary:
    "I build AI agents, SWE agents, RAG systems, multi-agent architectures, enterprise automation, and voice AI that run in live customer operations. About two years in, currently leading AI engineering at Elision Technologies.",
  aboutMore:
    "I'm drawn to hard, messy problems: the ones that sit between a customer's real workflow and what a model can reliably do. I like working close to the people who use the system, finding where it breaks, and staying with it until it holds up in production.",
  links: [
    { label: "GitHub", href: "https://github.com/Saimoguloju", icon: githubIcon },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/moguloju-sai-2b060b228",
      icon: linkedinIcon,
    },
    {
      label: "Hugging Face",
      href: "https://huggingface.co/MogulojuSai",
      icon: huggingfaceIcon,
    },
    { label: "X (Twitter)", href: "https://x.com/MogulojuSai2", icon: twitterIcon },
    { label: "Medium", href: "https://medium.com/@saimoguloju2", icon: mediumIcon },
    { label: "Instagram", href: "https://www.instagram.com/mogulojusai2/", icon: instagramIcon },
  ] satisfies ProfileLink[],
  work: [
    {
      title: "Voice Intelligence Platform",
      art: "voice",
      summary:
        "An end-to-end voice platform that analyses thousands of customer calls, with ElevenLabs for text-to-speech. A prompt library holds multiple templates, and each template is mapped to the LLM it routes to, so every model gets the prompt it handles best. Fallback models take over when a provider fails, and the model choice keeps updating on cost and latency. The backend is FastAPI, written entirely in Python, and it runs reliably in production.",
      details:
        "The STT and TTS pipelines tie speech models, LLMs, and real-time processing together to improve transcription accuracy, response quality, latency, and conversational reliability. Evals, tracing, and monitoring measure response quality, hallucination rates, latency, and failure patterns across every call. Automated dashboards report daily issue resolution, operational bottlenecks, AI accuracy trends, customer interaction summaries, and knowledge gaps for internal teams. Prompt optimization, context engineering, structured outputs, and response validation keep the answers consistent.",
      keywords: ["STT pipelines", "LLM", "Prompting", "Server observability"],
    },
    {
      title: "Multilingual voice agents",
      art: "agents",
      summary:
        "Customer-support voice agents built on Vapi that hold a real-time conversation, cope with different accents, and answer from a RAG knowledge base instead of guessing. When the agent can't or shouldn't answer, it opens a ticket or transfers the call to a person.",
      details:
        "The knowledge base is documents embedded with OpenAI embeddings and stored in Pinecone. LangChain retrievers pull the passages that match what the caller asked, and the agent answers from those passages. Hallucination detection checks the answer against what was retrieved before it reaches the caller. Ticket automation turns a conversation into a tracked issue, and intelligent call-transfer workflows decide when a human should take over. The agents run on the same voice platform, so they share its evals, tracing, and monitoring.",
      keywords: ["Vapi", "RAG", "LangChain retrievers", "OpenAI embeddings", "Pinecone", "Hallucination detection", "Call transfer"],
    },
    {
      title: "OpenClaw AI workspaces",
      art: "workspaces",
      summary:
        "AI workspaces that run day-to-day business work over WhatsApp: lead generation, Pipedrive CRM updates, customer support, email automation, and internal workflows, all driven by agents instead of manual follow-up.",
      highlights: [
        {
          label: "WhatsApp sales agent",
          text: "Ask the bot to create a lead and send the details as text or as an image, such as a photo of a business card. The LLM reads the image, pulls out the contact details, and saves a new lead in Pipedrive. The lead is then assigned to the right person on the sales team, with no data entry.",
        },
        {
          label: "WhatsApp support agent",
          text: "Customers message the bot to raise a support ticket, or to look up the status and details of an existing one. The agent is connected to a knowledge base built from the product documentation, so it retrieves the answer from the docs and replies to the customer directly.",
        },
      ],
      details:
        "Alongside the workspaces, production n8n workflows connect AI agents, LLMs, APIs, CRM systems, and backend services. They automate repetitive processes and improve productivity across teams.",
      keywords: ["OpenClaw", "WhatsApp automation", "Pipedrive", "Vision LLM", "Support tickets", "RAG", "n8n"],
    },
    {
      title: "AI lead generation",
      art: "leadgen",
      summary:
        "Agents and skills that run lead generation for our products, built with Apollo, Apify, Grok-based agents, and Claude connectors. The first two stages of the funnel, finding the right prospects and making first contact, are fully automated by AI.",
      highlights: [
        {
          label: "Find the right accounts",
          text: "Agents collect company data for target companies across the globe, then find their points of contact on LinkedIn. They also read what those people post, so every prospect comes with their interests attached.",
        },
        {
          label: "Reach out automatically",
          text: "Using those interests, the agents send automated, personalised emails to each prospect, so the first message is about something the person already cares about.",
        },
        {
          label: "Knowledge base and outreach agents",
          text: "Everything collected goes into a knowledge base that the outreach agents draw from, so every message is grounded in real context about the prospect. Grok-based agents handle personalised outreach through LinkedIn Sales Navigator and the other social platforms, one agent per platform.",
        },
      ],
      keywords: ["Apollo", "Apify", "Grok", "Claude connectors", "LinkedIn Sales Navigator", "Knowledge base", "Email automation"],
    },
    {
      title: "lc-shift",
      art: "router",
      meta: "Open source · Python package",
      summary:
        "A provider-agnostic LLM router that picks a model tier for every prompt, locally and in under a millisecond, with no external API call and no heavy ML framework. Hard prompts go to a strong model and simple ones to a cheap one, so quality holds while cost drops.",
      details:
        "Routing strategies include complexity scoring, semantic matching, a learned classifier, a kNN router that adapts online, and an ensemble vote. It also ships an OpenAI-compatible proxy, so existing code only changes its base URL, plus PII redaction before a prompt leaves your network, a native MCP server, cheap-first escalation for agent loops, fallback with health cooldowns, a CLI, and an evaluation harness for cost and quality.",
      keywords: ["LLM routing", "OpenAI-compatible proxy", "PII guardrails", "MCP", "kNN"],
      links: [
        { label: "GitHub", href: "https://github.com/Saimoguloju/lc-shift" },
        { label: "PyPI", href: "https://pypi.org/project/lc-shift/" },
      ],
    },
    {
      title: "OpenSRE",
      art: "sre",
      meta: "Open source · DevOps agent",
      summary:
        "An autonomous site reliability engineer. It polls CPU, memory, databases, and Kubernetes, and runs each incident through a LangGraph pipeline: detect, analyze, decide, act. An LLM writes the root cause and a fix, and a person approves it before anything runs.",
      details:
        "A self-critique step scores the proposed fix and escalates to a human when confidence is low, and deterministic guardrails block destructive commands. Past incidents in SQLite give the model context. Alerts go to Slack, Telegram, WhatsApp, and Discord at once, with Prometheus metrics, a Grafana dashboard, and automatic blameless post-mortems. It switches between Claude, OpenAI, and Gemini, has a simulation mode that needs no cloud credentials, and starts with one docker-compose command.",
      keywords: ["LangGraph", "Human-in-the-loop", "Guardrails", "Prometheus", "Grafana", "Docker"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/Saimoguloju/OpenSRE-Autonomous-DevOps-Agent",
        },
      ],
    },
  ] satisfies WorkItem[],
  systems: [
    {
      name: "Voice",
      summary:
        "The Voice Intelligence Platform at Elision handles thousands of customer calls a day. Multilingual support agents deal with accents in real time, answer from a knowledge base, flag hallucinations, open tickets, and transfer the call to a person when needed. STT and TTS are tuned for latency and accuracy, live and after the call.",
      stack: ["Vapi", "Deepgram", "Whisper", "ElevenLabs", "Twilio", "Pipecat", "LiveKit"],
    },
    {
      name: "Agents",
      summary:
        "Agents that do the work, not just talk about it: LangGraph workflows, SWE agents, and OpenClaw workspaces that run lead generation, Pipedrive CRM, WhatsApp, email, and support. Production n8n flows connect the agents to APIs and internal tools. OpenSRE, my open-source SRE agent, runs detect, analyze, decide, act on live incidents.",
      stack: ["LangGraph", "LangChain", "OpenClaw", "n8n", "Pipedrive", "MCP"],
    },
    {
      name: "Retrieval and evals",
      summary:
        "RAG on Pinecone and Supabase, then the part most teams skip: evals, tracing, and dashboards for retrieval accuracy, hallucination rate, latency, and failure patterns. Daily reports show issue resolution, knowledge gaps, and where the AI is getting worse before customers notice.",
      stack: ["Pinecone", "Supabase", "LangSmith", "Guardrails", "Evals", "Tracing"],
    },
    {
      name: "Routing and infra",
      summary:
        "Multi-LLM orchestration across OpenAI, Claude, Gemini, and Mistral, with model routing, fallbacks, and cost-aware inference. It grew into lc-shift, my open-source Python router. Behind it sit FastAPI microservices in Docker, with centralized logging and fault-tolerant design.",
      stack: ["OpenAI", "Claude", "Gemini", "Mistral", "FastAPI", "Docker", "Kubernetes"],
    },
  ] satisfies SystemItem[],
  deploySteps: [
    {
      label: "Discover",
      text: "Work with the ops, sales, or support team that will live with the system. Map the real workflow, where it breaks today, and what success looks like in their numbers, not mine.",
    },
    {
      label: "Scope a pilot",
      text: "Pick the smallest slice that touches real data and real users: one call flow, one WhatsApp intent, one lead source. Ship it fast and learn from it.",
    },
    {
      label: "Integrate",
      text: "Plug into the stack they already run: CRM, telephony, WhatsApp, email, internal APIs, and their documentation as a knowledge base. No parallel tool nobody opens.",
    },
    {
      label: "Evaluate and go live",
      text: "Evals, tracing, guardrails, and a human handoff go in before real customers do. Go live in stages, and watch the dashboards closely.",
    },
    {
      label: "Iterate",
      text: "Every production failure becomes a regression case. Daily reports show the team what the AI resolved, where it struggled, and what to fix next.",
    },
  ],
  principles: [
    {
      label: "Evaluation",
      text: "A demo is not a system. I measure retrieval, hallucination, latency, and the failures that show up after a call is live.",
    },
    {
      label: "Routing",
      text: "One model for every prompt is either wasteful or too weak. I route by complexity, latency, and cost, and I keep a fallback.",
    },
    {
      label: "Voice",
      text: "A voice agent is a latency budget. Transcription, the answer, and the spoken reply have to hold together while someone is still on the line.",
    },
    {
      label: "Observability",
      text: "If I can't trace it, I can't fix it. Tracing and dashboards go in before the feature ships, so a hallucination or a wrong tool call shows up in a log, not in a customer complaint.",
    },
    {
      label: "Guardrails",
      text: "An agent that can act needs limits. Allowlisted tools, validated outputs, a confirmation before anything irreversible, and checks for prompt injection on every input.",
    },
    {
      label: "Handoff",
      text: "A good agent knows what it can't answer. It transfers to a person with the context attached, instead of guessing and sounding confident.",
    },
    {
      label: "Feedback loops",
      text: "Real calls are the best test set. Every failure in production becomes a regression case, so the next version is scored on the mess that broke the last one.",
    },
    {
      label: "Failure",
      text: "Providers time out and models go down. I design for it with retries, fallbacks, and services that degrade gracefully, so one bad dependency doesn't take the line down.",
    },
  ] satisfies Principle[],
  experience: [
    {
      title: "Full Stack AI Engineer",
      org: "Elision Technologies",
      orgUrl: "https://www.linkedin.com/company/elision-technolab-llp/",
      dates: "Nov 2025 - Present",
      summary:
        "Leading the AI engineering team in designing, developing, and deploying production-grade AI agents, voice AI systems, RAG platforms, multi-agent architectures, and enterprise automation.",
      highlights: [
        "Architected and scaled a Voice Intelligence Platform processing thousands of customer calls daily, with STT, TTS, LLM orchestration, call analytics, evals, and reliability monitoring.",
        "Built multilingual voice support agents with accent handling, RAG-based retrieval, hallucination detection, ticket automation, and call transfer using Vapi.",
        "Implemented evals, tracing, and observability pipelines and dashboards tracking response quality, retrieval accuracy, hallucination rates, latency, and failure patterns.",
        "Architected multi-LLM orchestration across OpenAI, Claude, Gemini, and Mistral with model routing, fallbacks, and cost-aware inference.",
        "Built OpenClaw AI workspaces and production n8n workflows for lead generation, Pipedrive CRM, WhatsApp, email, and support automation.",
        "Built and deployed a voice-analytics platform on Supabase, Pinecone, and Whisper, and shipped FastAPI microservices in Docker with centralized logging and fault-tolerant design.",
      ],
    },
    {
      title: "AI & Automation Engineer",
      org: "Expedify",
      orgUrl: "https://www.linkedin.com/company/expedify/",
      dates: "Jun 2025 - Oct 2025",
      logo: expedifyLogo,
      summary:
        "Worked with product and marketing teams to turn business requirements into scalable AI automation.",
      highlights: [
        "Designed and optimized lead-generation pipelines in n8n, integrating data scraping tools and APIs to automate outreach.",
        "Helped build an internal workflow automation system modelled on n8n's node-based architecture.",
        "Deployed LLM and RAG automations that streamlined internal processes, including TDS tasks.",
      ],
    },
    {
      title: "AI Engineer",
      org: "Helios Core AI",
      orgUrl: "https://www.linkedin.com/company/helios-core/",
      dates: "Feb 2025 - May 2025",
      logo: heliosLogo,
      summary:
        "Built AI-powered FastAPI microservices delivering conversational AI and document intelligence through REST APIs.",
      highlights: [
        "Built conversational AI workflows with OpenAI and LangChain, and document summarization for PDF, DOCX, and TXT.",
        "Integrated Azure Cognitive Services for speech-to-text and text-to-speech, and Azure Blob Storage for secure file handling.",
        "Worked on session management and data modelling with Pydantic, following SOLID principles with unit and integration tests.",
        "Deployed with Docker and Uvicorn, including SSL configuration.",
      ],
    },
  ] satisfies Role[],
  education: {
    degree: "Bachelor of Technology in Data Science",
    school: "Jawaharlal Nehru Technological University Hyderabad (JNTUH)",
    dates: "Sep 2020 - Jul 2024",
  },
  certifications:
    "AWS Fundamentals on Coursera, Data Science with Python from NPTEL, and Agentic AI with LangChain and LangGraph on Udemy.",
  community:
    "I write on Medium and LinkedIn, where more than 18K people follow along, and I share what I learn from shipping AI in production: what broke, what held up, and what I would do differently. I also run a Telugu Data Science community across Twitter, WhatsApp, and YouTube, because good AI and data science teaching should be available in the language people think in, not only in English.",
  interests:
    "Quantum AI is the thing I read about when the work is done. I want to understand how quantum computing could speed up the next generation of AI systems: optimization, model training, and reasoning. It is early and mostly unsolved, which is exactly why it keeps me curious.",
  skillGroups: [
    { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java"] },
    {
      name: "AI and agents",
      items: ["AI Agents", "Multi-Agent Systems", "RAG", "MCP", "OpenClaw", "Fine-tuning", "LoRA", "QLoRA", "AI Guardrails", "AI Evals"],
    },
    { name: "Frameworks", items: ["FastAPI", "React", "LangChain", "LangGraph", "LangSmith", "n8n"] },
    { name: "Voice", items: ["Vapi", "Pipecat", "LiveKit", "Deepgram", "Twilio", "ElevenLabs", "Whisper"] },
    { name: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Pinecone", "Redis"] },
    { name: "DevOps and cloud", items: ["Docker", "Kubernetes", "CI/CD", "Git", "AWS", "GCP", "Azure"] },
  ] satisfies SkillGroup[],
};

export const allSkills = profile.skillGroups.flatMap((group) => group.items);
