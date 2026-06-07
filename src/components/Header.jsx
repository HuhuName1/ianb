import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Header({ dark = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const color = dark ? "text-white" : "text-neutral-900";

  const goPortfolio = (e) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" }), 100);
    } else {
      document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`absolute top-0 left-0 w-full z-50 px-5 md:px-12 py-5 md:py-7 flex items-center justify-between ${color}`}>
      <div className="flex items-center gap-5 md:gap-12">
        <Link to="/" className="font-serif text-xl md:text-2xl tracking-wide">IANB</Link>
        <nav>
          <a href="#portfolio" onClick={goPortfolio} className="text-sm hover:opacity-60 transition-opacity">Portfolio</a>
        </nav>
      </div>
      <div className="flex items-center gap-3 md:gap-5 text-sm">
        <button className="hover:opacity-60 transition-opacity">SK</button>
        <span className="opacity-40">|</span>
        <button className="hover:opacity-60 transition-opacity">EN</button>
        <Link to="/contact" className="ml-1 md:ml-3 hover:opacity-60 transition-opacity">Contact</Link>
      </div>
    </header>
  );
}
