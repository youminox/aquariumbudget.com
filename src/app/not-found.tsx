import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap py-20 text-center max-w-xl">
        <p className="text-5xl mb-4">🐠</p>
        <h1 className="text-3xl font-extrabold text-slate-900">Page Not Found</h1>
        <p className="mt-3 text-sm text-slate-600">
          The aquarium budget guide or equipment page you requested could not be found.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#0093dd] px-5 py-2.5 text-sm font-extrabold text-white"
          >
            Back to Home
          </Link>
          <Link
            href="/calculator"
            className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800"
          >
            Cost Calculator
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
