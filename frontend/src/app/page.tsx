"use client";

import { useState, useCallback, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { useTheme } from "@/components/theme-provider";
import CodeEditor from "@/components/code-editor";
import { ProfileButton } from "@/components/profile-button";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Play,
  Send,
  Loader2,
  Sun,
  Moon,
  Flame,
  Terminal,
  ChevronRightIcon,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  RotateCcw,
  Minus,
  Plus,
  CircleCheck,
  CircleX,
  AlertTriangle,
  Zap,
  FileCode2,
  SearchCode,
} from "lucide-react";

import { API_URL } from "@/lib/config";

/* ─── Default fallback starter code ─── */
const DEFAULT_STARTER = `// Loading problem...\n`;

/* ═══════════════════════════════════════════════════════
   HEADER / NAVBAR (52px)
   ═══════════════════════════════════════════════════════ */
function Navbar({
  isSubmitting,
  handleSubmit,
  handleRun,
  isRunning,
}: {
  isSubmitting: boolean;
  handleSubmit: () => void;
  handleRun: () => void;
  isRunning: boolean;
}) {
  const { theme, cycleTheme } = useTheme();
  const [navMounted, setNavMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNavMounted(true);
  }, []);

  const themeIcon = !navMounted ? null : theme === "paper" ? (
    <Sun className="size-4" />
  ) : theme === "ember" ? (
    <Flame className="size-4" />
  ) : (
    <Moon className="size-4" />
  );

  const themeLabel = !navMounted
    ? "Midnight"
    : theme === "paper" ? "Paper" : theme === "ember" ? "Ember" : "Midnight";

  return (
    <header
      className="relative z-20 flex shrink-0 items-center justify-between px-4"
      style={{
        height: 52,
        background: "var(--bg-panel)",
        borderBottom: "1px solid var(--lv-border)",
      }}
    >
      {/* Left — Logo + Navigation */}
      <div className="flex flex-1 items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer select-none">
          <div
            className="flex items-center justify-center rounded-md"
            style={{
              width: 28,
              height: 28,
              background: "var(--lv-accent-soft)",
            }}
          >
            <Zap className="size-4" style={{ color: "var(--lv-accent)" }} />
          </div>
          <span
            className="text-[15px] font-semibold tracking-tight"
            style={{ color: "var(--lv-text)" }}
          >
            LeetVari
          </span>
        </div>

        <Link
          href="/problems"
          className="btn-press flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors focus-ring"
          style={{
            color: "var(--lv-text-2)",
            background: "transparent",
            border: "none",
          }}
          aria-label="Browse problems"
        >
          <FileCode2 className="size-3.5 opacity-60" />
          Problems
        </Link>

        {/* Prev / Next arrows */}
        <div className="flex items-center gap-1">
          <button
            className="btn-press flex items-center justify-center rounded-md focus-ring"
            style={{
              width: 28,
              height: 28,
              color: "var(--lv-text-3)",
              background: "transparent",
              border: "none",
            }}
            aria-label="Previous problem"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            className="btn-press flex items-center justify-center rounded-md focus-ring"
            style={{
              width: 28,
              height: 28,
              color: "var(--lv-text-3)",
              background: "transparent",
              border: "none",
            }}
            aria-label="Next problem"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Center — Run + Submit */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleRun}
          disabled={isRunning}
          className="btn-press flex items-center gap-1.5 rounded-md px-4 py-1.5 text-[13px] font-medium transition-all focus-ring disabled:opacity-50"
          style={{
            background: "var(--bg-raised)",
            color: "var(--lv-text)",
            border: "1px solid var(--lv-border)",
          }}
          aria-label="Elaborate design"
        >
          {isRunning ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <SearchCode className="size-3.5" />
          )}
          Elaborate
          <kbd
            className="ml-1 hidden rounded px-1 py-0.5 text-[10px] font-normal sm:inline-block"
            style={{
              background: "var(--bg-hover)",
              color: "var(--lv-text-3)",
              border: "1px solid var(--lv-border)",
            }}
          >
            Ctrl+&apos;
          </kbd>
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="btn-press btn-glow flex items-center gap-1.5 rounded-md px-4 py-1.5 text-[13px] font-semibold transition-all focus-ring disabled:opacity-50"
          style={{
            background: "var(--lv-accent-solid)",
            color: "var(--primary-foreground)",
            border: "none",
          }}
          aria-label="Submit solution"
        >
          {isSubmitting ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Send className="size-3.5" />
          )}
          {isSubmitting ? "Submitting…" : "Submit"}
        </button>
      </div>

      {/* Right — Theme toggle + Avatar */}
      <div className="flex flex-1 items-center justify-end gap-3">
        {/* Theme toggle */}
        <button
          onClick={cycleTheme}
          className="btn-press flex items-center justify-center rounded-md focus-ring"
          style={{
            width: 32,
            height: 32,
            background: "var(--bg-raised)",
            color: "var(--lv-text-2)",
            border: "1px solid var(--lv-border)",
          }}
          aria-label={`Switch theme (current: ${themeLabel})`}
          title={`Theme: ${themeLabel}`}
          suppressHydrationWarning
        >
          {themeIcon}
        </button>

        {/* Avatar */}
        <ProfileButton />
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════
   TAB BAR (reusable)
   ═══════════════════════════════════════════════════════ */
function TabBar({
  tabs,
  active,
  onTabChange,
  trailing,
}: {
  tabs: { key: string; label: string; icon?: React.ReactNode }[];
  active: string;
  onTabChange: (key: string) => void;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="tab-bar">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={`tab-item ${active === tab.key ? "active" : ""}`}
          onClick={() => onTabChange(tab.key)}
          aria-selected={active === tab.key}
          role="tab"
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
      {trailing && (
        <div className="ml-auto flex items-center pr-2">{trailing}</div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PROBLEM PANEL
   ═══════════════════════════════════════════════════════ */
function ProblemPanel({ problem }: { problem: { id: number; title: string; description: string; difficulty: string } | null }) {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { key: "description", label: "Description" },
  ];

  return (
    <div className="flex h-full flex-col">
      <TabBar tabs={tabs} active={activeTab} onTabChange={setActiveTab} />

      <div
        className="flex-1 overflow-y-auto p-6"
        style={{ color: "var(--lv-text-2)" }}
      >
        {activeTab === "description" && (
          <>
            {/* Title row */}
            {problem ? (
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <h1
                className="text-xl font-bold tracking-tight"
                style={{ color: "var(--lv-text)", fontSize: 22 }}
              >
                {problem.id}. {problem.title}
              </h1>
              <span className={`badge-${problem.difficulty.toLowerCase()} inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold`}>
                {problem.difficulty}
              </span>
            </div>
            ) : (
            <div className="mb-5">
              <p className="text-sm" style={{ color: "var(--lv-text-3)" }}>Loading problem...</p>
            </div>
            )}

            {/* Description (from backend markdown) */}
            {problem && (
              <div
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "var(--lv-text-2)",
                }}
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    table: ({ node: _node, ...props }) => (
                      <div className="overflow-x-auto my-4 rounded-lg" style={{ border: "1px solid var(--lv-border)" }}>
                        <table className="truth-table w-full text-sm" style={{ borderCollapse: "collapse" }} {...props} />
                      </div>
                    ),
                    thead: ({ node: _node, ...props }) => (
                      <thead style={{ borderBottom: "1px solid var(--lv-border-strong)" }} {...props} />
                    ),
                    th: ({ node: _node, ...props }) => (
                      <th className="px-4 font-medium" style={{ height: 44, color: "var(--lv-text-2)", fontSize: 12, borderLeft: "1px solid var(--lv-border-strong)" }} {...props} />
                    ),
                    td: ({ node: _node, ...props }) => (
                      <td className="px-4" style={{ height: 44, fontSize: 14, borderLeft: "1px solid var(--lv-border-strong)", borderBottom: "1px solid var(--lv-border)" }} {...props} />
                    ),
                    code: ({ node: _node, className, ...props }) => {
                      const match = /language-(\w+)/.exec(className || "");
                      return !match ? (
                        <code className="code-chip" {...props} />
                      ) : (
                        <pre
                          className="rounded-lg p-4 font-mono text-[13px] leading-relaxed block overflow-x-auto my-4"
                          style={{ background: "var(--bg-editor)", border: "1px solid var(--lv-border)" }}
                        >
                          <code className={className} {...props} />
                        </pre>
                      );
                    },
                    h1: ({ node: _node, ...props }) => <h1 className="text-xl font-bold mt-6 mb-3" style={{ color: "var(--lv-text)" }} {...props} />,
                    h2: ({ node: _node, ...props }) => <h2 className="text-lg font-semibold mt-6 mb-3" style={{ color: "var(--lv-text)" }} {...props} />,
                    h3: ({ node: _node, ...props }) => <h3 className="section-label mt-6 mb-3" {...props} />,
                    p: ({ node: _node, ...props }) => <p className="mb-4" {...props} />,
                    ul: ({ node: _node, ...props }) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
                    ol: ({ node: _node, ...props }) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
                    li: ({ node: _node, ...props }) => <li {...props} />,
                    img: ({ node: _node, src, alt, ...props }) => {
                      if (typeof src === 'string' && src.endsWith('.svg')) {
                        return <InlineSvg src={src} alt={alt} />;
                      }
                      return <img src={src || ""} alt={alt || ""} className="rounded-lg my-4 max-w-full" {...props} />;
                    }
                  }}
                >
                  {problem.description}
                </ReactMarkdown>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function InlineSvg({ src, alt }: { src: string; alt?: string }) {
  const [svg, setSvg] = useState<string | null>(null);
  useEffect(() => {
    fetch(src).then(r => r.text()).then(setSvg).catch(console.error);
  }, [src]);
  if (!svg) return <div className="skeleton w-full h-48 rounded-lg my-6"></div>;
  return (
    <div 
      className="my-6 flex justify-center svg-wrapper transition-colors" 
      dangerouslySetInnerHTML={{ __html: svg }} 
      title={alt}
    />
  );
}

/* ═══════════════════════════════════════════════════════
   EDITOR TOOLBAR
   ═══════════════════════════════════════════════════════ */
function EditorToolbar({
  fontSize,
  setFontSize,
  onReset,
  isFullscreen,
  onToggleFullscreen,
}: {
  fontSize: number;
  setFontSize: (s: number) => void;
  onReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {/* Font size controls */}
      <button
        onClick={() => setFontSize(Math.max(10, fontSize - 1))}
        className="btn-press flex items-center justify-center rounded focus-ring"
        style={{
          width: 24,
          height: 24,
          color: "var(--lv-text-3)",
          background: "transparent",
          border: "none",
        }}
        aria-label="Decrease font size"
      >
        <Minus className="size-3" />
      </button>
      <span
        className="tabular-nums text-[11px] font-medium"
        style={{ color: "var(--lv-text-3)", minWidth: 24, textAlign: "center" }}
      >
        {fontSize}
      </span>
      <button
        onClick={() => setFontSize(Math.min(24, fontSize + 1))}
        className="btn-press flex items-center justify-center rounded focus-ring"
        style={{
          width: 24,
          height: 24,
          color: "var(--lv-text-3)",
          background: "transparent",
          border: "none",
        }}
        aria-label="Increase font size"
      >
        <Plus className="size-3" />
      </button>

      <div
        className="mx-1"
        style={{ width: 1, height: 16, background: "var(--lv-border)" }}
      />

      {/* Reset */}
      <button
        onClick={onReset}
        className="btn-press flex items-center justify-center rounded focus-ring"
        style={{
          width: 24,
          height: 24,
          color: "var(--lv-text-3)",
          background: "transparent",
          border: "none",
        }}
        aria-label="Reset to starter code"
        title="Reset to starter code"
      >
        <RotateCcw className="size-3.5" />
      </button>

      {/* Fullscreen */}
      <button
        onClick={onToggleFullscreen}
        className="btn-press flex items-center justify-center rounded focus-ring"
        style={{
          width: 24,
          height: 24,
          color: "var(--lv-text-3)",
          background: "transparent",
          border: "none",
        }}
        aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
      >
        {isFullscreen ? (
          <Minimize2 className="size-3.5" />
        ) : (
          <Maximize2 className="size-3.5" />
        )}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   OUTPUT / CONSOLE PANEL
   ═══════════════════════════════════════════════════════ */
type ResultState = "idle" | "running" | "accepted" | "wrong" | "error" | "warning";

function OutputPanel({
  elaborateOutput,
  elaborateState,
  submitOutput,
  submitState,
  submitMetrics,
}: {
  elaborateOutput: string;
  elaborateState: ResultState;
  submitOutput: string;
  submitState: ResultState;
  submitMetrics?: Record<string, number>;
}) {
  const [activeTab, setActiveTab] = useState("elaborate");

  useEffect(() => {
    if (elaborateState === "running") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab("elaborate");
    }
  }, [elaborateState]);

  useEffect(() => {
    if (submitState === "running") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab("result");
    }
  }, [submitState]);

  const tabs = [
    { key: "elaborate", label: "Elaborate", icon: <SearchCode className="size-3.5" /> },
    { key: "result", label: "Result", icon: <Terminal className="size-3.5" /> },
  ];

  return (
    <div className="flex h-full flex-col">
      <TabBar tabs={tabs} active={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 overflow-y-auto">
        {/* ELABORATE TAB */}
        {activeTab === "elaborate" && (
          <div className="p-4">
            {elaborateState === "idle" && (
              <div className="flex flex-col items-center justify-center py-8 gap-2">
                <SearchCode
                  className="size-8 mb-2"
                  style={{ color: "var(--lv-text-3)", opacity: 0.5 }}
                />
                <p className="text-sm" style={{ color: "var(--lv-text-3)" }}>
                  Press{" "}
                  <kbd className="code-chip" style={{ fontSize: 12 }}>
                    Elaborate
                  </kbd>{" "}
                  (Ctrl+&apos;) to check your design for syntax errors.
                </p>
              </div>
            )}
            {elaborateState === "running" && (
              <div className="flex flex-col items-center justify-center py-8 gap-3">
                <Loader2
                  className="size-6 animate-spin"
                  style={{ color: "var(--lv-accent)" }}
                />
                <p className="text-sm" style={{ color: "var(--lv-text-2)" }}>
                  Elaborating design…
                </p>
                <div
                  className="w-48 h-1 rounded-full overflow-hidden"
                  style={{ background: "var(--bg-raised)" }}
                >
                  <div
                    className="h-full w-12 rounded-full progress-bar-indeterminate"
                    style={{ background: "var(--lv-accent)" }}
                  />
                </div>
              </div>
            )}
            {elaborateState === "accepted" && (
              <div className="flex flex-col items-center justify-center py-8 gap-2 animate-success">
                <CircleCheck
                  className="size-10"
                  style={{ color: "var(--lv-success)" }}
                />
                <p
                  className="text-lg font-semibold"
                  style={{ color: "var(--lv-success)" }}
                >
                  No Errors Found
                </p>
                <p className="text-xs" style={{ color: "var(--lv-text-3)" }}>
                  {elaborateOutput}
                </p>
              </div>
            )}
            {elaborateState === "warning" && (
              <div className="py-4">
                <div className="flex flex-col items-center justify-center gap-2 mb-3">
                  <AlertTriangle
                    className="size-10"
                    style={{ color: "#f59e0b" }}
                  />
                  <span
                    className="text-lg font-semibold"
                    style={{ color: "#f59e0b" }}
                  >
                    Warnings Found
                  </span>
                </div>
                <pre
                  className="rounded-lg p-3 text-xs font-mono leading-relaxed overflow-x-auto"
                  style={{
                    background: "var(--bg-editor)",
                    border: "1px solid #f59e0b33",
                    color: "#f59e0b",
                  }}
                >
                  {elaborateOutput}
                </pre>
              </div>
            )}
            {elaborateState === "error" && (
              <div className="py-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle
                    className="size-5"
                    style={{ color: "var(--lv-warn)" }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--lv-warn)" }}
                  >
                    Compile Error
                  </span>
                </div>
                <pre
                  className="rounded-lg p-3 text-xs font-mono leading-relaxed overflow-x-auto"
                  style={{
                    background: "var(--bg-editor)",
                    border: "1px solid var(--lv-border)",
                    color: "var(--lv-warn)",
                  }}
                >
                  {elaborateOutput}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* RESULT TAB */}
        {activeTab === "result" && (
          <div className="p-4">
            {submitState === "idle" && (
              <div className="flex flex-col items-center justify-center py-8 gap-2">
                <Send
                  className="size-8 mb-2"
                  style={{ color: "var(--lv-text-3)", opacity: 0.5 }}
                />
                <p className="text-sm" style={{ color: "var(--lv-text-3)" }}>
                  Press{" "}
                  <kbd className="code-chip" style={{ fontSize: 12 }}>
                    Submit
                  </kbd>{" "}
                  to test your code against all test cases.
                </p>
              </div>
            )}
            {submitState === "running" && (
              <div className="flex flex-col items-center justify-center py-8 gap-3">
                <Loader2
                  className="size-6 animate-spin"
                  style={{ color: "var(--lv-accent)" }}
                />
                <p className="text-sm" style={{ color: "var(--lv-text-2)" }}>
                  Running tests…
                </p>
                <div
                  className="w-48 h-1 rounded-full overflow-hidden"
                  style={{ background: "var(--bg-raised)" }}
                >
                  <div
                    className="h-full w-12 rounded-full progress-bar-indeterminate"
                    style={{ background: "var(--lv-accent)" }}
                  />
                </div>
              </div>
            )}
            {submitState === "accepted" && (
              <div className="flex flex-col p-4 gap-4 animate-success w-full max-w-3xl mx-auto">
                <div className="flex items-center justify-center gap-2">
                  <CircleCheck
                    className="size-6"
                    style={{ color: "var(--lv-success)" }}
                  />
                  <span
                    className="text-lg font-semibold"
                    style={{ color: "var(--lv-success)" }}
                  >
                    Accepted
                  </span>
                </div>
                
                {submitMetrics && (
                  <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { label: "Cells", value: submitMetrics.number_of_cells },
                        { label: "Wires", value: submitMetrics.number_of_wires },
                        { label: "Wire Bits", value: submitMetrics.number_of_wire_bits },
                        { label: "Pub Wires", value: submitMetrics.number_of_public_wires },
                        { label: "Pub Bits", value: submitMetrics.number_of_public_wire_bits },
                        { label: "Memories", value: submitMetrics.number_of_memories },
                        { label: "Mem Bits", value: submitMetrics.number_of_memory_bits },
                        { label: "Processes", value: submitMetrics.number_of_processes },
                      ].map((m, i) => (
                        <div key={i} className="flex flex-col items-center justify-center rounded-lg p-2 text-center transition-all hover:scale-105" style={{ background: "var(--bg-raised)", border: "1px solid var(--lv-border)" }}>
                          <span className="text-lg font-bold tabular-nums tracking-tight" style={{ color: "var(--lv-accent)" }}>{m.value ?? 0}</span>
                          <span className="text-[9px] font-bold uppercase tracking-wider mt-1 opacity-70 whitespace-nowrap" style={{ color: "var(--lv-text-3)" }}>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <pre
                  className="rounded-lg p-3 text-xs font-mono leading-relaxed overflow-x-auto w-full"
                  style={{
                    background: "var(--bg-editor)",
                    border: "1px solid var(--lv-border)",
                    color: "var(--lv-text-2)",
                  }}
                >
                  {submitOutput}
                </pre>
              </div>
            )}
            {submitState === "wrong" && (
              <div className="py-4">
                <div className="flex items-center gap-2 mb-4">
                  <CircleX
                    className="size-5"
                    style={{ color: "var(--lv-danger)" }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--lv-danger)" }}
                  >
                    Wrong Answer
                  </span>
                </div>
                <pre
                  className="rounded-lg p-3 text-xs font-mono leading-relaxed overflow-x-auto"
                  style={{
                    background: "var(--bg-editor)",
                    border: "1px solid var(--lv-border)",
                    color: "var(--lv-text-2)",
                  }}
                >
                  {submitOutput}
                </pre>
              </div>
            )}
            {submitState === "error" && (
              <div className="py-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle
                    className="size-5"
                    style={{ color: "var(--lv-warn)" }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--lv-warn)" }}
                  >
                    Compile Error
                  </span>
                </div>
                <pre
                  className="rounded-lg p-3 text-xs font-mono leading-relaxed overflow-x-auto"
                  style={{
                    background: "var(--bg-editor)",
                    border: "1px solid var(--lv-border)",
                    color: "var(--lv-warn)",
                  }}
                >
                  {submitOutput}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════ */
function HomeContent() {
  const searchParams = useSearchParams();
  const problemId = searchParams.get("id") || "1";

  const { theme } = useTheme();
  const [code, setCode] = useState<string | undefined>(DEFAULT_STARTER);
  const [starterCode, setStarterCode] = useState<string>(DEFAULT_STARTER);
  const [problem, setProblem] = useState<{ id: number; title: string; description: string; difficulty: string } | null>(null);
  const [elaborateOutput, setElaborateOutput] = useState<string>("");
  const [elaborateState, setElaborateState] = useState<ResultState>("idle");
  const [submitOutput, setSubmitOutput] = useState<string>("");
  const [submitState, setSubmitState] = useState<ResultState>("idle");
  const [submitMetrics, setSubmitMetrics] = useState<Record<string, number> | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Fetch problem data on mount
  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const res = await fetch(`${API_URL}/problem?id=${problemId}`);
        if (!res.ok) throw new Error("Failed to fetch problem");
        const data = await res.json();
        setProblem(data);
        if (data.starter_template) {
          setCode(data.starter_template);
          setStarterCode(data.starter_template);
        }
      } catch (err) {
        console.error("Failed to load problem:", err);
      }
    };
    fetchProblem();
  }, [problemId]);

  // Elaborate — POST /run (syntax check only)
  const handleRun = useCallback(async () => {
    setIsRunning(true);
    setElaborateState("running");
    try {
      const token = localStorage.getItem("leetvari_token") || "";
      const response = await fetch(`${API_URL}/run`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || `HTTP error ${response.status}`);
      }

      const data = await response.json();

      if (data.status === "OK") {
        setElaborateState("accepted");
        setElaborateOutput(data.output || "Design elaborated successfully.");
      } else if (data.status === "Warning") {
        setElaborateState("warning");
        setElaborateOutput(data.error || "Design elaborated with warnings.");
      } else if (data.status === "Compile Error") {
        setElaborateState("error");
        setElaborateOutput(data.error || "Compilation failed.");
      } else {
        setElaborateState("error");
        setElaborateOutput(data.error || data.output || JSON.stringify(data, null, 2));
      }
    } catch (err) {
      setElaborateState("error");
      setElaborateOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsRunning(false);
    }
  }, [code]);

  // Submit — POST /submit (full evaluation with testbench)
  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    setSubmitState("running");
    try {
      const token = localStorage.getItem("leetvari_token") || "";
      const response = await fetch(`${API_URL}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: problem?.id || 1, code }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || `HTTP error ${response.status}`);
      }

      const data = await response.json();
      const output = data.output || data.error || JSON.stringify(data, null, 2);
      setSubmitOutput(output);

      if (data.status === "Accepted") {
        setSubmitState("accepted");
        setSubmitMetrics(data.metrics || null);
      } else if (data.status === "Compile Error" || data.status === "INTERNAL_ERROR") {
        setSubmitState("error");
        setSubmitOutput(data.error || output);
      } else if (data.status === "WRONG_ANSWER") {
        setSubmitState("wrong");
      } else {
        setSubmitState("error");
        setSubmitOutput(data.error || output);
      }
    } catch (err) {
      setSubmitOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
      setSubmitState("error");
    } finally {
      setIsSubmitting(false);
    }
  }, [code, problem]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "'") {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleRun]);

  const handleReset = useCallback(() => {
    setCode(starterCode);
  }, [starterCode]);

  return (
    <div
      className="flex h-screen flex-col overflow-hidden"
      style={{ background: "var(--bg-app)" }}
    >
      <Navbar
        isSubmitting={isSubmitting}
        handleSubmit={handleSubmit}
        handleRun={handleRun}
        isRunning={isRunning}
      />

      {/* Main content area with gutter */}
      <div className="flex-1 overflow-hidden p-2" style={{ gap: 8 }}>
        <ResizablePanelGroup orientation="horizontal" className="h-full w-full">
          {/* Left Panel — Problem Description */}
          <ResizablePanel defaultSize={40} minSize={25}>
            <div
              className="h-full overflow-hidden"
              style={{
                background: "var(--bg-panel)",
                borderRadius: 12,
                border: "1px solid var(--lv-border)",
              }}
            >
              <ProblemPanel problem={problem} />
            </div>
          </ResizablePanel>

          {/* Resizable vertical handle */}
          <ResizableHandle
            className="mx-1 w-[3px] rounded-full transition-colors"
            style={{ background: "var(--lv-border)" }}
          />

          {/* Right Panel — Editor + Console */}
          <ResizablePanel defaultSize={60} minSize={30}>
            <ResizablePanelGroup
              orientation="vertical"
              className="h-full w-full"
            >
              {/* Code Editor */}
              <ResizablePanel defaultSize={65} minSize={30}>
                <div
                  className={
                    isFullscreen
                      ? "fixed inset-0 z-50 flex flex-col overflow-hidden"
                      : "flex h-full flex-col overflow-hidden"
                  }
                  style={
                    isFullscreen
                      ? { background: "var(--bg-panel)" }
                      : {
                          background: "var(--bg-panel)",
                          borderRadius: 12,
                          border: "1px solid var(--lv-border)",
                        }
                  }
                >
                  {/* Editor tab bar */}
                  <TabBar
                    tabs={[
                      {
                        key: "solution",
                        label: "solution.v",
                        icon: (
                          <Terminal
                            className="size-3.5"
                            style={{ color: "var(--lv-accent)" }}
                          />
                        ),
                      },
                    ]}
                    active="solution"
                    onTabChange={() => {}}
                    trailing={
                      <div className="flex items-center gap-2">
                        {/* Language chip */}
                        <span
                          className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium"
                          style={{
                            background: "var(--lv-accent-soft)",
                            color: "var(--lv-accent)",
                          }}
                        >
                          Verilog-2005
                        </span>
                        <EditorToolbar
                          fontSize={fontSize}
                          setFontSize={setFontSize}
                          onReset={handleReset}
                          isFullscreen={isFullscreen}
                          onToggleFullscreen={() =>
                            setIsFullscreen(!isFullscreen)
                          }
                        />
                      </div>
                    }
                  />
                  <div
                    className="flex-1 overflow-hidden"
                    style={{ background: "var(--bg-editor)" }}
                  >
                    <CodeEditor
                      value={code || ""}
                      onChange={setCode}
                      theme={theme}
                      fontSize={fontSize}
                    />
                  </div>
                </div>
              </ResizablePanel>

              {/* Resizable horizontal handle */}
              <ResizableHandle
                className="my-1 h-[3px] rounded-full transition-colors"
                style={{ background: "var(--lv-border)" }}
              />

              {/* Console / Results */}
              <ResizablePanel defaultSize={35} minSize={15}>
                <div
                  className="h-full overflow-hidden"
                  style={{
                    background: "var(--bg-panel)",
                    borderRadius: 12,
                    border: "1px solid var(--lv-border)",
                  }}
                >
                  <OutputPanel
                    elaborateOutput={elaborateOutput}
                    elaborateState={elaborateState}
                    submitOutput={submitOutput}
                    submitState={submitState}
                    submitMetrics={submitMetrics}
                  />
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="size-8 animate-spin text-gray-500" /></div>}>
      <HomeContent />
    </Suspense>
  );
}
