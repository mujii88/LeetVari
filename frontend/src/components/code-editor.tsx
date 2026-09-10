"use client";

import Editor, { type Monaco } from "@monaco-editor/react";

/**
 * Override vs-dark theme to use a pure OLED black background
 * instead of Monaco's default #1E1E1E warm grey.
 */
function handleBeforeMount(monaco: Monaco) {
  monaco.editor.defineTheme("obsidian", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "", foreground: "d4d4d8" },
      { token: "comment", foreground: "71717a", fontStyle: "italic" },
      { token: "keyword", foreground: "c678dd", fontStyle: "bold" },
      { token: "type", foreground: "61afef" }, /* Blue for types like input, wire */
      { token: "identifier", foreground: "e5c07b" }, /* Gold for identifiers/variables */
      { token: "string", foreground: "98c379" },
      { token: "number", foreground: "d19a66" },
      { token: "operator", foreground: "56b6c2" },
    ],
    colors: {
      "editor.background": "#09090b",
      "editorGutter.background": "#09090b",
      "editor.lineHighlightBackground": "#18181b",
      "editorLineNumber.foreground": "#71717a", /* Fixed missing # */
      "editorLineNumber.activeForeground": "#c678dd",
      "editor.selectionBackground": "#6366f140",
      "editorCursor.foreground": "#6366f1",
      "editor.wordHighlightBackground": "#ffffff10",
      "editor.wordHighlightStrongBackground": "#ffffff15",
      "editor.selectionHighlightBackground": "#ffffff10",
    },
  });
}

interface CodeEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
}

export default function CodeEditor({ value, onChange }: CodeEditorProps) {
  return (
    <Editor
      height="100%"
      defaultLanguage="systemverilog"
      value={value}
      onChange={onChange}
      theme="obsidian"
      beforeMount={handleBeforeMount}
      options={{
        fontSize: 14,
        fontFamily: "var(--font-geist-mono), 'Fira Code', monospace",
        fontLigatures: true,
        minimap: { enabled: false },
        padding: { top: 16, bottom: 16 },
        scrollBeyondLastLine: false,
        renderLineHighlight: "all",
        lineNumbersMinChars: 3,
        glyphMargin: false,
        folding: true,
        bracketPairColorization: { enabled: true },
        overviewRulerLanes: 0,
        hideCursorInOverviewRuler: true,
        overviewRulerBorder: false,
        cursorBlinking: "smooth",
        cursorSmoothCaretAnimation: "on",
        smoothScrolling: true,
        formatOnPaste: true,
        formatOnType: true,
        autoClosingBrackets: "always",
        autoClosingQuotes: "always",
        tabSize: 2,
        insertSpaces: true,
        scrollbar: {
          vertical: "auto",
          horizontal: "auto",
          verticalScrollbarSize: 8,
          horizontalScrollbarSize: 8,
        },
        guides: { indentation: false },
        renderIndentGuides: false,
      }}
    />
  );
}
