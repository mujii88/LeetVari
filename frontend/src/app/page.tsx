"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import CodeEditor from "@/components/code-editor";
import { ChevronDown, Play, Terminal, Send, Loader2 } from "lucide-react";

/* ─── Top Navigation Bar ─── */
function Navbar({ isSubmitting, handleSubmit }: { isSubmitting: boolean, handleSubmit: () => void }) {
  return (
    <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-6">
      {/* Left — Logo & Problems */}
      <div className="flex flex-1 items-center gap-6">
        <span className="font-mono text-[15px] font-semibold tracking-tight text-foreground">
          LeetVari
        </span>
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full px-4 font-semibold transition-all duration-300 hover:scale-105 active:scale-95">
          Problems
          <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </div>

      {/* Center — Actions */}
      <div className="flex items-center gap-3 justify-center">
        <Button
          variant="secondary"
          className="gap-1.5 rounded-md px-4 py-1.5 font-medium text-sm transition-all border border-border bg-secondary hover:bg-secondary/80 text-secondary-foreground"
        >
          <Play className="size-3.5" />
          Run
        </Button>
        <Button
          variant="default"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="gap-1.5 rounded-md px-4 py-1.5 font-semibold text-sm transition-all bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 disabled:pointer-events-none"
        >
          {isSubmitting ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </div>

      <div className="flex flex-1 items-center justify-end pr-2">
        <div className="size-8 cursor-pointer rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center transition-colors hover:bg-primary/20">
          <span className="font-medium text-xs text-primary">M</span>
        </div>
      </div>
    </header>
  );
}

/* ─── Problem Description Panel ─── */
function ProblemPanel() {
  return (
    <div className="flex h-full flex-col overflow-y-auto p-8 text-foreground">
      {/* Title Row */}
      <div className="mb-6 flex items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          1. Half Adder
        </h1>
        <Badge
          variant="secondary"
          className="bg-primary/10 text-primary border border-primary/20 text-xs px-2 py-0.5 rounded-md font-medium"
        >
          Easy
        </Badge>
      </div>

      {/* Description — NO prose classes, pure sans-serif */}
      <div className="max-w-none space-y-1 text-sm leading-relaxed text-muted-foreground">
        <p>
          Design a combinational circuit that implements a{" "}
          <strong className="font-medium text-foreground">half adder</strong>.
          A half adder adds two single binary digits and produces a{" "}
          <code className="rounded-sm bg-white/[0.03] px-1.5 py-0.5 text-xs text-gray-200 border border-border">sum</code>{" "}
          and a{" "}
          <code className="rounded-sm bg-white/[0.03] px-1.5 py-0.5 text-xs text-gray-200 border border-border">carry</code>{" "}
          output.
        </p>

        {/* Section Header */}
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-8 mb-3">
          Interface
        </h3>
        <pre className="rounded-md bg-background border border-border p-4 font-mono text-xs leading-relaxed text-muted-foreground shadow-sm">
{`module half_adder (
  input  wire a,
  input  wire b,
  output wire sum,
  output wire carry
);`}
        </pre>

        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-8 mb-3">
          Truth Table
        </h3>
        <div className="overflow-x-auto max-w-sm">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="px-3 py-2 font-medium text-center">a</th>
                <th className="px-3 py-2 font-medium text-center">b</th>
                <th className="px-3 py-2 font-medium text-center">sum</th>
                <th className="px-3 py-2 font-medium text-center">carry</th>
              </tr>
            </thead>
            <tbody className="text-foreground">
              <tr className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="px-3 py-1.5 font-mono">0</td>
                <td className="px-3 py-1.5 font-mono">0</td>
                <td className="px-3 py-1.5 font-mono">0</td>
                <td className="px-3 py-1.5 font-mono">0</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="px-3 py-1.5 font-mono">0</td>
                <td className="px-3 py-1.5 font-mono">1</td>
                <td className="px-3 py-1.5 font-mono">1</td>
                <td className="px-3 py-1.5 font-mono">0</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="px-3 py-1.5 font-mono">1</td>
                <td className="px-3 py-1.5 font-mono">0</td>
                <td className="px-3 py-1.5 font-mono">1</td>
                <td className="px-3 py-1.5 font-mono">0</td>
              </tr>
              <tr className="hover:bg-muted/50 transition-colors">
                <td className="px-3 py-1.5 font-mono">1</td>
                <td className="px-3 py-1.5 font-mono">1</td>
                <td className="px-3 py-1.5 font-mono">0</td>
                <td className="px-3 py-1.5 font-mono">1</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-8 mb-3">
          Constraints
        </h3>
        <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-muted-foreground">
          <li>Use only combinational logic (no clocks or sequential elements).</li>
          <li>
            You may use continuous assignments (
            <code className="rounded bg-muted/50 px-1.5 py-0.5 text-foreground border border-border">assign</code>
            ) or gate-level primitives.
          </li>
          <li>Do not modify the module interface.</li>
        </ul>
      </div>
    </div>
  );
}

/* ─── Output / Elaborate Panel ─── */
function OutputPanel({ terminalOutput }: { terminalOutput: string }) {
  return (
    <div className="flex h-full flex-col bg-transparent">
      {/* Header */}
      <div className="flex h-10 shrink-0 items-center gap-0 border-b border-border bg-background px-3">
        <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wide text-foreground">
          <Terminal className="size-3.5 opacity-70" />
          Elaborate
        </div>
      </div>

      {/* Output Area */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-sm leading-relaxed">
        <div className="space-y-1">
          <pre className={`whitespace-pre-wrap font-mono text-sm ${terminalOutput.startsWith("Error:") ? "text-red-400" : "text-gray-300"}`}>
            {terminalOutput}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const [code, setCode] = useState<string | undefined>(`module half_adder (
  input  wire a,
  input  wire b,
  output wire sum,
  output wire carry
);

  assign sum   = a ^ b;
  assign carry = a & b;

endmodule
`);
  const [terminalOutput, setTerminalOutput] = useState<string>("Ready for submission...");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setTerminalOutput("Submitting...");
    try {
      const token = localStorage.getItem("leetvari_token") || "";
      const response = await fetch("http://localhost:8080/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ id: 1, code })
      });
      
      const data = await response.json();
      setTerminalOutput(data.logs || data.output || data.message || JSON.stringify(data, null, 2));
    } catch (err) {
      setTerminalOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-background relative overflow-hidden">
      <Navbar isSubmitting={isSubmitting} handleSubmit={handleSubmit} />

      <div className="flex-1 overflow-hidden p-4 relative z-10 flex flex-col">
        {/* Wrapping the entire panel group in a single solid border container */}
        <div className="flex-1 bg-card border border-border shadow-sm rounded-lg overflow-hidden">
          <ResizablePanelGroup orientation="horizontal" className="gap-0 h-full w-full">
            {/* Left Panel — Problem Description */}
            <ResizablePanel defaultSize={40} minSize={25}>
              <div className="h-full w-full bg-card overflow-hidden">
              <ProblemPanel />
            </div>
          </ResizablePanel>

            <ResizableHandle className="w-px bg-border hover:bg-primary transition-colors" />

            {/* Right Panel — Editor + Output */}
            <ResizablePanel defaultSize={60} minSize={30}>
              <ResizablePanelGroup orientation="vertical" className="gap-0 h-full w-full">
                {/* Code Editor */}
                <ResizablePanel defaultSize={70} minSize={30}>
                  <div className="h-full w-full bg-background overflow-hidden flex flex-col">
                  <div className="flex h-10 shrink-0 items-end border-b border-border bg-card px-2 pt-2">
                    <div className="flex items-center gap-2 border-b-2 border-primary bg-background px-4 py-2 text-xs font-medium text-foreground rounded-none">
                      <Terminal className="size-3.5 text-primary" />
                      solution.v
                    </div>
                  </div>
                  <div className="flex-1 bg-transparent">
                    <CodeEditor value={code || ""} onChange={setCode} />
                  </div>
                </div>
              </ResizablePanel>

                <ResizableHandle className="h-px bg-border hover:bg-primary transition-colors" />

                {/* Run / Elaborate Output */}
                <ResizablePanel defaultSize={30} minSize={15}>
                  <div className="h-full w-full bg-card overflow-hidden">
                  <OutputPanel terminalOutput={terminalOutput} />
                </div>
              </ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  );
}
