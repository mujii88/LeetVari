"use client";

import { useEffect, useState, useRef } from "react";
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

function CustomDropdown({ 
  value, 
  onChange, 
  options, 
  placeholder 
}: { 
  value: string; 
  onChange: (v: string) => void; 
  options: { label: string; value: string }[]; 
  placeholder: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find(o => o.value === value)?.label || placeholder;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full outline-none rounded-lg text-sm px-3 py-1.5 transition-colors gap-3 focus-ring"
        style={{
          background: "var(--bg-editor)",
          border: "1px solid var(--lv-border)",
          color: "var(--lv-text)",
          minWidth: "150px"
        }}
      >
        <span>{selectedLabel}</span>
        <ChevronDown 
          className="size-4 transition-transform duration-200" 
          style={{ 
            opacity: isOpen ? 0.8 : 0.5,
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" 
          }} 
        />
      </button>

      <div 
        className="absolute z-50 w-full mt-2 rounded-lg overflow-hidden transition-all duration-200 shadow-xl"
        style={{
          background: "var(--bg-panel)",
          border: "1px solid var(--lv-border-strong)",
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? "translateY(0) scale(1)" : "translateY(-5px) scale(0.95)",
          transformOrigin: "top",
          pointerEvents: isOpen ? "auto" : "none",
          visibility: isOpen ? "visible" : "hidden"
        }}
      >
        <div className="py-1 max-h-64 overflow-y-auto">
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className="px-3 py-2 text-sm cursor-pointer transition-colors"
              style={{
                color: value === opt.value ? "var(--lv-accent)" : "var(--lv-text-2)",
                background: value === opt.value ? "var(--lv-accent-soft)" : "transparent",
                borderLeft: value === opt.value ? "2px solid var(--lv-accent)" : "2px solid transparent",
                paddingLeft: value === opt.value ? "10px" : "12px",
              }}
              onMouseEnter={(e) => {
                if (value !== opt.value) e.currentTarget.style.background = "var(--bg-editor)";
                e.currentTarget.style.color = "var(--lv-text)";
              }}
              onMouseLeave={(e) => {
                if (value !== opt.value) e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = value === opt.value ? "var(--lv-accent)" : "var(--lv-text-2)";
              }}
            >
              {opt.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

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
                  <CustomDropdown
                    value={statusFilter}
                    onChange={setStatusFilter}
                    placeholder="Status"
                    options={[
                      { label: "All Statuses", value: "All" },
                      { label: "Todo", value: "Todo" },
                      { label: "Solved", value: "Solved" }
                    ]}
                  />

                  {/* Module Filter */}
                  <CustomDropdown
                    value={moduleFilter}
                    onChange={setModuleFilter}
                    placeholder="Module"
                    options={[
                      { label: "All Modules", value: "All" },
                      ...Array.from(new Set(problems.map(p => p.module || "Combinational Circuit"))).map(mod => ({
                        label: mod, value: mod
                      }))
                    ]}
                  />

                  {/* Difficulty Filter */}
                  <CustomDropdown
                    value={difficultyFilter}
                    onChange={setDifficultyFilter}
                    placeholder="Difficulty"
                    options={[
                      { label: "All Difficulties", value: "All" },
                      ...Array.from(new Set(["Easy", "Medium", "Hard", ...problems.map(p => p.difficulty)])).map(diff => ({
                        label: diff, value: diff
                      }))
                    ]}
                  />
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
                              <Link href={`/?id=${prob.id}&index=${problems.findIndex(p => p.id === prob.id) + 1}`} className="hover:underline flex-1 block">
                                <span className="flex items-center gap-3">
                                  <span className="w-6 text-right opacity-60 font-normal">{problems.findIndex(p => p.id === prob.id) + 1}.</span>
                                  <span>{prob.title}</span>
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
