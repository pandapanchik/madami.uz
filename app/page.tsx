import { prisma } from "@/lib/prisma";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import Services from "@/components/Services";
import Destinations from "@/components/Destinations";
import Stories from "@/components/Stories";
import Stats from "@/components/Stats";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

// Har doim yangi ma'lumot (hikoya/statistika bazadan) olinsin
export const dynamic = "force-dynamic";

async function getData() {
  try {
    const [stories, stats] = await Promise.all([
      prisma.story.findMany({ orderBy: { order: "asc" } }),
      prisma.stat.findMany({ orderBy: { order: "asc" } }),
    ]);
    return { stories, stats };
  } catch (e) {
    // Baza ulanmagan bo'lsa ham sahifa ochilaversin
    console.error("Ma'lumot olishda xato:", e);
    return { stories: [], stats: [] };
  }
}

export default async function Home() {
  const { stories, stats } = await getData();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Services />
        <Destinations />
        <Stories stories={stories} />
        <Stats stats={stats} />
        <Faq />

        {/* Konsultatsiya formasi bo'limi */}
        <section id="konsultatsiya" className="border-t border-line bg-white">
          <div className="mx-auto grid max-w-content items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">Bepul konsultatsiya</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Bir qadam qoldi
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted">
                Formani to&apos;ldiring — mutaxassisimiz siz bilan bog&apos;lanib, vaziyatingizni
                bepul baholaydi va keyingi qadamlarni tushuntiradi.
              </p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
