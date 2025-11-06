import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Case Sesi 7",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-white dark:bg-zinc-800 shadow-md px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white-600">
            <Link href="/">Fake Store</Link>
          </h1>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-500 font-medium">
              Home
            </Link>
            <Link href="/contact" className="hover:text-blue-500 font-medium">
              Contact
            </Link>
          </div>
        </nav>
        <main className="container mx-auto min-h-screen p-6 bg-stone-100 dark:bg-black">{children}</main>
      </body>
    </html>
  );
}
