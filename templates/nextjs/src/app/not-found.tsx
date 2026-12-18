import Link from "next/link";

export default function NotFound() {
  return (
    <section className="content-wrapper flow py-16">
      <h1>404</h1>
      <p>That page doesn’t exist.</p>
      <Link href="/">Go home</Link>
    </section>
  );
}
