# LeetVari Frontend ⚡

The web interface for **LeetVari**, an interactive online judge and learning platform for Hardware Description Languages (Verilog/SystemVerilog).

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

---

## 🎨 Features

- **Monaco Web IDE**: Synthesizable Verilog syntax highlighting, dynamic font resizing, code formatting, reset to boilerplate.
- **Adaptive SVG Circuit Schematics**: 100+ hardware schematics in `public/diagrams/` styled dynamically with CSS variables (`var(--lv-text)`, `var(--lv-text-2)`) supporting Midnight, Paper, and Ember themes.
- **Dual Evaluation Action**:
  - `Run`: Sub-second elaboration & syntax validation.
  - `Submit`: Full simulation against hidden testbenches + hardware synthesis metrics display.
- **Hardware Synthesis Metrics Panel**: Displays real cell counts, wire bits, public ports, memory arrays, and synthesized processes.
- **Filterable Problem Catalog**: Filter across 10 modules, 3 difficulty tiers (Easy, Medium, Hard), and completion status (Todo, Solved).
- **Google OAuth 2.0**: Seamless authentication with JWT session caching.

---

## 🛠️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in this directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📁 Directory Structure

```
frontend/
├── public/
│   └── diagrams/          # 100 theme-adaptive SVG circuit schematics
├── src/
│   ├── app/
│   │   ├── globals.css    # Design tokens & color variables (Midnight, Paper, Ember)
│   │   ├── layout.tsx     # Root HTML layout & font definitions
│   │   ├── page.tsx       # Main IDE workspace (Editor, Markdown, Logs, Metrics)
│   │   └── problems/
│   │       └── page.tsx   # Filterable problem catalog
│   ├── components/
│   │   ├── auth-provider.tsx  # Google OAuth authentication state & JWT storage
│   │   ├── code-editor.tsx    # Monaco Editor with Verilog language setup
│   │   ├── profile-button.tsx # User profile badge & statistics modal
│   │   ├── theme-provider.tsx # Theme switcher (Midnight / Paper / Ember)
│   │   └── ui/                # UI primitives (resizable panels, dropdowns)
│   └── lib/
│       ├── config.ts          # Backend API URL resolution
│       └── utils.ts           # Classname utility helpers
├── package.json
└── tsconfig.json
```

---

## 🔗 Root Project Documentation
 
For full system architecture, backend Go worker pool setup, Docker sandboxing, and database setup, refer to the [Root README.md](../README.md).

---

## 📜 License

This project is licensed under the [MIT License](../LICENSE).
