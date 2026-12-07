import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VOICES_QUOTES } from "@/lib/gita";

export default function VoicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            COMMENTARY TRADITIONS · MULTIPLE LENSES
          </span>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            Voices across twenty-five centuries
          </h1>
          <p className="max-w-2xl text-sm text-[#5A2A18]">
            The Gītā has been read through Advaita, Viśiṣṭādvaita, Dvaita,
            karma-yoga, and integral practice. GitaDeep presents multiple
            perspectives side by side rather than elevating a single school.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          {VOICES_QUOTES.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between rounded-[22px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 shadow-xs"
            >
              <div>
                <span className="rounded-full bg-[#F5E6CC] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A2A18]">
                  {item.tradition}
                </span>
                <blockquote className="mt-4 font-serif-editorial text-base leading-relaxed text-[#3A1A0F]">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-5 border-t border-[#E8D7BE] pt-3">
                <div className="font-serif-editorial text-sm font-bold text-[#3A1A0F]">
                  {item.name}
                </div>
                <div className="text-xs text-[#8A7566]">{item.role}</div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
