import Image from "next/image";
import FlipBook from "@/components/books/FlipBook";

export default function Home() {
  return (
    <>
      {/* Desktop */}
      <main className="hidden md:flex min-h-screen items-center justify-center p-10">
        <div
          className="absolute inset-0 -z-10 h-full w-full
          [background:radial-gradient(125%_125%_at_55%_35%,#ffffff_18%,#f1e7e1_50%,#d2bdb3_100%)]"
        />

        <FlipBook />
      </main>

      {/* Mobile / Tablet */}
      <section className="flex flex-col md:hidden min-h-screen items-center justify-center text-center p-6">
        <div
          className="absolute inset-0 -z-10 h-full w-full
          [background:radial-gradient(125%_125%_at_55%_35%,#ffffff_18%,#f1e7e1_50%,#d2bdb3_100%)]"
        />
        <img
          src="/gif/panda.gif"
          alt="Panda"
          className="w-44 select-none pointer-events-none"
        />

        <p className="mt-6 text-xl font-semibold text-[#6b4b44]">
          Una sola regla te di
        </p>
      </section>
    </>
  );
}
