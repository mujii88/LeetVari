"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import {
  ThemeProvider,
  useTheme,
  type Theme,
} from "@/components/theme-provider";
import CodeEditor from "@/components/code-editor";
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
} from "lucide-react";

/* ─── Starter code ─── */
const STARTER_CODE = `module half_adder (
  input  wire a,
  input  wire b,
  output wire sum,
  output wire carry
);

  assign sum   = a ^ b;
  assign carry = a & b;

endmodule
`;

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

  const themeIcon =
    theme === "paper" ? (
      <Sun className="size-4" />
    ) : theme === "ember" ? (
      <Flame className="size-4" />
    ) : (
      <Moon className="size-4" />
    );

  const themeLabel =
    theme === "paper" ? "Paper" : theme === "ember" ? "Ember" : "Midnight";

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

        {/* Problems dropdown */}
        <button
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
          <ChevronDown className="size-3 opacity-50" />
        </button>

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
          aria-label="Run code"
        >
          {isRunning ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Play className="size-3.5" />
          )}
          Run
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
        {/* Streak / progress ring placeholder */}
        <div
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tabular-nums"
          style={{
            background: "var(--lv-accent-soft)",
            color: "var(--lv-accent)",
          }}
        >
          <Zap className="size-3" />3 day streak
        </div>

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
        >
          {themeIcon}
        </button>

        {/* Avatar */}
        <div
          className="flex items-center justify-center rounded-full cursor-pointer overflow-hidden"
          style={{
            width: 32,
            height: 32,
            background: "var(--lv-accent-soft)",
            border: "1px solid var(--lv-border)",
          }}
        >
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--lv-accent)" }}
          >
            M
          </span>
        </div>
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
   INTERFACE CODE BLOCK (collapsible, syntax-highlighted)
   ═══════════════════════════════════════════════════════ */
function InterfaceBlock() {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const code = `module half_adder (
  input  wire a,
  input  wire b,
  output wire sum,
  output wire carry
);`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [code]);

  // Syntax highlight tokens
  const highlighted = code.split("\n").map((line, i) => {
    const parts: React.ReactNode[] = [];
    let remaining = line;
    let key = 0;

    const tokenize = (text: string): React.ReactNode[] => {
      const tokens: React.ReactNode[] = [];
      const regex =
        /\b(module|endmodule|assign|always|begin|end|if|else|case|endcase|for|while)\b|\b(input|output|wire|reg|integer|parameter|localparam|inout)\b|\b([a-zA-Z_]\w*)\b|(\(|\)|,|;)|(\s+)/g;
      let match;
      let lastIdx = 0;

      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIdx) {
          tokens.push(
            <span key={key++} style={{ color: "var(--lv-text)" }}>
              {text.slice(lastIdx, match.index)}
            </span>,
          );
        }
        if (match[1]) {
          // keyword
          tokens.push(
            <span
              key={key++}
              style={{ color: "var(--syn-keyword)", fontWeight: 600 }}
            >
              {match[0]}
            </span>,
          );
        } else if (match[2]) {
          // type / declaration
          tokens.push(
            <span key={key++} style={{ color: "var(--syn-type)" }}>
              {match[0]}
            </span>,
          );
        } else if (match[3]) {
          // identifier
          const isModuleName = i === 0 && match[3] === "half_adder";
          tokens.push(
            <span
              key={key++}
              style={{
                color: isModuleName ? "var(--syn-module)" : "var(--lv-text)",
              }}
            >
              {match[0]}
            </span>,
          );
        } else if (match[4]) {
          // punctuation
          tokens.push(
            <span key={key++} style={{ color: "var(--syn-operator)" }}>
              {match[0]}
            </span>,
          );
        } else {
          tokens.push(<span key={key++}>{match[0]}</span>);
        }
        lastIdx = regex.lastIndex;
      }
      if (lastIdx < text.length) {
        tokens.push(
          <span key={key++} style={{ color: "var(--lv-text)" }}>
            {text.slice(lastIdx)}
          </span>,
        );
      }
      return tokens;
    };

    return (
      <div key={i} style={{ minHeight: 22 }}>
        {tokenize(remaining)}
      </div>
    );
  });

  return (
    <div>
      <button
        className="collapsible-trigger"
        onClick={() => setOpen(!open)}
        data-open={open}
        aria-expanded={open}
      >
        <ChevronRightIcon className="size-3.5" />
        <span className="section-label" style={{ margin: 0 }}>
          Interface
        </span>
      </button>
      {open && (
        <div className="relative mt-1">
          <pre
            className="rounded-lg p-4 font-mono text-[13px] leading-relaxed overflow-x-auto"
            style={{
              background: "var(--bg-editor)",
              border: "1px solid var(--lv-border)",
            }}
          >
            {highlighted}
          </pre>
          <button
            onClick={handleCopy}
            className="btn-press absolute top-2 right-2 flex items-center justify-center rounded-md focus-ring"
            style={{
              width: 28,
              height: 28,
              background: "var(--bg-raised)",
              color: copied ? "var(--lv-success)" : "var(--lv-text-3)",
              border: "1px solid var(--lv-border)",
            }}
            aria-label="Copy interface code"
          >
            {copied ? (
              <Check className="size-3.5" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TRUTH TABLE
   ═══════════════════════════════════════════════════════ */
function TruthTable() {
  const inputs = ["a", "b"];
  const outputs = ["sum", "carry"];
  const rows = [
    [0, 0, 0, 0],
    [0, 1, 1, 0],
    [1, 0, 1, 0],
    [1, 1, 0, 1],
  ];

  return (
    <div className="overflow-x-auto">
      <table
        className="truth-table w-full text-sm"
        style={{ borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ borderBottom: "1px solid var(--lv-border-strong)" }}>
            {inputs.map((name) => (
              <th
                key={name}
                className="px-4 font-medium"
                style={{
                  height: 44,
                  color: "var(--lv-text-2)",
                  fontSize: 12,
                  letterSpacing: "0.04em",
                }}
              >
                {name}
              </th>
            ))}
            {/* Vertical divider via border */}
            {outputs.map((name, i) => (
              <th
                key={name}
                className="px-4 font-medium"
                style={{
                  height: 44,
                  color: "var(--lv-accent)",
                  fontSize: 12,
                  letterSpacing: "0.04em",
                  borderLeft:
                    i === 0 ? "1px solid var(--lv-border-strong)" : undefined,
                }}
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              style={{
                borderBottom:
                  ri < rows.length - 1
                    ? "1px solid var(--lv-border)"
                    : undefined,
              }}
            >
              {row.map((val, ci) => (
                <td
                  key={ci}
                  className={`px-4 ${val === 1 ? "truth-val-1" : "truth-val-0"}`}
                  style={{
                    height: 44,
                    fontSize: 14,
                    borderLeft:
                      ci === inputs.length
                        ? "1px solid var(--lv-border-strong)"
                        : undefined,
                  }}
                >
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CIRCUIT SCHEMATIC (collapsible SVG)
   ═══════════════════════════════════════════════════════ */
function CircuitSchematic() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        className="collapsible-trigger"
        onClick={() => setOpen(!open)}
        data-open={open}
        aria-expanded={open}
      >
        <ChevronRightIcon className="size-3.5" />
        <span className="section-label" style={{ margin: 0 }}>
          Circuit
        </span>
      </button>
      {open && (
        <div
          className="mt-1 rounded-lg p-6 flex justify-center"
          style={{
            background: "var(--bg-editor)",
            border: "1px solid var(--lv-border)",
          }}
        >
          <svg
            width="340"
            height="160"
            viewBox="0 0 340 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Input labels */}
            <text
              x="12"
              y="52"
              fontSize="13"
              fontFamily="'JetBrains Mono', monospace"
              fill="var(--lv-text-2)"
            >
              a
            </text>
            <text
              x="12"
              y="122"
              fontSize="13"
              fontFamily="'JetBrains Mono', monospace"
              fill="var(--lv-text-2)"
            >
              b
            </text>

            {/* Input wires */}
            <line
              x1="28"
              y1="48"
              x2="100"
              y2="48"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />
            <line
              x1="28"
              y1="118"
              x2="100"
              y2="118"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />

            {/* Wire split dots */}
            <circle cx="64" cy="48" r="3" fill="var(--lv-accent)" />
            <circle cx="64" cy="118" r="3" fill="var(--lv-accent)" />

            {/* Split wires to XOR and AND */}
            <line
              x1="64"
              y1="48"
              x2="64"
              y2="36"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />
            <line
              x1="64"
              y1="36"
              x2="100"
              y2="36"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />
            <line
              x1="64"
              y1="48"
              x2="100"
              y2="48"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />
            <line
              x1="64"
              y1="118"
              x2="64"
              y2="106"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />
            <line
              x1="64"
              y1="106"
              x2="100"
              y2="106"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />
            <line
              x1="64"
              y1="118"
              x2="100"
              y2="118"
              stroke="var(--lv-text-3)"
              strokeWidth="1.5"
            />

            {/* XOR gate body */}
            <rect
              x="100"
              y="24"
              width="80"
              height="40"
              rx="6"
              fill="var(--bg-raised)"
              stroke="var(--lv-accent)"
              strokeWidth="1.5"
            />
            <text
              x="126"
              y="50"
              fontSize="13"
              fontFamily="'JetBrains Mono', monospace"
              fill="var(--lv-accent)"
              fontWeight="600"
            >
              XOR
            </text>

            {/* AND gate body */}
            <rect
              x="100"
              y="94"
              width="80"
              height="40"
              rx="6"
              fill="var(--bg-raised)"
              stroke="var(--lv-success)"
              strokeWidth="1.5"
            />
            <text
              x="126"
              y="120"
              fontSize="13"
              fontFamily="'JetBrains Mono', monospace"
              fill="var(--lv-success)"
              fontWeight="600"
            >
              AND
            </text>

            {/* Output wires */}
            <line
              x1="180"
              y1="44"
              x2="270"
              y2="44"
              stroke="var(--lv-accent)"
              strokeWidth="1.5"
            />
            <line
              x1="180"
              y1="114"
              x2="270"
              y2="114"
              stroke="var(--lv-success)"
              strokeWidth="1.5"
            />

            {/* Output labels */}
            <text
              x="280"
              y="48"
              fontSize="13"
              fontFamily="'JetBrains Mono', monospace"
              fill="var(--lv-accent)"
            >
              sum
            </text>
            <text
              x="280"
              y="118"
              fontSize="13"
              fontFamily="'JetBrains Mono', monospace"
              fill="var(--lv-success)"
            >
              carry
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PROBLEM PANEL
   ═══════════════════════════════════════════════════════ */
function ProblemPanel() {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { key: "description", label: "Description" },
    { key: "solutions", label: "Solutions" },
    { key: "submissions", label: "Submissions" },
    { key: "discussion", label: "Discussion" },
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
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <h1
                className="text-xl font-bold tracking-tight"
                style={{ color: "var(--lv-text)", fontSize: 22 }}
              >
                1. Half Adder
              </h1>
              <span className="badge-easy inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold">
                Easy
              </span>
              {/* Topic tags */}
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium"
                style={{
                  background: "var(--bg-raised)",
                  color: "var(--lv-text-3)",
                  border: "1px solid var(--lv-border)",
                }}
              >
                Combinational
              </span>
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium"
                style={{
                  background: "var(--bg-raised)",
                  color: "var(--lv-text-3)",
                  border: "1px solid var(--lv-border)",
                }}
              >
                Gates
              </span>
            </div>

            {/* Acceptance rate */}
            <div
              className="mb-5 flex items-center gap-3 text-xs"
              style={{ color: "var(--lv-text-3)" }}
            >
              <span className="tabular-nums">Acceptance: 89.2%</span>
              <span>·</span>
              <span>342 submissions</span>
            </div>

            {/* Description */}
            <div
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--lv-text-2)",
              }}
            >
              <p>
                Design a combinational circuit that implements a{" "}
                <strong style={{ color: "var(--lv-text)", fontWeight: 500 }}>
                  half adder
                </strong>
                . A half adder adds two single binary digits and produces a{" "}
                <code className="code-chip">sum</code> and a{" "}
                <code className="code-chip">carry</code> output.
              </p>
            </div>

            {/* Interface */}
            <div className="mt-6">
              <InterfaceBlock />
            </div>

            {/* Truth Table */}
            <p className="section-label">Truth Table</p>
            <div
              className="rounded-lg overflow-hidden"
              style={{ border: "1px solid var(--lv-border)" }}
            >
              <TruthTable />
            </div>

            {/* Circuit */}
            <div className="mt-4">
              <CircuitSchematic />
            </div>

            {/* Constraints */}
            <p className="section-label">Constraints</p>
            <ul className="constraint-list">
              <li>
                Use only combinational logic (no clocks or sequential elements).
              </li>
              <li>
                You may use continuous assignments (
                <code className="code-chip">assign</code>) or gate-level
                primitives.
              </li>
              <li>Do not modify the module interface.</li>
            </ul>
          </>
        )}

        {activeTab === "solutions" && (
          <div
            className="flex h-40 items-center justify-center"
            style={{ color: "var(--lv-text-3)" }}
          >
            <p className="text-sm">
              Solutions will appear here after you solve the problem.
            </p>
          </div>
        )}

        {activeTab === "submissions" && (
          <div
            className="flex h-40 items-center justify-center"
            style={{ color: "var(--lv-text-3)" }}
          >
            <p className="text-sm">Your submission history will appear here.</p>
          </div>
        )}

        {activeTab === "discussion" && (
          <div
            className="flex h-40 items-center justify-center"
            style={{ color: "var(--lv-text-3)" }}
          >
            <p className="text-sm">Discussion threads will appear here.</p>
          </div>
        )}
      </div>
    </div>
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
type ResultState = "idle" | "running" | "accepted" | "wrong" | "error";

function OutputPanel({
  terminalOutput,
  resultState,
}: {
  terminalOutput: string;
  resultState: ResultState;
}) {
  const [activeTab, setActiveTab] = useState("testcases");

  const tabs = [
    { key: "testcases", label: "Testcases" },
    { key: "result", label: "Result" },
    { key: "log", label: "Log" },
  ];

  // Test vectors
  const testVectors = [
    { inputs: { a: 0, b: 0 }, expected: { sum: 0, carry: 0 } },
    { inputs: { a: 0, b: 1 }, expected: { sum: 1, carry: 0 } },
    { inputs: { a: 1, b: 0 }, expected: { sum: 1, carry: 0 } },
    { inputs: { a: 1, b: 1 }, expected: { sum: 0, carry: 1 } },
  ];

  return (
    <div className="flex h-full flex-col">
      <TabBar tabs={tabs} active={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 overflow-y-auto">
        {/* TESTCASES TAB */}
        {activeTab === "testcases" && (
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <span
                className="text-xs font-medium"
                style={{ color: "var(--lv-text-3)" }}
              >
                Test Vectors
              </span>
              <div className="flex items-center gap-1 ml-2">
                {testVectors.map((_, i) => (
                  <div
                    key={i}
                    className="rounded-full"
                    style={{
                      width: 8,
                      height: 8,
                      background:
                        resultState === "accepted"
                          ? "var(--lv-success)"
                          : resultState === "wrong"
                            ? i === 0
                              ? "var(--lv-danger)"
                              : "var(--lv-text-3)"
                            : "var(--lv-border-strong)",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table
                className="truth-table w-full text-xs"
                style={{ borderCollapse: "collapse" }}
              >
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--lv-border)" }}>
                    <th
                      className="px-3 font-medium"
                      style={{
                        height: 32,
                        color: "var(--lv-text-3)",
                        fontSize: 11,
                      }}
                    >
                      #
                    </th>
                    <th
                      className="px-3 font-medium"
                      style={{
                        height: 32,
                        color: "var(--lv-text-2)",
                        fontSize: 11,
                      }}
                    >
                      a
                    </th>
                    <th
                      className="px-3 font-medium"
                      style={{
                        height: 32,
                        color: "var(--lv-text-2)",
                        fontSize: 11,
                      }}
                    >
                      b
                    </th>
                    <th
                      className="px-3 font-medium"
                      style={{
                        height: 32,
                        color: "var(--lv-accent)",
                        fontSize: 11,
                        borderLeft: "1px solid var(--lv-border-strong)",
                      }}
                    >
                      sum
                    </th>
                    <th
                      className="px-3 font-medium"
                      style={{
                        height: 32,
                        color: "var(--lv-accent)",
                        fontSize: 11,
                      }}
                    >
                      carry
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {testVectors.map((vec, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom:
                          i < testVectors.length - 1
                            ? "1px solid var(--lv-border)"
                            : undefined,
                      }}
                    >
                      <td
                        className="px-3"
                        style={{
                          height: 36,
                          color: "var(--lv-text-3)",
                          fontSize: 11,
                        }}
                      >
                        {i + 1}
                      </td>
                      <td
                        className={`px-3 ${vec.inputs.a ? "truth-val-1" : "truth-val-0"}`}
                        style={{ height: 36, fontSize: 13 }}
                      >
                        {vec.inputs.a}
                      </td>
                      <td
                        className={`px-3 ${vec.inputs.b ? "truth-val-1" : "truth-val-0"}`}
                        style={{ height: 36, fontSize: 13 }}
                      >
                        {vec.inputs.b}
                      </td>
                      <td
                        className={`px-3 ${vec.expected.sum ? "truth-val-1" : "truth-val-0"}`}
                        style={{
                          height: 36,
                          fontSize: 13,
                          borderLeft: "1px solid var(--lv-border-strong)",
                        }}
                      >
                        {vec.expected.sum}
                      </td>
                      <td
                        className={`px-3 ${vec.expected.carry ? "truth-val-1" : "truth-val-0"}`}
                        style={{ height: 36, fontSize: 13 }}
                      >
                        {vec.expected.carry}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* RESULT TAB */}
        {activeTab === "result" && (
          <div className="p-4">
            {resultState === "idle" && (
              <div className="flex flex-col items-center justify-center py-8 gap-2">
                <Play
                  className="size-8 mb-2"
                  style={{ color: "var(--lv-text-3)", opacity: 0.5 }}
                />
                <p className="text-sm" style={{ color: "var(--lv-text-3)" }}>
                  Press{" "}
                  <kbd className="code-chip" style={{ fontSize: 12 }}>
                    Run
                  </kbd>{" "}
                  (Ctrl+&apos;) to simulate against sample vectors.
                </p>
              </div>
            )}
            {resultState === "running" && (
              <div className="flex flex-col items-center justify-center py-8 gap-3">
                <Loader2
                  className="size-6 animate-spin"
                  style={{ color: "var(--lv-accent)" }}
                />
                <p className="text-sm" style={{ color: "var(--lv-text-2)" }}>
                  Running simulation…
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
            {resultState === "accepted" && (
              <div className="flex flex-col items-center justify-center py-8 gap-2 animate-success">
                <CircleCheck
                  className="size-10"
                  style={{ color: "var(--lv-success)" }}
                />
                <p
                  className="text-lg font-semibold"
                  style={{ color: "var(--lv-success)" }}
                >
                  Accepted
                </p>
                <p
                  className="text-xs tabular-nums"
                  style={{ color: "var(--lv-text-3)" }}
                >
                  4/4 vectors passed · 12ms
                </p>
              </div>
            )}
            {resultState === "wrong" && (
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
                  <span
                    className="text-xs tabular-nums ml-auto"
                    style={{ color: "var(--lv-text-3)" }}
                  >
                    1/4 vectors failed · 8ms
                  </span>
                </div>
                <div
                  className="rounded-lg p-3 text-xs font-mono"
                  style={{
                    background: "var(--bg-editor)",
                    border: "1px solid var(--lv-border)",
                  }}
                >
                  <div className="mb-2" style={{ color: "var(--lv-text-3)" }}>
                    Vector #4: a=1, b=1
                  </div>
                  <div className="flex gap-6">
                    <div>
                      <span style={{ color: "var(--lv-text-3)" }}>
                        Expected:{" "}
                      </span>
                      <span style={{ color: "var(--lv-success)" }}>
                        sum=0 carry=1
                      </span>
                    </div>
                    <div>
                      <span style={{ color: "var(--lv-text-3)" }}>Got: </span>
                      <span style={{ color: "var(--lv-danger)" }}>
                        sum=<strong>1</strong> carry=<strong>0</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {resultState === "error" && (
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
                  {terminalOutput}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* LOG TAB */}
        {activeTab === "log" && (
          <div className="p-4">
            <pre
              className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed"
              style={{
                color: terminalOutput.startsWith("Error:")
                  ? "var(--lv-danger)"
                  : "var(--lv-text-2)",
              }}
            >
              {terminalOutput || "No logs yet."}
            </pre>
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
  const { theme } = useTheme();
  const [code, setCode] = useState<string | undefined>(STARTER_CODE);
  const [terminalOutput, setTerminalOutput] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState(false);
  const [resultState, setResultState] = useState<ResultState>("idle");
  const [fontSize, setFontSize] = useState(14);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleRun = useCallback(() => {
    setIsRunning(true);
    setResultState("running");
    // Simulate a run
    setTimeout(() => {
      setIsRunning(false);
      setResultState("accepted");
      setTerminalOutput("All 4 test vectors passed.");
    }, 1200);
  }, []);

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    setTerminalOutput("Submitting...");
    setResultState("running");
    try {
      const token = localStorage.getItem("leetvari_token") || "";
      const response = await fetch("http://localhost:8080/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: 1, code }),
      });

      const data = await response.json();
      const output =
        data.logs ||
        data.output ||
        data.message ||
        JSON.stringify(data, null, 2);
      setTerminalOutput(output);

      // Determine result state from response
      if (data.status === "accepted" || output.toLowerCase().includes("pass")) {
        setResultState("accepted");
      } else if (output.startsWith("Error:") || data.status === "error") {
        setResultState("error");
      } else {
        setResultState("wrong");
      }
    } catch (err) {
      setTerminalOutput(
        `Error: ${err instanceof Error ? err.message : String(err)}`,
      );
      setResultState("error");
    } finally {
      setIsSubmitting(false);
    }
  }, [code]);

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
    setCode(STARTER_CODE);
  }, []);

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
              <ProblemPanel />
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
                  className="flex h-full flex-col overflow-hidden"
                  style={{
                    background: "var(--bg-panel)",
                    borderRadius: 12,
                    border: "1px solid var(--lv-border)",
                  }}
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
                    terminalOutput={terminalOutput}
                    resultState={resultState}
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
    <ThemeProvider>
      <HomeContent />
    </ThemeProvider>
  );
}
