import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface RouteShimmerProps {
  variant?: "home" | "verse" | "grid";
}

export function RouteShimmer({ variant = "home" }: RouteShimmerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]"
    >
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        {/* Header / Title Shimmer */}
        <section className="space-y-3">
          <div className="shimmer-block h-3 w-44 rounded-full" />
          <div className="shimmer-block h-11 w-full max-w-2xl rounded-2xl" />
          <div className="shimmer-block h-4 w-full max-w-xl rounded-xl" />
          {variant === "home" && (
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="shimmer-block h-11 w-44 rounded-full" />
              <div className="shimmer-block h-11 w-40 rounded-full" />
            </div>
          )}
        </section>

        {variant === "verse" ? (
          <section className="space-y-6">
            <div className="shimmer-dark h-80 w-full rounded-[24px] border border-[#2B120A]" />
            <div className="grid gap-6 md:grid-cols-2">
              <div className="shimmer-block h-36 rounded-[20px] border border-[#E2CEB0]" />
              <div className="shimmer-block h-36 rounded-[20px] border border-[#E2CEB0]" />
            </div>
          </section>
        ) : variant === "grid" ? (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="shimmer-block h-40 rounded-[20px] border border-[#E2CEB0]"
              />
            ))}
          </section>
        ) : (
          <section className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 shimmer-dark h-88 rounded-[24px] border border-[#2B120A]" />
            <div className="lg:col-span-5 space-y-4">
              <div className="shimmer-block h-44 rounded-[22px] border border-[#E2CEB0]" />
              <div className="shimmer-block h-40 rounded-[22px] border border-[#E2CEB0]" />
            </div>
          </section>
        )}

        <section className="shimmer-block h-32 w-full rounded-[22px] border border-[#E2CEB0]" />
      </main>

      <Footer />
    </div>
  );
}
