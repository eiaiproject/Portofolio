/** About page: the builder's background, approach, and responsibility. */
export default function FrontMatter({ folio }: Readonly<{ folio: string }>) {
  return (
    <div className="book-frontmatter">
      <div className="page-content">
        <p className="book-lede">The person behind the projects</p>
        <h2 id="book-heading-manifesto" className="book-page-title" tabIndex={-1}>
          About Me.
        </h2>
        <p className="manifesto-pull">Building with <em>purpose.</em></p>
        <div className="manifesto-body">
          <p>
            I build practical web products for small businesses, independent
            professionals, and people with ideas worth exploring.
          </p>
          <p>
            My background is outside the technology industry. Since March 2026,
            I have been learning software development by building, testing, and
            releasing real products.
          </p>
          <p>
            I start by understanding the problem, identifying what users need,
            and building a focused solution. AI helps me explore ideas and write
            code, while I remain responsible for product decisions, testing, and
            the quality of the user experience.
          </p>
          <p>
            My goal is to build useful products that are easy to understand,
            comfortable to use, and focused on solving the right problem.
          </p>
        </div>
      </div>
      <span className="folio" aria-hidden="true">{folio}</span>
    </div>
  );
}
