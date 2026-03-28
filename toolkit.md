# Prompt-Powered Kickstart: Daily Motivation Toolkit
**Technology:** React + TailwindCSS + Vite

---

## 1. Title & Objective
* **Title:** Building a Responsive "Daily Motivation" UI with TailwindCSS.
* **Objective:** To learn utility-first styling and state management in React using GenAI to accelerate the setup and design process.

## 2. Quick Summary
TailwindCSS is a utility-first CSS framework that allows for rapid UI development by applying classes directly in JSX. It is used in production by companies like Netflix and GitHub to maintain design consistency.

## 3. System Requirements
* **OS:** Windows (WSL: Ubuntu-22.04)
* **Tools:** VS Code, Node.js, npm
* **Packages:** `vite`, `react`, `tailwindcss`

## 4. Installation & Setup
1. Create project: `npm create vite@latest my-motivation-app -- --template react`
2. Install Tailwind: `npm install -D tailwindcss postcss autoprefixer`
3. Initialize: `npx tailwindcss init -p`
4. Add paths to `tailwind.config.js`:
   `content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]`

## 5. AI Prompt Journal
* **Prompt:** "Give me a step-by-step guide to initialize TailwindCSS in a React app."
* **Reflection:** The AI provided the exact configuration for `tailwind.config.js`, which prevented CSS injection errors.
* **Prompt:** "How do I create a centered hero section with a purple button in Tailwind?"
* **Reflection:** This helped me style the "New Quote" button with `bg-purple-500` and `hover:bg-purple-600` quickly.

## 6. Common Issues & Fixes
* **Issue:** The `index.css` file was overriding Tailwind styles.
* **Fix:** I removed the default Vite CSS and added the `@tailwind` directives to the top of the file.

## 7. References
* [Official Tailwind Docs](https://tailwindcss.com/docs)
* [React Hooks Guide](https://react.dev/reference/react/useState)