import { FormEvent, useEffect, useRef, useState } from "react";
import DeviceStatus from "./DeviceStatus";

type Output = {
  id: number;
  command: string;
  lines: string[];
};

const commands: Record<string, string[]> = {
  help: [
    "Available commands:",
    "about · impact · systems · experience · skills · workflow · projects · credentials · contact · resume · clear",
  ],
  about: [
    "Saravanakumar A — Backend & Platform Engineer",
    "4+ years building scalable systems, data engines, and high-performance APIs.",
  ],
  skills: [
    "runtime: Node.js, JavaScript",
    "frameworks: Express, NestJS, Fastify, Hapi",
    "data: PostgreSQL, MongoDB, Redis, Fabric SQL, Azure SQL, MSSQL, SQLite, DuckDB",
    "cloud: Azure, Blob Storage, Webhooks, Web Apps, CI/CD",
    "quality: Mocha, TDD, load testing, code security testing",
  ],
  systems: [
    "powertable-engine: cache · lookup · hierarchy · snapshots · OneLake",
    "document-pipeline: webhook · stream · OCR · PDF · Azure Blob",
    "data-platform: REST · sockets · queues · relational + NoSQL",
  ],
  credentials: [
    "MCA — PSG College of Arts and Science — 8.92/10",
    "HackerRank: JavaScript Intermediate · REST API Intermediate · SQL Basic",
  ],
  contact: [
    "email: saravanakumara512@gmail.com",
    "location: Trichy, Tamil Nadu, India",
    "linkedin: linkedin.com/in/saravana-in",
  ],
};

const roles = [
  {
    index: "01",
    company: "Lumel Technologies",
    context: "Microsoft Vendor · Fabric Planning",
    role: "Software Development Engineer",
    date: "APR 2025 — NOW",
    description:
      "Building the core data engine and platform features for Microsoft Fabric Planning’s PowerTable product.",
    stats: [
      ["800ms → 8ms", "row access"],
      ["30s → 2.5s", "sheet deletion"],
    ],
    bullets: [
      "Designed group-by, hierarchy, and multi-level lookup engines for large datasets.",
      "Re-architected metadata storage into OneLake JSON across 10 core tables.",
      "Built snapshot creation and restore for reliable point-in-time recovery.",
      "Led Microsoft partner onboarding migrations, replacing Redis with File LRU and in-memory LRU caches to reduce dependency and cost.",
      "Accelerated workload opening, sheet creation, and initial schema provisioning during migration.",
      "Used AI-assisted performance analysis, reviewed code, and mentored engineers on implementation strategies.",
    ],
    stack: ["Node.js", "OneLake", "LRU cache", "Microsoft Fabric"],
  },
  {
    index: "02",
    company: "Klenty India",
    context: "SaaS · Sales engagement",
    role: "Software Development Engineer",
    date: "NOV 2024 — MAR 2025",
    description:
      "Improved microservice communication and data performance for customer-facing workflows.",
    stats: [
      ["RabbitMQ", "new queue"],
      ["MongoDB", "query tuning"],
    ],
    bullets: [
      "Introduced reliable queue-based data exchange between microservices.",
      "Optimized large collections with targeted and partial indexes.",
      "Built comprehensive Mocha test coverage for controllers and utilities.",
      "Delivered customer-requested features and resolved user-reported issues.",
    ],
    stack: ["RabbitMQ", "MongoDB", "Microservices", "Mocha"],
  },
  {
    index: "03",
    company: "Aroopa Technologies",
    context: "Product engineering · Azure",
    role: "Full Stack Software Engineer",
    date: "JUL 2022 — OCT 2024",
    description:
      "Owned backend architecture, document processing, Azure workflows, and performance optimization.",
    stats: [
      ["14s → 2s", "PDF processing"],
      ["45s → 4s", "2GB upload"],
    ],
    bullets: [
      "Processed 155-page PDFs on a single core with only 1GB RAM.",
      "Optimized search across 40 million records from 19 seconds to 4.",
      "Built scalable APIs, real-time sockets, OCR, and automated database backups.",
      "Streamed CSV imports into databases and built a Windows-style file system with folder and file management APIs.",
      "Modernized two React and Express projects from Node.js 14 to 20, updating deprecated and vulnerable packages.",
      "Implemented Google Maps routing and live location tracking, clustering, worker threads, load balancing, and rate limiting.",
    ],
    stack: ["Express", "React", "Azure Blob", "Microsoft Graph", "Worker threads"],
  },
  {
    index: "04",
    company: "Aroopa Technologies",
    context: "Internship · MERN stack",
    role: "Full Stack Software Engineer Intern",
    date: "MAR 2022 — JUN 2022",
    description:
      "Built a foundation in full-stack product development with the MERN stack and real-time client-server communication.",
    stats: [
      ["MERN", "full stack"],
      ["Socket", "real time"],
    ],
    bullets: [
      "Worked across MongoDB, Express, React, and Node.js as a full-stack developer.",
      "Implemented real-time communication between the client and server using sockets.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket"],
  },
];

const skillGroups: [string, string[]][] = [
  ["LANGUAGES", ["JavaScript", "Node.js"]],
  ["FRAMEWORKS", ["Express", "NestJS", "Fastify", "Hapi", "React"]],
  ["RELATIONAL DATA", ["PostgreSQL", "Fabric SQL", "Azure SQL", "MSSQL", "SQLite", "DuckDB"]],
  ["CACHE & MESSAGING", ["Redis", "MongoDB", "RabbitMQ", "LRU caching", "Socket"]],
  ["CLOUD & DELIVERY", ["Azure", "Blob Storage", "Web Apps", "Webhooks", "CI/CD", "Git"]],
  ["API TOOLKIT", ["Swagger / OpenAPI", "Joi", "Zod", "TypeORM", "JWT", "Postman"]],
  [
    "ENGINEERING",
    ["API Design", "Schema Design", "Microservices", "Clustering", "Worker Threads", "Streaming"],
  ],
  ["QUALITY", ["TDD", "Mocha", "Load Testing", "Code Security Testing", "Code Review"]],
  [
    "AI WORKFLOW",
    [
      "Prompt Engineering",
      "AI Debugging",
      "Performance Analysis",
      "GitHub Copilot",
      "ChatGPT",
      "Claude",
    ],
  ],
];

const benchmarks = [
  {
    id: "cache",
    label: "Row access",
    company: "Lumel · Microsoft Fabric Planning",
    title: "Less waiting. More planning.",
    before: "800",
    after: "8",
    unit: "ms",
    ratio: "100×",
    reduction: 99,
    context: "PowerTable list and rowstore operations",
    problem:
      "Row access through the previous File LRU cache took 800ms, slowing down core data workflows.",
    approach:
      "Implemented row caching for PowerTable list and rowstore operations as part of the platform’s caching evolution.",
    result: "Reduced access latency to 8ms, with faster data access for planning workflows.",
    tags: ["Row caching", "File LRU", "In-memory LRU"],
  },
  {
    id: "deletion",
    label: "Sheet deletion",
    company: "Lumel · Microsoft Fabric Planning",
    title: "Clean up without the slowdown.",
    before: "30",
    after: "2.5",
    unit: "s",
    ratio: "12×",
    reduction: (1 - 2.5 / 30) * 100,
    context: "PowerTable, Planning & Intelligence sheets",
    problem: "Deleting sheets across three product workflows took 30 seconds.",
    approach: "Optimized deletion across PowerTable, Planning, and Intelligence sheets.",
    result: "Brought deletion down to 2.5 seconds, making cleanup significantly more responsive.",
    tags: ["Workflow optimization", "PowerTable", "Fabric Planning"],
  },
  {
    id: "documents",
    label: "PDF extraction",
    company: "Aroopa · Document processing",
    title: "155 pages. A much shorter wait.",
    before: "14",
    after: "1.5–2",
    unit: "s",
    ratio: "7–9.3×",
    reduction: (1 - 2 / 14) * 100,
    context: "25MB document · 1 core · 1GB RAM",
    problem:
      "Extracting content from a 155-page PDF took 14 seconds in a resource-constrained environment.",
    approach:
      "Optimized the Microsoft Graph webhook pipeline for email content, attachments, PDF conversion, text and image extraction, and Azure storage.",
    result: "Reduced extraction to 1.5–2 seconds on a single core with 1GB RAM.",
    tags: ["Microsoft Graph", "PDF + OCR", "Azure Blob"],
  },
  {
    id: "search",
    label: "Database search",
    company: "Aroopa · Query optimization",
    title: "Find the right record. Faster.",
    before: "19",
    after: "4",
    unit: "s",
    ratio: "4.75×",
    reduction: (1 - 4 / 19) * 100,
    context: "20 tables · 2 million records each",
    problem: "Finding the nearest best adjuster across large tables took 19 seconds.",
    approach:
      "Optimized the auto-suggest query across 20 tables, each containing 2 million records.",
    result: "Cut query execution to 4 seconds across a 40-million-record dataset.",
    tags: ["Query optimization", "40M records", "Auto-suggest"],
  },
  {
    id: "storage",
    label: "Blob upload",
    company: "Aroopa · Cloud storage",
    title: "Large files. Smaller delays.",
    before: "45",
    after: "3–4",
    unit: "s",
    ratio: "11.25–15×",
    reduction: (1 - 4 / 45) * 100,
    context: "2GB file · Azure Blob Storage",
    problem: "Uploading a 2GB file to Azure Blob Storage took 45 seconds.",
    approach: "Optimized large-volume file upload and download operations in Azure Blob Storage.",
    result: "Reduced the reported upload duration to 3–4 seconds for a 2GB file.",
    tags: ["Azure Blob", "File transfer", "I/O optimization"],
  },
];

const practices = [
  {
    title: "Model the system",
    description:
      "API contracts, database schemas, architecture, and flow diagrams before implementation.",
    artifact: "schema → API → data flow",
    tags: ["API design", "DB schema design", "R&D"],
  },
  {
    title: "Build for the workload",
    description:
      "Streaming for large imports, workers for isolated tasks, and queues for service communication.",
    artifact: "stream → queue → worker",
    tags: ["CSV streams", "RabbitMQ", "Clustering"],
  },
  {
    title: "Measure & refine",
    description:
      "Load testing, query tuning, and AI-assisted debugging to locate and resolve bottlenecks.",
    artifact: "profile → optimize → test",
    tags: ["TDD / Mocha", "Indexes", "AI analysis"],
  },
  {
    title: "Ship & support",
    description:
      "Azure deployments, CI/CD, log monitoring, code reviews, mentoring, and production hotfixes.",
    artifact: "review → deploy → observe",
    tags: ["Azure Web Apps", "CI/CD", "Code review"],
  },
];

const systems = [
  {
    id: "SYS_01",
    title: "PowerTable data engine",
    subtitle: "Microsoft Fabric Planning · Lumel",
    status: "DATA ENGINE",
    color: "emerald",
    nodes: ["Client request", "Row cache · 8ms", "Lookup engine", "OneLake JSON"],
    metrics: [
      ["99%", "latency reduced"],
      ["10", "core tables migrated"],
      ["12×", "faster deletion"],
    ],
    detail:
      "Group-by, hierarchy, multi-level lookup, snapshot restore, and low-latency rowstore operations for enterprise planning workloads.",
  },
  {
    id: "SYS_02",
    title: "Document intelligence pipeline",
    subtitle: "Microsoft Graph + Azure · Aroopa",
    status: "OPTIMIZED",
    color: "sky",
    nodes: ["Email webhook", "Stream parser", "PDF + OCR", "Azure Blob"],
    metrics: [
      ["155", "pages processed"],
      ["25MB", "source document"],
      ["~2s", "extract duration"],
    ],
    detail:
      "Automated email ingestion, attachment conversion, text and image extraction, and durable cloud storage on a single core with 1GB RAM.",
  },
  {
    id: "SYS_03",
    title: "Production backup workflow",
    subtitle: "Database operations · Aroopa",
    status: "BACKGROUND JOB",
    color: "sky",
    nodes: ["Daily backup", "100GB database", "Separate threads", "Azure Blob"],
    metrics: [
      ["100GB", "production database"],
      ["Daily", "backup schedule"],
      ["Threads", "task isolation"],
    ],
    detail:
      "Automated daily production database backups, running on separate threads to avoid interfering with other tasks and storing the output in Azure Blob Storage.",
  },
  {
    id: "SYS_04",
    title: "Metadata storage evolution",
    subtitle: "Platform migration · Lumel",
    status: "COST OPTIMIZATION",
    color: "emerald",
    nodes: ["Customer DB", "Metadata migration", "OneLake JSON", "Planning apps"],
    metrics: [
      ["10", "core tables"],
      ["JSON", "storage format"],
      ["↓ Cost", "storage objective"],
    ],
    detail:
      "Re-architected configuration and metadata from the customer database into a NoSQL-style OneLake JSON structure across all projects, reducing storage cost.",
  },
];

const projects = [
  {
    name: "configure-express-app",
    description:
      "Scaffold an advanced Express MVC project with a starter REST API, dependency installation, and automatic Node.js version detection.",
    command: "npx configure-express-app",
    year: "2023",
  },
  {
    name: "extract-pdf-images",
    description:
      "Extract PDF images into a chosen folder. Returns a promise with page numbers and extracted image paths.",
    command: "npm i extract-pdf-images",
    year: "2024",
  },
  {
    name: "google-map-js",
    description:
      "Calculate distance, render routes, and resolve location details with Google Maps.",
    command: "npm i google-map-js",
    year: "2023",
  },
  {
    name: "node-uuid-unique",
    description: "A small focused utility for generating and validating unique UUIDs.",
    command: "npm i node-uuid-unique",
    year: "2024",
  },
  {
    name: "link-to-base64",
    description: "Convert remote file and image URLs into reusable base64 output.",
    command: "npm i link-to-base64",
    year: "2023",
  },
  {
    name: "kill-running-port",
    description: "Terminate the process holding a port and get development moving again.",
    command: "npm i kill-running-port",
    year: "2023",
  },
];

const contributions = [
  {
    repo: "Bruno",
    type: "API CLIENT",
    detail:
      "UI contributions and community PR reviews across state-management and interface architecture.",
  },
  {
    repo: "Express.js",
    type: "SERVER FRAMEWORK",
    detail:
      "Contributions and reviews focused on middleware design, routing internals, and project scaffolding.",
  },
  {
    repo: "PostHog",
    type: "PRODUCT ANALYTICS",
    detail:
      "Codebase contributions and PR reviews across analytics architecture and event ingestion.",
  },
];

function WindowBar({ title }: { title: string }) {
  return (
    <div className="window-bar">
      <div className="flex gap-2" aria-hidden="true">
        <span className="window-dot bg-[#ff5f57]" />
        <span className="window-dot bg-[#febc2e]" />
        <span className="window-dot bg-[#28c840]" />
      </div>
      <span className="absolute left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
        {title}
      </span>
      <span className="ml-auto text-[9px] text-zinc-700">UTF-8</span>
    </div>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-start gap-2 font-mono text-sm">
      <span className="shrink-0 text-emerald-400">saravana@portfolio</span>
      <span className="text-sky-400">~</span>
      <span className="text-zinc-600">$</span>
      <span className="text-zinc-200">{children}</span>
    </div>
  );
}

function TerminalResponse({ lines }: { lines: string[] }) {
  const text = lines.join("\n");
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let startedAt: number | undefined;
    const duration = Math.min(850, Math.max(220, text.length * 6));

    function finish() {
      window.cancelAnimationFrame(frame);
      setVisibleCount(text.length);
    }

    function reveal(timestamp: number) {
      startedAt ??= timestamp;
      const progress = Math.min(1, (timestamp - startedAt) / duration);
      setVisibleCount(Math.ceil(text.length * progress));
      if (progress < 1) frame = window.requestAnimationFrame(reveal);
    }

    function onMotionChange() {
      if (motion.matches) finish();
    }

    if (motion.matches) finish();
    else {
      setVisibleCount(0);
      frame = window.requestAnimationFrame(reveal);
    }
    motion.addEventListener("change", onMotionChange);
    return () => {
      window.cancelAnimationFrame(frame);
      motion.removeEventListener("change", onMotionChange);
    };
  }, [text]);

  return (
    <div className="terminal-response grid" role="status" aria-live="polite" aria-atomic="true">
      <span className="sr-only">{text}</span>
      <div className="invisible col-start-1 row-start-1 whitespace-pre-line" aria-hidden="true">
        {text}
      </div>
      <div
        className="terminal-response-text col-start-1 row-start-1 whitespace-pre-line"
        aria-hidden="true"
        data-revealing={visibleCount < text.length}
      >
        {text.slice(0, visibleCount)}
      </div>
    </div>
  );
}

function App() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);
  const istTime = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const localDateTime = now.toLocaleString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  });
  const [input, setInput] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundError, setSoundError] = useState("");
  const [soundLoading, setSoundLoading] = useState(true);
  const [showTerminalShortcut, setShowTerminalShortcut] = useState(false);
  const heroSection = useRef<HTMLElement>(null);
  const audioContext = useRef<AudioContext | null>(null);
  const audioFile = useRef<Promise<ArrayBuffer> | null>(null);
  const decodedAudio = useRef<Promise<AudioBuffer> | null>(null);
  const pressedKeys = useRef(new Set<string>());
  const terminalInput = useRef<HTMLInputElement>(null);
  const terminalBody = useRef<HTMLDivElement>(null);
  const nextOutputId = useRef(1);
  const soundAllowed = useRef(true);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    audioFile.current = fetch(`${import.meta.env.BASE_URL}sounds/keyboard-taps.wav`, { signal: controller.signal }).then(
      (response) => {
        if (!response.ok) throw new Error(`Keyboard audio returned ${response.status}`);
        return response.arrayBuffer();
      },
    );
    void audioFile.current.then(
      () => {
        window.clearTimeout(timeout);
        if (active) setSoundLoading(false);
      },
      () => {
        window.clearTimeout(timeout);
        if (active) {
          soundAllowed.current = false;
          setSoundEnabled(false);
          setSoundLoading(false);
          setSoundError("Could not load keyboard recording. Reload the page to retry.");
        }
      },
    );
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeout);
      if (audioContext.current && audioContext.current.state !== "closed") {
        void audioContext.current.close().catch((error: unknown) => {
          console.error("Could not close terminal audio:", error);
        });
      }
    };
  }, []);

  useEffect(() => {
    terminalInput.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const hero = heroSection.current;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowTerminalShortcut(!entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  async function playTypingSound(phase: "press" | "prepare" = "press", key = "") {
    if (!soundAllowed.current) return;
    if (phase === "prepare" && !navigator.userActivation?.isActive) return;
    const requestedAt = performance.now();
    try {
      if (typeof window.AudioContext !== "function") {
        throw new Error("Web Audio is not supported");
      }
      const context = audioContext.current ?? new AudioContext({ latencyHint: "interactive" });
      audioContext.current = context;
      if (context.state === "suspended") await context.resume();
      if (!soundAllowed.current) return;
      if (context.state !== "running") {
        throw new Error("Audio playback is paused or blocked by the browser");
      }
      if (!decodedAudio.current) {
        const file = audioFile.current;
        if (!file) throw new Error("Keyboard recording has not loaded");
        decodedAudio.current = file.then((data) => context.decodeAudioData(data));
      }
      const recording = await decodedAudio.current;
      if (!soundAllowed.current || phase === "prepare") return;
      // Do not replay old keystrokes if a cold download or decode was slow.
      if (performance.now() - requestedAt > 120) return;

      let sampleIndex: number;
      let pitch = 1;
      if (key === " ") {
        sampleIndex = 6;
        pitch = 0.93;
      } else if (key === "Enter") {
        sampleIndex = 7;
        pitch = 0.96;
      } else if (key === "Backspace" || key === "Delete") {
        sampleIndex = 8;
        pitch = 1.04;
      } else {
        let hash = 0;
        for (const character of key.toLowerCase()) {
          hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
        }
        sampleIndex = hash % 6;
        pitch = 0.99 + (hash % 4) * 0.01;
      }

      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = recording;
      source.playbackRate.value = pitch;
      gain.gain.value = sampleIndex >= 6 ? 0.75 : 0.65;
      source.connect(gain);
      gain.connect(context.destination);
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
      };
      // Nine isolated 80ms taps from the supplied recording; never play the typing loop.
      source.start(context.currentTime, sampleIndex * 0.08, 0.08);
    } catch (error) {
      soundAllowed.current = false;
      setSoundEnabled(false);
      setSoundError(
        error instanceof Error
          ? `Typing sound unavailable: ${error.message}`
          : "Typing sound unavailable in this browser.",
      );
    }
  }

  function toggleSound() {
    soundAllowed.current = !soundEnabled;
    setSoundEnabled(!soundEnabled);
    setSoundError("");
  }

  const [activeBenchmark, setActiveBenchmark] = useState(0);
  const benchmark = benchmarks[activeBenchmark];
  const [history, setHistory] = useState<Output[]>([
    {
      id: 0,
      command: "whoami",
      lines: ["Backend engineer. Performance enthusiast. Open-source builder."],
    },
  ]);
  useEffect(() => {
    if (history.length === 1 && history[0].id === 0) return;
    const body = terminalBody.current;
    body?.scrollTo({
      top: body.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [history]);

  function goTo(section: string) {
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  }

  function returnToTerminal() {
    terminalInput.current?.focus({ preventScroll: true });
    const body = terminalBody.current;
    body?.scrollTo({ top: body.scrollHeight, behavior: "auto" });
    document.getElementById("terminal")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "center",
    });
  }

  function execute(rawCommand: string) {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (command === "resume") {
      window.open(`${import.meta.env.BASE_URL}Saravanakumar_A_Resume.pdf`, "_blank");
    }

    if (
      ["impact", "systems", "experience", "skills", "workflow", "projects", "credentials"].includes(
        command,
      )
    ) {
      goTo(command);
    }

    const lines =
      commands[command] ??
      ([
        "impact",
        "systems",
        "experience",
        "workflow",
        "projects",
        "credentials",
        "resume",
      ].includes(command)
        ? [`Opening ${command}...`]
        : [`command not found: ${command}`, 'Type "help" to see available commands.']);

    const entry = { id: nextOutputId.current++, command, lines };
    setHistory((current) => [...current, entry].slice(-4));
    setInput("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    execute(input);
  }

  return (
    <div className="min-h-screen bg-[#070807] text-zinc-300">
      <div className="noise" />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#070807]/85 backdrop-blur-xl">
        <DeviceStatus />
        <div className="mx-auto flex h-16 max-w-[1440px] items-center px-4 sm:px-7">
          <a href="#top" className="flex items-center gap-3" aria-label="Home">
            <span className="grid size-8 place-items-center border border-emerald-400/40 bg-emerald-400/10 font-mono text-xs font-bold text-emerald-400">
              SA
            </span>
            <div className="hidden sm:block">
              <div className="font-mono text-xs font-semibold text-white">saravana.dev</div>
              <div className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                system online
              </div>
            </div>
          </a>

          <nav
            className="mx-auto hidden items-center gap-1 rounded-sm border border-white/[0.07] bg-white/[0.025] p-1 md:flex"
            aria-label="Main navigation"
          >
            {["impact", "systems", "experience", "skills", "projects"].map((item) => (
              <a key={item} href={`#${item}`} className="nav-command">
                ./{item}
              </a>
            ))}
          </nav>

          <a href={`${import.meta.env.BASE_URL}Saravanakumar_A_Resume.pdf`} download className="terminal-button ml-auto">
            <span className="text-emerald-400">↓</span>
            resume.pdf
          </a>
        </div>
      </header>

      <main id="top">
        <section
          ref={heroSection}
          id="about"
          className="relative flex min-h-screen scroll-mt-16 items-center overflow-hidden px-4 pb-16 pt-36 sm:px-7"
        >
          <div className="terminal-grid absolute inset-0" />
          <div className="scanline absolute inset-x-0 top-0 h-px" />
          <div className="relative mx-auto grid w-full max-w-[1440px] gap-8 xl:grid-cols-[1.05fr_.95fr] xl:items-center">
            <div className="py-6">
              <div className="mb-8 inline-flex items-center gap-3 border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Backend / Platform / Performance
              </div>
              <p className="mb-7 font-mono text-sm font-semibold text-zinc-400 sm:text-lg">
                <span className="text-emerald-400">const</span>{" "}
                <span className="text-sky-300">engineer</span> ={" "}
                <span className="text-amber-300">"Saravanakumar A"</span>;
              </p>
              <h1 className="hero-headline">
                <span className="block">Less latency.</span>
                <span className="hero-headline-accent block">More impact.</span>
              </h1>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300 sm:text-xs">
                Backend engineer. Systems thinker. Open-source builder.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
                I build the backend systems that keep complex products{" "}
                <span className="text-zinc-200">fast, reliable, and ready to scale.</span> Currently
                engineering Microsoft Fabric Planning at Lumel.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => goTo("experience")}
                  className="primary-command"
                >
                  <span className="text-zinc-950">$</span> view_experience
                  <span aria-hidden="true">↗</span>
                </button>
                <a href="mailto:saravanakumara512@gmail.com" className="secondary-command">
                  ./contact --now
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-5 font-mono text-[10px] text-zinc-500">
                <span>
                  <span className="text-emerald-400">01</span> Backend engineering
                </span>
                <span>
                  <span className="text-sky-400">02</span> Data platforms
                </span>
                <span>
                  <span className="text-violet-400">03</span> Open source
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" /> engineer.workspace
                </span>
                <span>Node.js / Azure / Fabric</span>
              </div>
              <div id="terminal" className="terminal-window scroll-mt-28">
                <WindowBar title="interactive-shell — zsh" />
                <div ref={terminalBody} className="h-[450px] overflow-y-auto p-5 font-mono sm:p-7">
                  <div className="terminal-welcome mb-6 text-xs leading-6 text-zinc-500">
                    <p>
                      Local time:{" "}
                      <time
                        dateTime={now.toISOString()}
                        className="terminal-local-time tabular-nums text-zinc-400"
                      >
                        {localDateTime}
                      </time>
                    </p>
                    <p>
                      <span className="text-emerald-300">
                        Welcome to my corner of the command line.
                      </span>
                    </p>
                    <p>
                      Explore the work. Inspect the stack. Type{" "}
                      <span className="text-emerald-400">help</span> to get started.
                    </p>
                  </div>
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={toggleSound}
                      aria-pressed={soundEnabled}
                      aria-label="Terminal typing sound"
                      className="quick-command"
                    >
                      sound:{" "}
                      <span className={soundEnabled ? "text-emerald-400" : "text-zinc-400"}>
                        {soundEnabled ? (soundLoading ? "loading…" : "on") : "off"}
                      </span>
                    </button>
                    {soundError && (
                      <p role="status" className="text-[10px] text-amber-300">
                        {soundError}
                      </p>
                    )}
                  </div>
                  {history.map((entry) => (
                    <div className="terminal-entry mb-6" key={entry.id}>
                      <Prompt>{entry.command}</Prompt>
                      <div className="ml-0 border-l border-emerald-400/20 pl-4 font-mono text-xs leading-6 text-zinc-400 sm:ml-4">
                        <TerminalResponse lines={entry.lines} />
                      </div>
                    </div>
                  ))}
                  <form onSubmit={onSubmit} className="flex items-center gap-2 font-mono text-sm">
                    <span className="hidden text-emerald-400 sm:inline">saravana@portfolio</span>
                    <span className="text-sky-400">~</span>
                    <span className="text-zinc-600">$</span>
                    <input
                      ref={terminalInput}
                      value={input}
                      onChange={(event) => {
                        setInput(event.target.value);
                        const nativeEvent = event.nativeEvent;
                        if (
                          pressedKeys.current.size === 0 &&
                          nativeEvent instanceof InputEvent &&
                          !nativeEvent.isComposing &&
                          nativeEvent.inputType === "insertText"
                        ) {
                          const key = nativeEvent.data?.slice(-1) ?? "";
                          void playTypingSound("press", key);
                        }
                      }}
                      onKeyDown={(event) => {
                        const keyId = event.code || event.key;
                        const isDeletion = event.key === "Backspace" || event.key === "Delete";
                        if (
                          !event.repeat &&
                          !pressedKeys.current.has(keyId) &&
                          (isDeletion || (!event.ctrlKey && !event.metaKey && !event.altKey)) &&
                          !event.nativeEvent.isComposing &&
                          (event.key.length === 1 ||
                            ["Enter", "Backspace", "Delete"].includes(event.key))
                        ) {
                          pressedKeys.current.add(keyId);
                          void playTypingSound("press", event.key);
                        }
                      }}
                      onKeyUp={(event) => {
                        pressedKeys.current.delete(event.code || event.key);
                      }}
                      onFocus={() => void playTypingSound("prepare")}
                      onBlur={() => pressedKeys.current.clear()}
                      className="min-w-0 flex-1 border-0 bg-transparent text-zinc-100 caret-emerald-400 outline-none placeholder:text-zinc-700"
                      placeholder="type a command..."
                      aria-label="Terminal command"
                      spellCheck="false"
                      autoComplete="off"
                      autoCapitalize="none"
                      autoCorrect="off"
                    />
                  </form>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {["help", "systems", "skills", "experience", "contact", "clear"].map(
                      (command, index) => (
                        <button
                          type="button"
                          onClick={() => execute(command)}
                          className="quick-command terminal-shortcut"
                          style={{ animationDelay: `${180 + index * 35}ms` }}
                          key={command}
                        >
                          {command}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.07] bg-[#0b0d0b] px-4 sm:px-7">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {[
              ["04+", "years.experience"],
              ["100x", "faster.row_access"],
              ["06", "npm.packages"],
              ["40M", "records.optimized"],
            ].map(([value, label]) => (
              <div
                className="flex items-baseline gap-4 px-2 py-7 sm:justify-center sm:px-6"
                key={label}
              >
                <span className="font-display text-4xl font-semibold text-white">{value}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          id="impact"
          className="relative scroll-mt-20 overflow-hidden px-4 py-24 sm:px-7 sm:py-32"
        >
          <div className="impact-glow" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1440px]">
            <div className="section-heading">
              <div>
                <span className="section-kicker">00 / PERFORMANCE_LAB</span>
                <h2>
                  Not just built.
                  <br />
                  <span className="text-emerald-400">Made faster.</span>
                </h2>
              </div>
              <p>
                Five engineering outcomes.
                <br />
                Explore the problem, approach, and impact.
              </p>
            </div>
            <div
              className="mt-12 flex flex-wrap gap-2"
              role="group"
              aria-label="Select performance case study"
            >
              {benchmarks.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={activeBenchmark === index}
                  aria-controls="benchmark-detail"
                  className={`benchmark-tab ${activeBenchmark === index ? "benchmark-tab-active" : ""}`}
                  onClick={() => setActiveBenchmark(index)}
                >
                  <span className="opacity-50">0{index + 1}</span> {item.label}
                </button>
              ))}
            </div>
            <article
              id="benchmark-detail"
              className="benchmark-panel mt-5"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="grid lg:grid-cols-[1.05fr_.95fr]">
                <div className="p-6 sm:p-10 lg:border-r lg:border-white/10">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-sky-300">
                    {benchmark.company}
                  </div>
                  <h3 className="mt-5 max-w-lg font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {benchmark.title}
                  </h3>
                  <p className="mt-3 font-mono text-[10px] leading-5 text-zinc-500">
                    {benchmark.context}
                  </p>
                  <div className="my-9 space-y-5">
                    <div>
                      <div className="mb-2 flex justify-between font-mono text-[10px]">
                        <span className="text-zinc-500">BEFORE</span>
                        <span className="text-zinc-300">
                          {benchmark.before}
                          {benchmark.unit}
                        </span>
                      </div>
                      <div className="h-3 bg-white/5">
                        <div className="h-full w-full bg-zinc-600/70" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-2 flex justify-between font-mono text-[10px]">
                        <span className="text-emerald-400">AFTER</span>
                        <span className="text-emerald-300">
                          {benchmark.after}
                          {benchmark.unit}
                        </span>
                      </div>
                      <div className="h-3 bg-white/5">
                        <div
                          className="benchmark-result h-full bg-emerald-400"
                          style={{ width: `${100 - benchmark.reduction}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
                    <span className="font-display text-6xl font-semibold tracking-tighter text-emerald-300">
                      {benchmark.ratio}
                    </span>
                    <span className="pb-2 font-mono text-[10px] uppercase leading-5 tracking-widest text-zinc-400">
                      faster
                      <br />
                      <span className="text-zinc-600">reported in resume</span>
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center border-t border-white/10 p-6 sm:p-10 lg:border-t-0">
                  {[
                    ["01", "THE CHALLENGE", benchmark.problem],
                    ["02", "THE ENGINEERING", benchmark.approach],
                    ["03", "THE OUTCOME", benchmark.result],
                  ].map(([number, label, detail]) => (
                    <div className="case-step" key={label}>
                      <span className="font-mono text-[10px] text-emerald-400/60">{number}</span>
                      <div>
                        <h4 className="font-mono text-[9px] tracking-widest text-zinc-400">
                          {label}
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-zinc-400">{detail}</p>
                      </div>
                    </div>
                  ))}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {benchmark.tags.map((tag) => (
                      <span className="skill-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="border-t border-white/10 px-6 py-3 font-mono text-[9px] leading-5 text-zinc-500 sm:px-10">
                SOURCE: Resume-reported results, not live benchmarks. Ranges reflect the original
                figures; bar lengths use the upper bound.
              </div>
            </article>
          </div>
        </section>

        <section
          id="systems"
          className="scroll-mt-16 border-b border-white/[0.07] bg-[#0b0d0b] px-4 py-24 sm:px-7 sm:py-32"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="section-heading">
              <div>
                <span className="section-kicker">01 / SYSTEM_ARCHITECTURE.MAP</span>
                <h2>Systems under load</h2>
              </div>
              <p>
                Real production flows, visualized
                <br className="hidden sm:block" /> from request to persistence.
              </p>
            </div>

            <div className="mt-14 grid gap-5 xl:grid-cols-2">
              {systems.map((system) => (
                <article className="architecture-panel" key={system.id}>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4">
                    <div className="flex items-center gap-3 font-mono text-[10px]">
                      <span className="text-zinc-600">{system.id}</span>
                      <span className="text-white">{system.title}</span>
                    </div>
                    <span className={`status-pill ${system.color === "sky" ? "status-blue" : ""}`}>
                      <span className="size-1.5 rounded-full bg-current" />
                      {system.status}
                    </span>
                  </div>
                  <div className="p-5 sm:p-7">
                    <div className="mb-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                      <span>{system.subtitle}</span>
                      <span>conceptual flow</span>
                    </div>

                    <div className="system-flow">
                      {system.nodes.map((node, index) => (
                        <div className="contents" key={node}>
                          <div className="system-node">
                            <span className="mb-2 font-mono text-[9px] text-zinc-700">
                              0{index + 1}
                            </span>
                            <span>{node}</span>
                          </div>
                          {index < system.nodes.length - 1 && (
                            <div className="flow-link" aria-hidden="true">
                              <span />
                              <b>›</b>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 grid grid-cols-3 border border-white/[0.08]">
                      {system.metrics.map(([value, label]) => (
                        <div
                          className="border-r border-white/[0.08] p-3 last:border-r-0 sm:p-4"
                          key={label}
                        >
                          <div className="font-mono text-base font-semibold text-amber-300 sm:text-lg">
                            {value}
                          </div>
                          <div className="mt-1 font-mono text-[8px] uppercase leading-4 tracking-wider text-zinc-600">
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-6 text-sm leading-7 text-zinc-500">
                      <span className="mr-2 font-mono text-emerald-400">{"//"}</span>
                      {system.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
              <div className="telemetry-panel">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                  <span className="font-mono text-[10px] text-zinc-400">
                    performance_telemetry.csv
                  </span>
                  <span className="font-mono text-[9px] text-emerald-400">RESUME SNAPSHOT</span>
                </div>
                <div className="space-y-6 p-5 sm:p-7">
                  {[
                    ["PowerTable row cache", "8ms", "99% faster", 99],
                    ["Sheet deletion", "2.5s", "92% faster", 92],
                    ["PDF extraction", "~2s", "86% faster", 86],
                    ["40M record search", "4s", "79% faster", 79],
                    ["2GB blob upload", "~4s", "91% faster", 91],
                  ].map(([label, value, delta, width]) => (
                    <div
                      className="grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-2"
                      key={label as string}
                    >
                      <div className="font-mono text-[10px] text-zinc-400">{label}</div>
                      <div className="font-mono text-[10px]">
                        <span className="text-white">{value}</span>
                        <span className="ml-3 text-emerald-400">{delta}</span>
                      </div>
                      <div className="col-span-2 h-1 overflow-hidden bg-white/[0.06]">
                        <div
                          className="telemetry-bar h-full bg-emerald-400"
                          style={{ "--bar-width": `${width}%` } as React.CSSProperties}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="telemetry-panel p-5 sm:p-7">
                <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                  runtime.capabilities
                </div>
                <div className="mt-6 grid grid-cols-2 gap-px bg-white/[0.08]">
                  {[
                    ["API design", "REST / OpenAPI"],
                    ["Validation", "Joi / Zod"],
                    ["Data access", "TypeORM"],
                    ["Security", "JWT / testing"],
                    ["Realtime", "Socket"],
                    ["Quality", "TDD / Mocha"],
                    ["Scale", "Cluster / workers"],
                    ["Docs", "Swagger"],
                  ].map(([label, value]) => (
                    <div className="bg-[#0b0d0b] p-4" key={label}>
                      <div className="font-mono text-[8px] uppercase tracking-widest text-zinc-700">
                        {label}
                      </div>
                      <div className="mt-2 font-mono text-[10px] text-sky-300">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-16 px-4 py-24 sm:px-7 sm:py-32">
          <div className="mx-auto max-w-[1440px]">
            <div className="section-heading">
              <div>
                <span className="section-kicker">02 / WORK_HISTORY.LOG</span>
                <h2>Selected experience</h2>
              </div>
              <p>
                Impact measured in milliseconds,
                <br className="hidden sm:block" /> not just lines of code.
              </p>
            </div>

            <div className="mt-14 border-t border-white/10">
              {roles.map((role) => (
                <article className="role-row group" key={role.index}>
                  <div className="font-mono text-xs text-zinc-700 transition group-hover:text-emerald-400">
                    {role.index}
                  </div>
                  <div>
                    <div className="mb-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {role.company}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                      {role.context}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xs font-semibold text-emerald-400">
                      {role.role}
                    </div>
                    <div className="mt-2 font-mono text-[10px] text-zinc-600">{role.date}</div>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
                      {role.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 font-mono text-xs leading-6 text-zinc-500">
                      {role.bullets.map((bullet) => (
                        <li className="flex gap-3" key={bullet}>
                          <span className="text-emerald-500">+</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {role.stack.map((item) => (
                        <span className="skill-tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                    {role.stats.map(([value, label]) => (
                      <div className="border border-white/[0.07] bg-white/[0.025] p-4" key={label}>
                        <div className="font-mono text-sm font-semibold text-amber-300">
                          {value}
                        </div>
                        <div className="mt-1 font-mono text-[9px] uppercase tracking-wider text-zinc-600">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="scroll-mt-16 border-y border-white/[0.07] bg-[#0b0d0b] px-4 py-24 sm:px-7 sm:py-32"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="section-heading">
              <div>
                <span className="section-kicker">03 / TECH_STACK.JSON</span>
                <h2>Tools of the trade</h2>
              </div>
              <p>
                A practical stack selected for
                <br className="hidden sm:block" /> reliability and scale.
              </p>
            </div>
            <div className="mt-14 grid border-l border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map(([group, items], index) => (
                <div className="skill-cell group" key={group}>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-emerald-400">
                      {group}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-700">0{index + 1}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span className="skill-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="scroll-mt-20 px-4 py-24 sm:px-7 sm:py-32">
          <div className="mx-auto max-w-[1440px]">
            <div className="section-heading">
              <div>
                <span className="section-kicker">ENGINEERING / FROM_IDEA_TO_PRODUCTION</span>
                <h2>Beyond the endpoint.</h2>
              </div>
              <p>
                Architecture. Implementation. Delivery.
                <br />
                Ownership across the engineering lifecycle.
              </p>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {practices.map((practice, index) => (
                <article className="practice-card" key={practice.title}>
                  <div className="flex items-center justify-between">
                    <span className="practice-number">0{index + 1}</span>
                    <span className="font-mono text-xl text-emerald-400/50" aria-hidden="true">
                      {["⌘", "⇄", "⌁", "↗"][index]}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-semibold text-white">
                    {practice.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
                    {practice.description}
                  </p>
                  <div className="my-6 border-y border-white/10 py-3 font-mono text-[10px] text-sky-300">
                    {practice.artifact}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {practice.tags.map((tag) => (
                      <span className="font-mono text-[9px] text-zinc-500" key={tag}>
                        #{tag.replaceAll(" ", "_")}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-5 grid gap-6 border border-violet-400/20 bg-violet-400/[0.04] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-violet-300">
                  AI_AUGMENTED · ENGINEER_LED
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                  A faster feedback loop. The same engineering rigor.
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">
                  Prompt engineering, AI-assisted debugging, performance analysis, and code review
                  support the workflow — alongside testing, production metrics, and human review.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["GitHub Copilot", "ChatGPT", "Claude"].map((tool) => (
                  <span className="skill-tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-16 border-t border-white/[0.07] px-4 py-24 sm:px-7 sm:py-32"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="section-heading">
              <div>
                <span className="section-kicker">04 / OPEN_SOURCE.DIR</span>
                <h2>Built in public</h2>
              </div>
              <p>
                Small developer tools that solve
                <br className="hidden sm:block" /> specific, recurring problems.
              </p>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {projects.map((project, index) => (
                <a
                  className="project-window group"
                  href={`https://www.npmjs.com/package/${project.name}`}
                  target="_blank"
                  rel="noreferrer"
                  key={project.name}
                >
                  <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3 font-mono text-[9px] text-zinc-600">
                    <span>package_{String(index + 1).padStart(2, "0")}.json</span>
                    <span>{project.year} ↗</span>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="grid size-11 place-items-center border border-emerald-400/20 bg-emerald-400/[0.07] font-mono text-lg text-emerald-400">
                        &gt;_
                      </div>
                      <span className="border border-white/10 px-2 py-1 font-mono text-[9px] text-zinc-500">
                        npm / public
                      </span>
                    </div>
                    <h3 className="mt-8 font-display text-2xl font-semibold text-white transition group-hover:text-emerald-300">
                      {project.name}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-500">
                      {project.description}
                    </p>
                    <div className="mt-7 overflow-x-auto border border-white/[0.07] bg-black/30 px-4 py-3 font-mono text-xs">
                      <span className="text-zinc-700">$ </span>
                      <span className="text-amber-200">{project.command}</span>
                      <span className="ml-1 inline-block h-4 w-1.5 translate-y-1 bg-emerald-400 opacity-0 group-hover:opacity-100" />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-20">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-sky-400">
                    COMMUNITY_ACTIVITY
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    Repository contributions
                  </h3>
                </div>
                <span className="font-mono text-[9px] text-zinc-700">3 upstream ecosystems</span>
              </div>
              <div className="grid gap-3 lg:grid-cols-3">
                {contributions.map((item, index) => (
                  <article className="contribution-card group" key={item.repo}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] text-zinc-700">
                        PR_{String(index + 1).padStart(3, "0")}
                      </span>
                      <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.7)]" />
                    </div>
                    <div className="mt-8 font-display text-2xl font-semibold text-white group-hover:text-emerald-300">
                      {item.repo}
                    </div>
                    <div className="mt-2 font-mono text-[9px] tracking-[0.15em] text-sky-400">
                      {item.type}
                    </div>
                    <p className="mt-5 text-sm leading-7 text-zinc-500">{item.detail}</p>
                    <div className="mt-7 flex items-center gap-2 font-mono text-[9px] text-zinc-700">
                      <span className="text-emerald-400">↗</span>
                      contributor & code reviewer
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="credentials"
          className="scroll-mt-16 border-y border-white/[0.07] bg-[#0b0d0b] px-4 py-24 sm:px-7 sm:py-32"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="section-heading">
              <div>
                <span className="section-kicker">05 / CREDENTIALS.VERIFY</span>
                <h2>Proof of foundation</h2>
              </div>
              <p>
                Academic grounding paired with
                <br className="hidden sm:block" /> continuously tested skills.
              </p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
              <article className="credential-feature">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                  <span className="font-mono text-[10px] text-zinc-400">education.json</span>
                  <span className="status-pill">
                    <span className="size-1.5 rounded-full bg-current" /> VERIFIED
                  </span>
                </div>
                <div className="grid gap-8 p-6 sm:grid-cols-[auto_1fr] sm:p-9">
                  <div className="grid size-24 place-items-center border border-emerald-400/20 bg-emerald-400/[0.05]">
                    <div className="text-center">
                      <div className="font-display text-3xl font-semibold text-white">8.92</div>
                      <div className="font-mono text-[8px] text-emerald-400">CGPA / 10</div>
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                      2020 — 2022 · Coimbatore
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                      Master of Computer Applications
                    </h3>
                    <p className="mt-2 text-sm text-zinc-500">PSG College of Arts and Science</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {["Computer Applications", "Software Engineering", "Data Systems"].map(
                        (item) => (
                          <span className="skill-tag" key={item}>
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </article>

              <div className="grid gap-3">
                {[
                  [
                    "JavaScript",
                    "Intermediate",
                    "0723cd6ab737",
                    "https://www.hackerrank.com/certificates/0723cd6ab737",
                  ],
                  [
                    "REST API",
                    "Intermediate",
                    "bbcabf23cd1a",
                    "https://www.hackerrank.com/certificates/bbcabf23cd1a",
                  ],
                  [
                    "SQL",
                    "Basic",
                    "a616c306123f",
                    "https://www.hackerrank.com/certificates/a616c306123f",
                  ],
                ].map(([name, level, code, href]) => (
                  <a
                    className="certificate-row group"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    key={name}
                  >
                    <div className="grid size-10 place-items-center border border-white/[0.08] font-mono text-xs text-emerald-400">
                      ✓
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-xs text-white group-hover:text-emerald-300">
                        {name}
                      </div>
                      <div className="mt-1 font-mono text-[9px] text-zinc-600">
                        {level} · ID {code}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-zinc-700 transition group-hover:translate-x-1 group-hover:text-emerald-400">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 px-4 py-8 sm:px-7">
          <div className="mx-auto max-w-[1440px] border border-emerald-400/20 bg-emerald-400/[0.055] p-6 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
                  READY_FOR_NEW_PROCESS
                </div>
                <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl">
                  Have a hard engineering problem?
                  <span className="text-zinc-600"> Let’s debug it together.</span>
                </h2>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-emerald-400/15 pt-6 font-mono text-[10px] text-zinc-400">
                <a
                  className="transition hover:text-emerald-300"
                  href="mailto:saravanakumara512@gmail.com"
                >
                  email ↗
                </a>
                <a
                  className="transition hover:text-emerald-300"
                  href="https://www.linkedin.com/in/saravana-in"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
                <a
                  className="transition hover:text-emerald-300"
                  href={`${import.meta.env.BASE_URL}Saravanakumar_A_Resume.pdf`}
                  download
                >
                  download resume ↓
                </a>
                <span className="sm:ml-auto">
                  Trichy, India ·{" "}
                  <time dateTime={now.toISOString()} className="tabular-nums text-emerald-300">
                    {istTime}
                  </time>{" "}
                  IST / UTC+05:30
                </span>
              </div>
              <a href="mailto:saravanakumara512@gmail.com" className="primary-command w-fit">
                $ initialize_contact
              </a>
            </div>
          </div>
        </section>
      </main>

      {showTerminalShortcut && (
        <button
          type="button"
          onClick={returnToTerminal}
          aria-label="Back to terminal"
          aria-controls="terminal"
          className="terminal-return group fixed bottom-6 right-4 z-40 grid size-12 cursor-pointer place-items-center rounded-lg border border-emerald-400/40 bg-[#0b120e]/95 text-emerald-300 shadow-[0_8px_35px_-8px_rgba(52,211,153,.5)] backdrop-blur transition hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-950 sm:right-7"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path d="m7 9 3 3-3 3m6 0h4" />
          </svg>
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-emerald-300 font-mono text-[10px] text-emerald-950"
          >
            ↑
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-14 whitespace-nowrap rounded border border-emerald-400/20 bg-[#0b120e] px-3 py-2 font-mono text-[10px] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            Back to terminal
          </span>
        </button>
      )}

      <footer className="px-4 py-8 font-mono text-[10px] uppercase tracking-widest text-zinc-700 sm:px-7">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Saravanakumar A</span>
          <span className="text-emerald-400/60">status: all systems operational</span>
          <span>
            Trichy · India ·{" "}
            <time dateTime={now.toISOString()} className="tabular-nums">
              {istTime}
            </time>{" "}
            IST
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
