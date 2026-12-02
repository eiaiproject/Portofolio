/** The printed title page introduces the selected work without repeating the cover. */
export default function TitlePage() {
  return (
    <div className="title-page">
      <div className="title-page-body">
        <p className="title-page-est">SELECTED WORK · 2026</p>
        <h2 id="book-heading-title" className="title-page-name" tabIndex={-1}>
          <span>Built with</span>
          <span>purpose.</span>
        </h2>
        <p className="title-page-tagline">
          A collection of web products designed around real needs, practical
          solutions, and lessons learned along the way.
        </p>
        <p className="title-page-sub">
          Four products. Different challenges. One practical approach.
        </p>
      </div>
      <span className="title-page-rule" aria-hidden="true" />
      <p className="title-page-brand" aria-hidden="true">A Monograph</p>
    </div>
  );
}
