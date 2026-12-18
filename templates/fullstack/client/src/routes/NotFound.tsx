import { Link } from "react-router";

export function NotFound() {
  return (
    <section className="content-wrapper flow py-16">
      <h1>404</h1>
      <p>That page doesn’t exist.</p>
      <Link to="/">Go home</Link>
    </section>
  );
}
