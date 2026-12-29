import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F8F1E7] text-[#171B16] paper-grain flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full text-center bg-[#FDF9F2] border border-[#E2DACB] rounded-[24px] p-9 sm:p-12 shadow-[0_18px_48px_-26px_rgba(12,45,32,0.28)]">
        <div className="font-serif text-[2rem] font-bold text-[#123C28] leading-none mb-6">
          RK<span className="text-[#5D8D42]">.</span>
        </div>

        <p className="text-[0.75rem] font-semibold tracking-[0.2em] uppercase text-[#62645B] mb-2">
          404 — Page Not Found
        </p>

        <h1 className="font-serif text-[2rem] sm:text-[2.4rem] font-bold text-[#171B16] leading-tight">
          This page doesn&apos;t exist.
        </h1>

        <p className="mt-3 text-[0.95rem] leading-relaxed text-[#4C4F46]">
          The link you followed may be outdated or moved. Return to the
          portfolio to explore Richa Kumari&apos;s work.
        </p>

        <Link
          href="/"
          className="group mt-7 inline-flex items-center gap-2 bg-[#123C28] hover:bg-[#0C2D20] text-[#FDF9F2] text-[0.92rem] font-medium px-6 py-3 rounded-full transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
