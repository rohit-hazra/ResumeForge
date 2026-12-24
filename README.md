# ✨ ResumeForge

> Build a resume worth sending.

**ResumeForge** is a fast, polished, browser-based resume builder. Create your resume, choose a layout, see every change live, and download a professional PDF — all without creating an account. 🚀

🔗 **Live demo:** [See here](https://resume-forge-peach.vercel.app/)

> 💡 Before sharing this repository, replace the demo URL above with your Vercel, Netlify, or GitHub Pages deployment link.

## 🌟 Highlights

- 📝 **Live resume editing** — updates appear instantly in the preview.
- 🎨 **7 resume templates** — from ATS-friendly to modern editorial layouts.
- 📄 **PDF export** — download your finished resume directly from the browser.
- 🧩 **Flexible sections** — add, remove, reorder, and edit sections to fit your story.
- 🖼️ **Optional profile photo** — with image cropping and ATS-friendly guidance.
- ✒️ **Typography controls** — choose fonts, font sizes, spacing, margins, and heading colors.
- 📱 **Responsive builder** — a focused editing experience on desktop and mobile.
- 💾 **Auto-save** — resumes are stored locally in the browser, so you can pick up where you left off.
- ♿ **Comfortable motion** — interface animations respect reduced-motion preferences.

## 🛠️ Built with

| Technology | Purpose |
| --- | --- |
| ⚛️ React 19 | User interface |
| ⚡ Vite | Development and production builds |
| 🎨 Tailwind CSS | Utility-first styling |
| 🧭 Lucide React | Modern interface icons |
| 📄 jsPDF + html2canvas | Client-side PDF generation |
| 💾 Local Storage | Resume persistence |

## 🚀 Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/rohit-hazra/ResumeForge.git

# Move into the project
cd ResumeForge

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL shown in your terminal — usually `http://localhost:5173`.

## 📜 Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the codebase with ESLint |

## 🧭 How it works

1. Click **Create my resume**.
2. Add your personal details, experience, education, skills, and projects.
3. Pick a template and tune the typography or spacing.
4. Review the live A4 preview.
5. Click **Download PDF** when it is ready to send. 🎉

## 📁 Project structure

```text
src/
├── components/        # Builder, layout, resume, and shared UI components
├── context/           # Resume state and local persistence
├── data/              # Starter resume data, sections, and templates
├── hooks/             # Shared React hooks
├── pages/             # Home and builder pages
└── utils/             # Font and formatting helpers
```

## 🔒 Privacy

ResumeForge stores resume data in your browser's local storage. Your details are not sent to a server by this project.

## 🗺️ Ideas for the future

- Multiple saved resumes
- Import/export resume JSON
- Cover letter builder
- Cloud backup and account support
- AI writing assistance

## 👨‍💻 Developer

Built with care by **Rohit Hazra**.

- GitHub: [@rohit-hazra](https://github.com/rohit-hazra)
- LinkedIn: [Rohit Hazra](https://www.linkedin.com/in/rohit-hazra-3b9615317/)
- Email: [l.rohit.hazra@gmail.com](mailto:l.rohit.hazra@gmail.com)

---

If ResumeForge helps you make your next move, consider giving the repository a ⭐.
