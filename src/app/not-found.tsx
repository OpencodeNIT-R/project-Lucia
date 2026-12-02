import Link from "next/link";

export default function NotFound() {
  return <div className="section">
    <h1>Page not found</h1>
    <p>The page you requested could not be found.</p>
    <Link href="/">Return to HackNITR 8.0</Link>
  </div>;
}
