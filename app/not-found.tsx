import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found-root">
      <div className="not-found-content">
        <p className="not-found-code">404</p>
        <h1 className="not-found-heading">Page not found</h1>
        <p className="not-found-desc">
          This page may have moved or the address may be incorrect.
          Return to the portfolio to continue exploring.
        </p>
        <Link href="/" className="not-found-link">
          Back to Monograph &larr;
        </Link>
      </div>
    </div>
  );
}
