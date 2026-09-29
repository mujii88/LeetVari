"use client";

import { useState, useCallback } from "react";
import Editor, { type Monaco } from "@monaco-editor/react";
import type { editor } from "monaco-editor";

/* ─── Theme Definitions ─── */
const MIDNIGHT_THEME: editor.IStandaloneThemeData = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "", foreground: "E7E9F1" },
    { token: "comment", foreground: "5D6480", fontStyle: "italic" },
    { token: "keyword", foreground: "A99BFF", fontStyle: "bold" },
    { token: "keyword.control", foreground: "A99BFF", fontStyle: "bold" },
    { token: "keyword.other", foreground: "A99BFF" },
    { token: "type", foreground: "6CB6FF" },
    { token: "type.identifier", foreground: "6CB6FF" },
    { token: "storage", foreground: "6CB6FF" },
    { token: "storage.type", foreground: "6CB6FF" },
    { token: "variable", foreground: "E7E9F1" },
    { token: "variable.name", foreground: "E7E9F1" },
    { token: "identifier", foreground: "E7E9F1" },
    { token: "entity.name", foreground: "F2C879" },
    { token: "entity.name.function", foreground: "F2C879" },
    { token: "entity.name.type", foreground: "F2C879" },
    { token: "string", foreground: "8FD694" },
    { token: "string.quoted", foreground: "8FD694" },
    { token: "number", foreground: "F2A36B" },
    { token: "number.hex", foreground: "F2A36B" },
    { token: "constant", foreground: "F2A36B" },
    { token: "constant.numeric", foreground: "F2A36B" },
    { token: "operator", foreground: "8F96B2" },
    { token: "delimiter", foreground: "8F96B2" },
    { token: "delimiter.bracket", foreground: "8F96B2" },
    { token: "delimiter.parenthesis", foreground: "8F96B2" },
    { token: "tag", foreground: "5FD3C4" },
    { token: "metatag", foreground: "5FD3C4" },
    { token: "annotation", foreground: "5FD3C4" },
    { token: "attribute.name", foreground: "6CB6FF" },
    { token: "attribute.value", foreground: "8FD694" },
  ],
  colors: {
    "editor.background": "#0F1016",
    "editorGutter.background": "#0F1016",
    "editor.lineHighlightBackground": "#171923",
    "editor.lineHighlightBorder": "#00000000",
    "editorLineNumber.foreground": "#6C7188",
    "editorLineNumber.activeForeground": "#E7E9F1",
    "editor.selectionBackground": "#8B8EFF40",
    "editor.inactiveSelectionBackground": "#8B8EFF20",
    "editorCursor.foreground": "#8B8EFF",
    "editor.wordHighlightBackground": "#8B8EFF15",
    "editor.wordHighlightStrongBackground": "#8B8EFF20",
    "editor.selectionHighlightBackground": "#8B8EFF15",
    "editorBracketMatch.background": "#8B8EFF20",
    "editorBracketMatch.border": "#8B8EFF40",
    "editorIndentGuide.background": "#242634",
    "editorIndentGuide.activeBackground": "#33364A",
    "editorWhitespace.foreground": "#242634",
    "editorWidget.background": "#12131A",
    "editorWidget.border": "#242634",
    "editorSuggestWidget.background": "#12131A",
    "editorSuggestWidget.border": "#242634",
    "editorSuggestWidget.selectedBackground": "#1F212C",
    "editorHoverWidget.background": "#12131A",
    "editorHoverWidget.border": "#242634",
    "scrollbar.shadow": "#00000000",
    "scrollbarSlider.background": "#33364A60",
    "scrollbarSlider.hoverBackground": "#33364A90",
    "scrollbarSlider.activeBackground": "#33364AB0",
  },
};

const PAPER_THEME: editor.IStandaloneThemeData = {
  base: "vs",
  inherit: true,
  rules: [
    { token: "", foreground: "1A1C24" },
    { token: "comment", foreground: "8A8EA2", fontStyle: "italic" },
    { token: "keyword", foreground: "6B3FA0", fontStyle: "bold" },
    { token: "keyword.control", foreground: "6B3FA0", fontStyle: "bold" },
    { token: "type", foreground: "1A6BAA" },
    { token: "storage", foreground: "1A6BAA" },
    { token: "storage.type", foreground: "1A6BAA" },
    { token: "identifier", foreground: "1A1C24" },
    { token: "entity.name", foreground: "996800" },
    { token: "string", foreground: "1A7A4A" },
    { token: "number", foreground: "B85C00" },
    { token: "constant", foreground: "B85C00" },
    { token: "operator", foreground: "5A5E72" },
    { token: "delimiter", foreground: "5A5E72" },
    { token: "tag", foreground: "0D7377" },
    { token: "metatag", foreground: "0D7377" },
  ],
  colors: {
    "editor.background": "#FAFBFC",
    "editorGutter.background": "#FAFBFC",
    "editor.lineHighlightBackground": "#F0F1F4",
    "editor.lineHighlightBorder": "#00000000",
    "editorLineNumber.foreground": "#8A8EA2",
    "editorLineNumber.activeForeground": "#1A1C24",
    "editor.selectionBackground": "#5B5EF030",
    "editorCursor.foreground": "#5B5EF0",
    "editorBracketMatch.background": "#5B5EF020",
    "editorBracketMatch.border": "#5B5EF040",
    "editorIndentGuide.background": "#D8DAE0",
    "editorIndentGuide.activeBackground": "#BFC2CC",
    "editorWidget.background": "#FFFFFF",
    "editorWidget.border": "#D8DAE0",
    "scrollbar.shadow": "#00000000",
    "scrollbarSlider.background": "#BFC2CC60",
    "scrollbarSlider.hoverBackground": "#BFC2CC90",
  },
};

const EMBER_THEME: editor.IStandaloneThemeData = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "", foreground: "F0E8DA" },
    { token: "comment", foreground: "8A8170", fontStyle: "italic" },
    { token: "keyword", foreground: "E89B50", fontStyle: "bold" },
    { token: "keyword.control", foreground: "E89B50", fontStyle: "bold" },
    { token: "type", foreground: "6CB6FF" },
    { token: "storage", foreground: "6CB6FF" },
    { token: "storage.type", foreground: "6CB6FF" },
    { token: "identifier", foreground: "F0E8DA" },
    { token: "entity.name", foreground: "F2C879" },
    { token: "string", foreground: "8FD694" },
    { token: "number", foreground: "F2A36B" },
    { token: "constant", foreground: "F2A36B" },
    { token: "operator", foreground: "BDB4A0" },
    { token: "delimiter", foreground: "BDB4A0" },
    { token: "tag", foreground: "5FD3C4" },
    { token: "metatag", foreground: "5FD3C4" },
  ],
  colors: {
    "editor.background": "#14110C",
    "editorGutter.background": "#14110C",
    "editor.lineHighlightBackground": "#221D16",
    "editor.lineHighlightBorder": "#00000000",
    "editorLineNumber.foreground": "#8A8170",
    "editorLineNumber.activeForeground": "#F0E8DA",
    "editor.selectionBackground": "#E89B5040",
    "editorCursor.foreground": "#E89B50",
    "editorBracketMatch.background": "#E89B5020",
    "editorBracketMatch.border": "#E89B5040",
    "editorIndentGuide.background": "#322B1F",
    "editorIndentGuide.activeBackground": "#443A2A",
    "editorWidget.background": "#1A1610",
    "editorWidget.border": "#322B1F",
    "scrollbar.shadow": "#00000000",
    "scrollbarSlider.background": "#443A2A60",
    "scrollbarSlider.hoverBackground": "#443A2A90",
  },
};

/* ─── Map theme name to Monaco theme ─── */
const THEME_MAP: Record<
  string,
  { name: string; data: editor.IStandaloneThemeData }
> = {
  midnight: { name: "leetvari-midnight", data: MIDNIGHT_THEME },
  paper: { name: "leetvari-paper", data: PAPER_THEME },
  ember: { name: "leetvari-ember", data: EMBER_THEME },
};

function registerThemes(monaco: Monaco) {
  Object.values(THEME_MAP).forEach(({ name, data }) => {
    monaco.editor.defineTheme(name, data);
  });
}

/* ─── Component ─── */
interface CodeEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
  theme?: string;
  fontSize?: number;
}

export default function CodeEditor({
  value,
  onChange,
  theme = "midnight",
  fontSize = 14,
}: CodeEditorProps) {
  const monacoTheme = THEME_MAP[theme]?.name || THEME_MAP.midnight.name;

  const handleBeforeMount = useCallback((monaco: Monaco) => {
    registerThemes(monaco);
  }, []);

  return (
    <Editor
      height="100%"
      defaultLanguage="systemverilog"
      value={value}
      onChange={onChange}
      theme={monacoTheme}
      beforeMount={handleBeforeMount}
      options={{
        fontSize,
        fontFamily:
          "'JetBrains Mono', var(--font-geist-mono), 'Fira Code', monospace",
        fontLigatures: false /* CRITICAL: "<=" must NOT render as ≤ in Verilog */,
        lineHeight: 1.65,
        minimap: { enabled: false },
        padding: { top: 16, bottom: 16 },
        scrollBeyondLastLine: false,
        renderLineHighlight: "all",
        lineNumbersMinChars: 3,
        glyphMargin: false,
        folding: true,
        bracketPairColorization: {
          enabled: true,
          independentColorPoolPerBracketType: true,
        },
        guides: {
          indentation: true,
          highlightActiveIndentation: true,
          bracketPairs: true,
        },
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
          verticalScrollbarSize: 6,
          horizontalScrollbarSize: 6,
        },
      }}
    />
  );
}
