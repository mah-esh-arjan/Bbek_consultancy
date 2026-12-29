import Link from "next/link";

export default function NotFound() {
  return (
    <div data-section="Page not found" className="wrap section">
      <h1>Page not found</h1>
      <p className="mt-4"><Link className="link" href="/">Go to the home page</Link></p>
    </div>
  );
}
