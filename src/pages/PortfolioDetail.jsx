import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { projects } from "../data/mock";

function Gallery({ images }) {
  const [i, setI] = useState(0);
  const prev = () => setI((i - 1 + images.length) % images.length);
  const next = () => setI((i + 1) % images.length);
  return (
    <div className="relative">
      <div className="bg-neutral-200 overflow-hidden">
        <img src={images[i]} alt="" className="w-full object-cover" />
      </div>
      <p className="mt-2 text-xs text-neutral-400">© IANB</p>
      {images.length > 1 && (
        <>
          <button onClick={next}
            className="absolute -right-14 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black transition-colors hidden md:block">
            <ChevronRight size={48} strokeWidth={1} />
          </button>
          <button onClick={prev}
            className="absolute -right-14 top-1/2 translate-y-8 text-neutral-400 hover:text-black transition-colors hidden md:block">
            <ChevronLeft size={48} strokeWidth={1} />
          </button>
          {/* Mobilné šípky */}
          <div className="flex gap-4 mt-3 md:hidden">
            <button onClick={prev} className="text-neutral-500 hover:text-black"><ChevronLeft size={32} strokeWidth={1} /></button>
            <button onClick={next} className="text-neutral-500 hover:text-black"><ChevronRight size={32} strokeWidth={1} /></button>
            <span className="ml-auto text-xs text-neutral-400 self-center">{i + 1} / {images.length}</span>
          </div>
        </>
      )}
    </div>
  );
}

export default function PortfolioDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  if (!project) return <div className="p-20">Projekt nenájdený. <Link to="/" className="underline">Domov</Link></div>;

  const others = projects.filter((p) => p.id !== id).slice(0, 4);
  const dateStr = new Date(project.date).toLocaleDateString("sk-SK", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <div className="bg-white">
      <Header />

      {/* Nadpis / dátum / share */}
      <div className="px-5 md:px-12 pt-24 md:pt-32 pb-6 md:pb-8 max-w-[1400px] mx-auto">
        <h1 className="font-serif text-3xl md:text-5xl leading-tight max-w-4xl">{project.title}</h1>
        <div className="mt-4 md:mt-5 flex flex-wrap items-center gap-4 md:gap-6 text-sm text-neutral-500">
          <span>{dateStr}</span>
          <div className="flex items-center gap-2">
            <span>Share</span>
            {["f", "in", "X"].map((s) => (
              <span key={s} className="w-6 h-6 rounded-full border border-neutral-300 flex items-center justify-center text-[10px] text-neutral-600">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero image */}
      <div className="w-full bg-neutral-200 mb-10 md:mb-16">
        <img src={project.hero} alt={project.title} className="w-full max-h-[70vh] object-cover" />
      </div>

      {/* Obsah + špecky pri boku */}
      <div className="px-5 md:px-12 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-16">
        <div className="max-w-3xl">
          <p className="text-[15px] leading-relaxed text-neutral-800 mb-10 md:mb-12">{project.textTop}</p>
          <Gallery images={project.gallery} />
          <p className="text-[15px] leading-relaxed text-neutral-800 mt-10 md:mt-12">{project.textBottom}</p>
        </div>

        {/* Špecky */}
        <aside className="lg:pt-1 pt-6 border-t lg:border-t-0 lg:border-l border-neutral-300 lg:pl-8 lg:self-stretch">
          <h4 className="text-sm font-semibold mb-3">špecifikácie</h4>
          <ul className="text-sm text-neutral-600 space-y-1">
            {project.specs.map((s, idx) => <li key={idx}>{s}</li>)}
          </ul>
        </aside>
      </div>

      {/* Zvyšné projekty */}
      <section className="bg-black text-white mt-16 md:mt-24 px-5 md:px-12 py-12 md:py-16">
        <h2 className="font-serif text-2xl md:text-3xl mb-8 md:mb-10">More</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {others.map((p) => (
            <Link key={p.id} to={`/portfolio/${p.id}`} className="group block">
              <div className="aspect-[4/3] overflow-hidden bg-neutral-800">
                <img src={p.hero} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="mt-3 text-sm">{p.title}</h3>
              <p className="text-xs text-neutral-500 mt-1">
                {new Date(p.date).toLocaleDateString("sk-SK", { day: "2-digit", month: "short", year: "numeric" })}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
