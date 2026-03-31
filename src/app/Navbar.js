import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-500 p-4 text-white flex gap-4 justify-center">
      <Link href="/">Home</Link>
      <Link href="/counter">Counter</Link>
      <Link href="/form">Form</Link>
    </nav>
  );
}