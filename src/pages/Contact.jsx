import Header from "../components/Header";
import Footer from "../components/Footer";
import { interestOptions } from "../data/mock";

export default function Contact() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 px-5 md:px-12 pt-24 md:pt-32 pb-16 md:pb-20 max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl">Kontakt</h1>
            <p className="mt-6 text-sm text-neutral-500 max-w-xs lg:absolute lg:bottom-24">
              Chcete sa dozvedieť viac? Napíšte nám a ozveme sa.
            </p>
          </div>

          <div className="space-y-8">
            <input type="text" placeholder="Meno"
              className="w-full border-b border-neutral-300 pb-3 text-base outline-none focus:border-black transition-colors" />
            <input type="email" placeholder="Email"
              className="w-full border-b border-neutral-300 pb-3 text-base outline-none focus:border-black transition-colors" />

            <div className="relative">
              <select className="w-full border-b border-neutral-300 pb-3 text-base outline-none appearance-none bg-transparent text-neutral-500 focus:border-black transition-colors">
                <option value="">Krajina / Región</option>
                <option>Slovensko</option>
                <option>Česko</option>
                <option>Rakúsko</option>
                <option>Iné</option>
              </select>
            </div>

            <div className="relative">
              <select className="w-full border-b border-neutral-300 pb-3 text-base outline-none appearance-none bg-transparent text-neutral-500 focus:border-black transition-colors">
                <option value="">Zámer</option>
                {interestOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>

            <textarea placeholder="Správa" rows={6}
              className="w-full border border-neutral-300 p-4 text-base outline-none focus:border-black transition-colors resize-none mt-4" />

            <button className="bg-neutral-900 text-white px-7 py-3 text-sm hover:bg-neutral-700 transition-colors">
              Odoslať
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
