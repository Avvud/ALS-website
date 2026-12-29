import Link from "next/link";
export default function NotFound() {
  return (
    <section className="missing wrap">
      <h1>This page is not here</h1>
      <p>The address may have changed. Start from the home page, or contact us and we will help.</p>
      <Link className="btn btn-navy" href="/">Go to the home page</Link>
    </section>
  );
}
