<div align="center">

# Anggie Irawan — Monograph

**Practical web products, built around real needs.**

Monograph is my personal portfolio, presented as an interactive digital book. It brings together selected projects, the problems they address, the decisions behind them, and the lessons learned during development.

**[Explore the portfolio](https://anggieirawan.my.id)**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=eiaiproject_Portofolio&metric=alert_status)](https://sonarcloud.io/dashboard?id=eiaiproject_Portofolio)

<img src="public/og-image.png" alt="Monograph portfolio cover" width="760" />

</div>

## About me

I'm Anggie Irawan, an AI-assisted product builder with a background outside the technology industry. Since March 2026, I have been learning software development through hands-on projects, focusing on practical websites, business tools, and applications that make everyday tasks easier.

I use AI to support exploration and implementation while taking responsibility for product decisions, testing, and the quality of the user experience.

## Selected projects

Each project addresses a different problem through a focused, working solution. Product status describes the current development stage, not a guarantee of maturity or availability.

### Expend

**A simpler way to track everyday expenses.**

Recording daily spending can feel like a chore when every purchase requires filling out a form.

Expend lets people record expenses with a short line of text or a bank transfer receipt. Users review the extracted details before saving. Records stay in the browser, without an account. Core features work offline after the first successful load.

- Quick text entry
- Transfer receipt scanning
- Spending summaries
- CSV backup and restore
- Offline access

**Design consideration:** Recording an expense should be quick, but accuracy matters. An editable review step gives users control over what is saved.

**Built with:** React, TypeScript, Vite, IndexedDB, Dexie, Tesseract.js, custom CSS.

**Status:** Early development

[Visit Expend](https://expend.pages.dev) · [Project repository](https://github.com/eiaiproject/Expend) · [Read the portfolio chapter](https://anggieirawan.my.id/#expend)

### Invois

**Create invoices and receipts with less effort.**

Freelancers and small businesses can spend unnecessary time preparing invoices, entering client details, and tracking payments.

Invois brings billing into one workspace. Users create invoices, reuse client and item details, record payments, and issue matching receipts. Documents can be downloaded as PDFs. The app works offline after its first successful load, without an account.

- Invoices and receipts
- PDF export
- Saved clients and items
- Payment status
- Offline access

**Design consideration:** A reliable billing tool needs more than a good-looking document. Invoices, payment status, and receipts must remain consistent throughout the process.

**Built with:** React, TypeScript, Vite, IndexedDB, jsPDF, JSZip.

**Status:** Stable release

[Visit Invois](https://invois.pages.dev) · [Project repository](https://github.com/eiaiproject/Invois) · [Read the portfolio chapter](https://anggieirawan.my.id/#invois)

### Ledjer

**Bookkeeping made clearer for small businesses.**

Small business owners need to understand their money, stock, and profits without maintaining complicated spreadsheets or entering accounting journals manually.

Ledjer helps Indonesian small businesses record transactions, track inventory, and review financial reports. It creates balanced accounting entries automatically. Quick entries can be queued offline and sent when the connection returns; reports require internet access.

- Quick transaction entry
- Inventory tracking
- Cash and bank accounts
- Financial reports
- Transaction history

**Design consideration:** Financial software needs clear workflows and reliable records. Accounting rules help keep transactions, stock, and reports consistent.

**Built with:** React, TypeScript, TanStack Query, Hono, Cloudflare Workers, D1, R2.

**Status:** In development

[Visit Ledjer](https://ledjer.id) · [Project repository](https://github.com/eiaiproject/Ledjer) · [Read the portfolio chapter](https://anggieirawan.my.id/#ledjer)

### Kodingu

**Learn web development through hands-on practice.**

Learning to code can feel overwhelming when beginners need to install tools, follow long tutorials, and figure out whether their code is correct.

Kodingu teaches HTML, CSS, and JavaScript through short explanations, quizzes, and practical exercises. Learners write, run, and check code directly in the browser. Progress and drafts are saved locally, without an account.

- 70 lessons
- 3 courses
- 6 practice challenges
- 4 guided projects
- Built-in code editor

**Design consideration:** Learning becomes more meaningful when people can apply an idea immediately. Each lesson connects explanation, practice, and feedback.

**Built with:** HTML, CSS, JavaScript, browser storage, Service Workers.

**Status:** Available

[Visit Kodingu](https://kodingu.pages.dev) · [Project repository](https://github.com/eiaiproject/Kodingu) · [Read the portfolio chapter](https://anggieirawan.my.id/#kodingu)

Product details and development status were checked against the linked project READMEs on 2 December 2026. See each repository for current capabilities, limitations, and licensing. The MIT license of this portfolio does not apply to every linked product.

## What I can build

### Websites & Prototypes

Responsive websites and working prototypes to introduce a business, present a product, or test an idea before investing in a larger solution.

For business owners, founders, and new product ideas.

### Business Tools & Dashboards

Custom web tools to organize information, manage records, monitor business activity, and reduce repetitive manual work.

For small businesses and operational teams.

### Offline-Capable Web Apps

Web applications designed to keep selected features and information available when internet connectivity is limited.

For mobile users and businesses with unreliable internet access.

## How we work together

1. **Understand:** We discuss your idea, intended users, and the problem you want to solve.
2. **Define:** Together, we agree on the essential features and a realistic scope.
3. **Build:** I develop a working website or application around the agreed requirements.
4. **Review:** You try the product, share feedback, and we refine the experience.
5. **Deliver:** I prepare the agreed version for launch and provide usage guidance.

## The portfolio experience

Monograph interprets a printed book as a digital reading experience. On larger screens, it pairs project visuals with written explanations in a two-page spread. On smaller screens, it adapts into a single-page reader.

- Use Previous and Next, the outer page edges, the arrow keys, or a horizontal swipe to navigate.
- Open Contents to jump directly to any chapter.
- Use Switch to reading mode for natural document scrolling without animated page turns.
- Reduced-motion preferences are respected.
- Individual project links open the live product in a new tab.

Direct chapter links: [About](https://anggieirawan.my.id/#about), [Projects](https://anggieirawan.my.id/#work), [Services](https://anggieirawan.my.id/#capabilities), [How we work](https://anggieirawan.my.id/#process), [Contact](https://anggieirawan.my.id/#contact).

## Technology

The portfolio is a static website with no backend or database.

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15, App Router and static export |
| User interface | React 19 and TypeScript 5.9 |
| Styling | Custom CSS and design tokens |
| Animation | CSS 3D transforms and Web Animations API |
| Typography | Playfair Display and Space Mono |
| Icons | reicon-react |
| Testing | Playwright |
| Hosting | Static deployment |

The page controller in `app/page.tsx` handles chapter navigation and the active animation transaction. `components/Book.tsx` renders the book and manages touch interactions. `lib/book-motion.ts` defines timing, and `lib/projects.ts` holds the editorial case studies and product details. Regular page turns use transforms; cover opening and closing also change the width of the book.

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Local development

```bash
git clone https://github.com/eiaiproject/Portofolio.git
cd Portofolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npx serve out
```

The build generates a static website in `out/`.

## Testing

The repository includes reader behavior, accessibility-related, and visual regression checks. These tests are not a formal accessibility certification.

```bash
npx playwright install chromium firefox webkit
npx playwright test -c playwright.reader.config.ts
npm run audit
```

After an intentional design or copy change, review the new layout before refreshing visual baselines:

```bash
npm run audit:update
```

GitHub Actions runs the build and reader regression workflows. SonarCloud checks code quality. See [Actions](https://github.com/eiaiproject/Portofolio/actions) for actual results.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/` | Application layout, page state, metadata, and styles |
| `components/` | Book renderer, navigation, and page components |
| `lib/` | Project information and animation timing |
| `public/` | Visual assets, branding, and static files |
| `tests/audit/` | Functional and visual regression tests |

Additional documentation: [DESIGN.md](DESIGN.md) describes the visual direction and interaction design; [PRODUCT.md](PRODUCT.md) describes the product purpose and editorial principles.

## Deployment

The portfolio can be deployed to a static hosting provider such as Cloudflare Pages.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `out` |
| Node.js version | 20 |

No environment variables are required.

## Contact

Have an idea or a practical problem you would like to explore?

[Start a conversation](https://anggieirawan.my.id/#contact).

## License

[MIT License](LICENSE). Copyright © 2026 Anggie Irawan.
