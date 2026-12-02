/**
 * Visitor-facing case studies. Product capabilities and status were checked
 * against the four project repositories on 2 December 2026.
 * Keep the problem, solution, design consideration, and technical details
 * separate so readers do not need a technical background.
 * The Invois asset filename intentionally preserves the existing public URL.
 */

export interface Project {
  slug: string;
  name: string;
  status: "Early development" | "Stable release" | "In development" | "Available";
  subtitle: string;
  problem: string;
  description: string;
  highlights: string[];
  lesson: string;
  tools: string;
  link: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  category: "FinanceApplication" | "BusinessApplication" | "EducationalApplication";
}

export const PROJECTS: Project[] = [
  {
    slug: "expend",
    name: "Expend",
    status: "Early development",
    subtitle: "A simpler way to track everyday expenses.",
    problem: "Recording daily spending can feel like a chore when every purchase requires filling out a form.",
    description: "Expend lets people record expenses with a short line of text or a bank transfer receipt. Users review the extracted details before saving. Records stay in the browser, without an account. Core features work offline after the first successful load.",
    highlights: [
      "Quick text entry",
      "Transfer receipt scanning",
      "Spending summaries",
      "CSV backup and restore",
      "Offline access"
    ],
    lesson: "Recording an expense should be quick, but accuracy matters. An editable review step gives users control over what is saved.",
    tools: "React, TypeScript, Vite, IndexedDB, Dexie, Tesseract.js, custom CSS",
    link: "https://expend.pages.dev",
    linkLabel: "Explore Expend",
    image: "/expend-plate.png",
    imageAlt: "Expend brand card on a sage-green background",
    category: "FinanceApplication"
  },
  {
    slug: "invois",
    name: "Invois",
    status: "Stable release",
    subtitle: "Create invoices and receipts with less effort.",
    problem: "Freelancers and small businesses can spend unnecessary time preparing invoices, entering client details, and tracking payments.",
    description: "Invois brings billing into one workspace. Users create invoices, reuse client and item details, record payments, and issue matching receipts. Documents can be downloaded as PDFs. The app works offline after its first successful load, without an account.",
    highlights: [
      "Invoices and receipts",
      "PDF export",
      "Saved clients and items",
      "Payment status",
      "Offline access"
    ],
    lesson: "A reliable billing tool needs more than a good-looking document. Invoices, payment status, and receipts must remain consistent throughout the process.",
    tools: "React, TypeScript, Vite, IndexedDB, jsPDF, JSZip",
    link: "https://invois.pages.dev",
    linkLabel: "Explore Invois",
    image: "/invoiz-plate.png",
    imageAlt: "Invois brand card on a cream background with olive accents",
    category: "BusinessApplication"
  },
  {
    slug: "ledjer",
    name: "Ledjer",
    status: "In development",
    subtitle: "Bookkeeping made clearer for small businesses.",
    problem: "Small business owners need to understand their money, stock, and profits without maintaining complicated spreadsheets or entering accounting journals manually.",
    description: "Ledjer helps Indonesian small businesses record transactions, track inventory, and review financial reports. It creates balanced accounting entries automatically. Quick entries can be queued offline and sent when the connection returns; reports require internet access.",
    highlights: [
      "Quick transaction entry",
      "Inventory tracking",
      "Cash and bank accounts",
      "Financial reports",
      "Transaction history"
    ],
    lesson: "Financial software needs clear workflows and reliable records. Accounting rules help keep transactions, stock, and reports consistent.",
    tools: "React, TypeScript, TanStack Query, Hono, Cloudflare Workers, D1, R2",
    link: "https://ledjer.id",
    linkLabel: "Explore the current build",
    image: "/ledjer-plate.png",
    imageAlt: "Ledjer brand card on a warm cream background with brown accents",
    category: "FinanceApplication"
  },
  {
    slug: "kodingu",
    name: "Kodingu",
    status: "Available",
    subtitle: "Learn web development through hands-on practice.",
    problem: "Learning to code can feel overwhelming when beginners need to install tools, follow long tutorials, and figure out whether their code is correct.",
    description: "Kodingu teaches HTML, CSS, and JavaScript through short explanations, quizzes, and practical exercises. Learners write, run, and check code directly in the browser. Progress and drafts are saved locally, without an account.",
    highlights: [
      "70 lessons",
      "3 courses",
      "6 practice challenges",
      "4 guided projects",
      "Built-in code editor"
    ],
    lesson: "Learning becomes more meaningful when people can apply an idea immediately. Each lesson connects explanation, practice, and feedback.",
    tools: "HTML, CSS, JavaScript, browser storage, Service Workers",
    link: "https://kodingu.pages.dev",
    linkLabel: "Start learning with Kodingu",
    image: "/kodingu-plate.png",
    imageAlt: "Kodingu brand card on a linen background with terracotta accents",
    category: "EducationalApplication"
  }
];
