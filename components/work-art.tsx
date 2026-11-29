import type { ReactNode } from "react";

export type WorkArtName = "voice" | "agents" | "workspaces" | "leadgen" | "router" | "sre";

const W = 480;
const H = 300;

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      className="h-auto w-full rounded-2xl border border-line bg-accent/10 font-sans"
    >
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" className="fill-foreground" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  solid,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  solid?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        strokeWidth={1.5}
        className={solid ? "fill-accent stroke-accent" : "fill-background stroke-foreground"}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + (sub ? -2 : 5)}
        textAnchor="middle"
        fontSize={13}
        fontWeight={600}
        className={solid ? "fill-on-accent" : "fill-foreground"}
      >
        {label}
      </text>
      {sub ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fontSize={10.5}
          className={solid ? "fill-on-accent" : "fill-muted"}
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, dashed }: { x1: number; y1: number; x2: number; y2: number; dashed?: boolean }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeWidth={1.5}
      strokeDasharray={dashed ? "4 4" : undefined}
      markerEnd="url(#arrow)"
      className="stroke-foreground"
    />
  );
}

function Caption({ x, y, children, anchor = "middle" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={10.5} letterSpacing={1.2} className="fill-muted uppercase">
      {children}
    </text>
  );
}

function Wave({ x, y, heights }: { x: number; y: number; heights: number[] }) {
  return (
    <g>
      {heights.map((hh, i) => (
        <rect key={i} x={x + i * 8} y={y - hh / 2} width={4} height={hh} rx={2} className="fill-accent" />
      ))}
    </g>
  );
}

function Voice() {
  const bars = [40, 70, 30, 90, 56, 74, 36];
  return (
    <Frame label="Voice pipeline: speech in, speech-to-text, LLM routing, text-to-speech, speech out, with evals and dashboards beneath">
      <Wave x={20} y={110} heights={[16, 34, 22, 46, 28, 38, 18]} />
      <Arrow x1={82} y1={110} x2={100} y2={110} />
      <Box x={102} y={82} w={70} h={56} label="STT" sub="transcribes" />
      <Arrow x1={174} y1={110} x2={192} y2={110} />
      <Box x={194} y={66} w={104} h={88} label="LLM router" sub="prompt library" solid />
      <circle cx={222} cy={142} r={4} className="fill-on-accent" />
      <circle cx={246} cy={142} r={4} className="fill-on-accent" />
      <circle cx={270} cy={142} r={4} className="fill-on-accent" />
      <Arrow x1={300} y1={110} x2={318} y2={110} />
      <Box x={320} y={82} w={70} h={56} label="TTS" sub="ElevenLabs" />
      <Arrow x1={392} y1={110} x2={410} y2={110} />
      <Wave x={414} y={110} heights={[14, 30, 20, 40, 24]} />

      <line x1={20} y1={186} x2={460} y2={186} strokeWidth={1} className="stroke-line" />
      <Caption x={20} y={208} anchor="start">Evals · tracing · daily dashboards</Caption>
      {bars.map((b, i) => (
        <rect key={i} x={20 + i * 26} y={278 - b * 0.55} width={16} height={b * 0.55} rx={3} className="fill-foreground/70" />
      ))}
      <polyline
        points="28,258 54,250 80,262 106,238 132,248 158,242 184,252"
        fill="none"
        strokeWidth={2}
        className="stroke-accent"
      />
      <Box x={250} y={222} w={96} h={44} label="Fallback" sub="model on failure" />
      <Box x={362} y={222} w={98} h={44} label="Cost · latency" sub="model updates" />
    </Frame>
  );
}

function Agents() {
  return (
    <Frame label="Customer call flows to a voice agent that retrieves from a knowledge base, checks for hallucination, then answers, opens a ticket or transfers to a person">
      <Wave x={24} y={150} heights={[18, 40, 26, 56, 34, 46, 22]} />
      <Caption x={24} y={196} anchor="start">Caller</Caption>
      <Arrow x1={92} y1={150} x2={120} y2={150} />
      <Box x={122} y={104} w={110} h={92} label="Voice agent" sub="Vapi · real time" solid />
      <Box x={122} y={30} w={110} h={46} label="Knowledge base" sub="Pinecone retrieval" />
      <Arrow x1={177} y1={78} x2={177} y2={102} />
      <Box x={262} y={118} w={92} h={64} label="Check" sub="hallucination" />
      <Arrow x1={234} y1={150} x2={260} y2={150} />
      <Arrow x1={356} y1={134} x2={384} y2={74} />
      <Arrow x1={356} y1={150} x2={384} y2={150} />
      <Arrow x1={356} y1={166} x2={384} y2={226} />
      <Box x={386} y={50} w={76} h={46} label="Answer" />
      <Box x={386} y={127} w={76} h={46} label="Ticket" />
      <Box x={386} y={203} w={76} h={46} label="Transfer" sub="to a person" />
    </Frame>
  );
}

function Workspaces() {
  const nodes: [string, number, number][] = [
    ["Lead gen", 96, 56],
    ["Pipedrive CRM", 384, 56],
    ["WhatsApp", 62, 150],
    ["Email", 418, 150],
    ["Support", 96, 244],
    ["Business workflows", 384, 244],
  ];
  return (
    <Frame label="An AI workspace at the centre connected to lead generation, CRM, WhatsApp, email, support and internal workflows">
      {nodes.map(([, x, y], i) => (
        <line key={i} x1={240} y1={150} x2={x} y2={y} strokeWidth={1.5} strokeDasharray="4 4" className="stroke-foreground" />
      ))}
      <circle cx={240} cy={150} r={52} className="fill-accent" />
      <text x={240} y={146} textAnchor="middle" fontSize={14} fontWeight={700} className="fill-on-accent">OpenClaw</text>
      <text x={240} y={164} textAnchor="middle" fontSize={11} className="fill-on-accent">AI workspace</text>
      {nodes.map(([label, x, y]) => {
        const w = label.length * 7 + 28;
        return (
          <g key={label}>
            <rect x={x - w / 2} y={y - 20} width={w} height={40} rx={20} strokeWidth={1.5} className="fill-background stroke-foreground" />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={600} className="fill-foreground">{label}</text>
          </g>
        );
      })}
    </Frame>
  );
}

function LeadGen() {
  const sources: [string, string, number][] = [
    ["Apollo", "companies · POCs", 30],
    ["Apify", "scraping", 100],
    ["LinkedIn", "posts · interests", 170],
  ];
  const outputs: [string, number][] = [
    ["Email", 34],
    ["LinkedIn", 100],
    ["Social", 166],
  ];
  return (
    <Frame label="Apollo, Apify and LinkedIn data flow into a knowledge base connected to Grok-based outreach agents for email, LinkedIn Sales Navigator and social platforms">
      {sources.map(([label, sub, y]) => (
        <g key={label}>
          <Box x={16} y={y} w={104} h={46} label={label} sub={sub} />
          <Arrow x1={122} y1={y + 23} x2={142} y2={120} />
        </g>
      ))}
      <Box x={144} y={64} w={114} h={112} label="Knowledge base" sub="companies · POCs" solid />
      <Arrow x1={260} y1={120} x2={276} y2={120} />
      <Box x={278} y={78} w={82} h={84} label="Agents" sub="Grok · per platform" />
      {outputs.map(([label, y]) => (
        <g key={label}>
          <Arrow x1={362} y1={120} x2={386} y2={y + 21} />
          <Box x={388} y={y} w={76} h={42} label={label} />
        </g>
      ))}
      <line x1={16} y1={240} x2={464} y2={240} strokeWidth={1} className="stroke-line" />
      <Caption x={16} y={262} anchor="start">Claude connectors · agents and skills</Caption>
      <Caption x={16} y={282} anchor="start">Prospecting and first contact automated by AI</Caption>
    </Frame>
  );
}

function Router() {
  const tiers: [string, string, number][] = [
    ["Performance", "hard prompts", 36],
    ["Balanced", "everyday prompts", 118],
    ["Economy", "simple prompts", 200],
  ];
  return (
    <Frame label="A prompt enters an lc-shift router that picks an economy, balanced or performance model tier">
      <Box x={20} y={112} w={84} h={56} label="Prompt" sub="any app" />
      <Arrow x1={106} y1={140} x2={138} y2={140} />
      <Box x={140} y={92} w={110} h={96} label="lc-shift" sub="routes in <1 ms" solid />
      {tiers.map(([label, sub, y]) => (
        <g key={label}>
          <Arrow x1={252} y1={140} x2={298} y2={y + 28} />
          <Box x={300} y={y} w={160} h={56} label={label} sub={sub} />
        </g>
      ))}
      <Caption x={20} y={236} anchor="start">Complexity · semantic · kNN · ensemble</Caption>
      <Caption x={20} y={258} anchor="start">PII redaction · fallback · proxy</Caption>
    </Frame>
  );
}

function Sre() {
  const steps: [string, number, number][] = [
    ["Detect", 150, 40],
    ["Analyze", 250, 112],
    ["Decide", 150, 184],
    ["Act", 50, 112],
  ];
  return (
    <Frame label="Detect, analyze, decide and act loop with human approval and alerts to Slack, Telegram and WhatsApp">
      <circle cx={150} cy={112} r={72} fill="none" strokeWidth={1.5} strokeDasharray="4 4" className="stroke-foreground" />
      {steps.map(([label, x, y], i) => (
        <g key={label}>
          <circle cx={x} cy={y} r={28} className={i === 1 ? "fill-accent" : "fill-background stroke-foreground"} strokeWidth={1.5} />
          <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={700} className={i === 1 ? "fill-on-accent" : "fill-foreground"}>
            {label}
          </text>
        </g>
      ))}
      <Box x={110} y={236} w={80} h={40} label="Human OK" />
      <Arrow x1={150} y1={214} x2={150} y2={234} />
      <Box x={316} y={34} w={144} h={46} label="LLM root cause" sub="Claude · OpenAI · Gemini" />
      <Box x={316} y={104} w={144} h={46} label="Self-critique" sub="low confidence escalates" />
      <Box x={316} y={174} w={144} h={46} label="Guardrails" sub="blocks risky commands" />
      <Caption x={316} y={244} anchor="start">Slack · Telegram</Caption>
      <Caption x={316} y={260} anchor="start">WhatsApp · Discord</Caption>
      <Caption x={316} y={276} anchor="start">Prometheus · Grafana</Caption>
    </Frame>
  );
}

const ART: Record<WorkArtName, () => ReactNode> = {
  voice: Voice,
  agents: Agents,
  workspaces: Workspaces,
  leadgen: LeadGen,
  router: Router,
  sre: Sre,
};

export function WorkArt({ name }: { name: WorkArtName }) {
  const Art = ART[name];
  return <Art />;
}
