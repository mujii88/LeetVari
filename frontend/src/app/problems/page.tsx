"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/config";
import { useTheme } from "@/components/theme-provider";
import { ProfileButton } from "@/components/profile-button";
import { useAuth } from "@/components/auth-provider";
import { Sun, Moon, Flame, Loader2, ChevronLeft, CircleCheck, Filter, ChevronDown, Hash } from "lucide-react";

type Problem = {
  id: number;
  title: string;
  difficulty: string;
  module?: string;
  is_solved?: boolean;
};

export default function ProblemsPage() {
  return (
    <ProblemsContent />
  );
}

function ProblemsContent() {
  const { theme, cycleTheme } = useTheme();
  const { token } = useAuth();
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [moduleFilter, setModuleFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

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

  useEffect(() => {
    async function fetchProblems() {
      try {
        const headers: HeadersInit = {};
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }
        const response = await fetch(`${API_URL}/problems`, { 
          headers,
          cache: "no-store"
        });
        if (!response.ok) {
          throw new Error("Failed to fetch problems");
        }
        const data = await response.json();
        setProblems(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    }
    fetchProblems();
  }, [token]);

  return (
    <main className="flex h-screen flex-col overflow-hidden text-sm">
      <header
        className="flex shrink-0 items-center gap-4 px-4 py-3"
        style={{
          background: "var(--bg-panel)",
          borderBottom: "1px solid var(--lv-border)",
        }}
      >
        <Link
          href="/"
          className="btn-press flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors focus-ring"
          style={{
            color: "var(--lv-text-2)",
            background: "var(--bg-raised)",
            border: "1px solid var(--lv-border)",
          }}
        >
          <ChevronLeft className="size-4" />
          Back to Editor
        </Link>
        <div className="font-bold tracking-tight ml-2" style={{ color: "var(--lv-text)", fontSize: 16 }}>
          LeetVari Problems
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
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
          <ProfileButton />
        </div>
      </header>

      <div
        className="flex-1 overflow-y-auto p-8"
        style={{ background: "var(--bg-app)" }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8" style={{ color: "var(--lv-text)" }}>
            Problems list
          </h1>

          {loading && (
            <div className="flex items-center justify-center p-12">
              <Loader2 className="size-8 animate-spin" style={{ color: "var(--lv-accent)" }} />
            </div>
          )}

          {error && (
            <div className="p-4 rounded-lg text-center" style={{ background: "rgba(239, 68, 68, 0.1)", color: "#ef4444" }}>
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              {/* Stats and Filters Row */}
              <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center rounded-md p-1.5" style={{ background: "var(--lv-accent-soft)" }}>
                    <Hash className="size-4" style={{ color: "var(--lv-accent)" }} />
                  </div>
                  <span className="font-medium" style={{ color: "var(--lv-text-2)" }}>
                    <strong style={{ color: "var(--lv-text)" }}>{problems.length}</strong> total problems
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 mr-2" style={{ color: "var(--lv-text-3)" }}>
                    <Filter className="size-4" />
                    <span className="text-sm font-medium">Filter</span>
                  </div>

                  {/* Status Filter */}
                  <div className="relative">
                    <select
                      className="appearance-none outline-none rounded-lg text-sm px-3 py-1.5 pr-8 cursor-pointer transition-colors"
                      style={{
                        background: "var(--bg-editor)",
                        border: "1px solid var(--lv-border)",
                        color: "var(--lv-text)",
                      }}
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="All">Status</option>
                      <option value="Todo">Todo</option>
                      <option value="Solved">Solved</option>
                    </select>
                    <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 size-4 pointer-events-none opacity-50" />
                  </div>

                  {/* Module Filter */}
                  <div className="relative">
                    <select
                      className="appearance-none outline-none rounded-lg text-sm px-3 py-1.5 pr-8 cursor-pointer transition-colors"
                      style={{
                        background: "var(--bg-editor)",
                        border: "1px solid var(--lv-border)",
                        color: "var(--lv-text)",
                      }}
                      value={moduleFilter}
                      onChange={(e) => setModuleFilter(e.target.value)}
                    >
                      <option value="All">All Modules</option>
                      {Array.from(new Set(problems.map(p => p.module || "Combinational Circuit"))).map(mod => (
                        <option key={mod} value={mod}>{mod}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 size-4 pointer-events-none opacity-50" />
                  </div>

                  {/* Difficulty Filter */}
                  <div className="relative">
                    <select
                      className="appearance-none outline-none rounded-lg text-sm px-3 py-1.5 pr-8 cursor-pointer transition-colors"
                      style={{
                        background: "var(--bg-editor)",
                        border: "1px solid var(--lv-border)",
                        color: "var(--lv-text)",
                      }}
                      value={difficultyFilter}
                      onChange={(e) => setDifficultyFilter(e.target.value)}
                    >
                      <option value="All">All Difficulties</option>
                      {Array.from(new Set(problems.map(p => p.difficulty))).map(diff => (
                        <option key={diff} value={diff}>{diff}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 size-4 pointer-events-none opacity-50" />
                  </div>
                </div>
              </div>

              {(() => {
                const filteredProblems = problems.filter(p => {
                  const pModule = p.module || "Combinational Circuit";
                  if (moduleFilter !== "All" && pModule !== moduleFilter) return false;
                  if (difficultyFilter !== "All" && p.difficulty !== difficultyFilter) return false;
                  if (statusFilter === "Solved" && !p.is_solved) return false;
                  if (statusFilter === "Todo" && p.is_solved) return false;
                  return true;
                });

                if (filteredProblems.length === 0) {
                  return (
                    <div className="text-center p-12 rounded-xl" style={{ border: "1px dashed var(--lv-border)", color: "var(--lv-text-3)" }}>
                      No problems match your selected filters.
                    </div>
                  );
                }

                return (
                  <div
                    className="rounded-xl overflow-hidden"
                    style={{ border: "1px solid var(--lv-border)", background: "var(--bg-panel)" }}
                  >
                    <table className="w-full text-left" style={{ borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--lv-border-strong)" }}>
                          <th className="p-4 font-semibold" style={{ color: "var(--lv-text-2)" }}>Module</th>
                          <th className="p-4 font-semibold" style={{ color: "var(--lv-text-2)" }}>Title</th>
                          <th className="p-4 font-semibold" style={{ color: "var(--lv-text-2)" }}>Difficulty</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProblems.map((prob, index) => (
                          <tr
                            key={prob.id}
                            className="group cursor-pointer transition-colors"
                            style={{
                              borderBottom: index < filteredProblems.length - 1 ? "1px solid var(--lv-border)" : "none",
                            }}
                          >
                            <td className="p-4 align-middle" style={{ color: "var(--lv-text-2)" }}>
                              {prob.module || "Combinational Circuit"}
                            </td>
                            <td className="p-4 align-middle font-medium" style={{ color: "var(--lv-text)" }}>
                              <Link href={`/?id=${prob.id}`} className="hover:underline flex-1 block">
                                <span className="flex items-center gap-2">
                                  {prob.title}
                                  {prob.is_solved && (
                                    <div className="flex items-center justify-center rounded-full p-0.5" style={{ background: "rgba(61, 214, 140, 0.12)" }} title="Solved">
                                      <CircleCheck className="size-3.5" style={{ color: "var(--lv-success)" }} />
                                    </div>
                                  )}
                                </span>
                              </Link>
                            </td>
                            <td className="p-4 align-middle">
                              <span className={`badge-${prob.difficulty.toLowerCase()} inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold`}>
                                {prob.difficulty}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
