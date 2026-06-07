import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import Header from "../components/Header";
import { siteData, projects } from "../data/mock";

function PortfolioCard({ p }) {
  return (
    <Link to={`/portfolio/${p.id}`} className="group block">
      <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
        <img src={p.hero} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <h3 className="mt-4 text-base leading-snug text-white">{p.title}</h3>
      <p className="mt-1 text-xs text-neutral-500">
        {new Date(p.date).toLocaleDateString("sk-SK", { day: "2-digit", month: "short", year: "numeric" })}
      </p>
    </Link>
  );
}

export default function Home() {
  const [playing, setPlaying] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const videoRef = useRef(null);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) { setPlaying(!playing); return; }
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };

  const visible = showAll ? projects : projects.slice(0, 4);
  const hasMore = projects.length > 4;

  return (
    <div className="bg-black min-h-screen">
      <Header dark />

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">
        {siteData.heroVideo ? (
          <video ref={videoRef} src={siteData.heroVideo} autoPlay muted loop playsInline
            className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="" className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

        {/* Fotka + meno vľavo */}
        <div className="absolute left-5 md:left-12 top-1/2 -translate-y-1/2 w-[220px] sm:w-[280px] md:w-[320px] max-w-[60vw]">
          <div className="aspect-square bg-white overflow-hidden">
            <img src={siteData.heroPhoto} alt={siteData.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="mt-4 md:mt-5 font-serif text-2xl sm:text-3xl md:text-4xl leading-tight text-white">{siteData.name}</h1>
        </div>

        {/* Pause button */}
        <button onClick={toggle}
          className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/70 text-white flex items-center justify-center hover:bg-white/10 transition-colors">
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="px-5 md:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {visible.map((p) => <PortfolioCard key={p.id} p={p} />)}
        </div>

        {/* Riadok: show more/less + citát */}
        <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-center gap-5 md:gap-6 border-t border-neutral-800 pt-8">
          {hasMore && (
            <button onClick={() => setShowAll(!showAll)}
              className="text-sm font-medium text-white shrink-0 hover:opacity-60 transition-opacity">
              {showAll ? "Show less" : "Show more"}
            </button>
          )}
          <p className="font-serif text-xl md:text-3xl text-white leading-snug md:ml-auto md:max-w-3xl md:text-right">
            {siteData.quote}
          </p>
        </div>
      </section>
    </div>
  );
}
