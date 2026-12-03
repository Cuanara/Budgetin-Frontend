import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo-budgetin.png";

const navigationItems = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara kerja", href: "#cara-kerja" },
  { label: "FAQ", href: "#faq" },
];

const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
  const target = document.querySelector(href);
  if (!target) return;

  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", href);
};

const MOBILE_PILL =
  "inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d452f] focus-visible:ring-offset-2";

export const HeaderSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // tutup panel saat klik di luar header atau tekan Esc
  useEffect(() => {
    if (!menuOpen) return;

    const handlePointer = (e: globalThis.MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleMobileNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    handleNavClick(e, href);
    closeMenu();
  };

  const goToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", window.location.pathname);
    closeMenu();
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 flex h-21.25 w-full flex-col items-start border-b border-[#dce9e1] bg-white px-30 py-0 max-lg:px-6 max-md:px-4"
    >
      <div className="relative flex h-21 w-full max-w-300 items-center justify-between px-10 py-0 max-lg:px-0">
        <div className="flex items-center gap-2">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="grid size-10 cursor-pointer place-items-center rounded-full text-[#0d452f] transition-colors hover:bg-[#f5f9f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d452f] focus-visible:ring-offset-2 md:hidden"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>

          <Link
            className="inline-flex h-21 items-center"
            to="/"
            aria-label="Budgetin beranda"
          >
            <img src={logo} alt="Budgetin" className="h-11 w-auto max-md:h-9" />
          </Link>
        </div>

        <nav aria-label="Navigasi utama" className="max-md:hidden">
          <ul className="inline-flex items-start gap-1.5">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  className="inline-flex flex-col items-start px-4.5 py-3 [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] text-[15px] font-medium leading-[normal] tracking-[0] text-[#5b6e63] transition-colors hover:text-[#0d452f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d452f] focus-visible:ring-offset-2 max-lg:px-3"
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="inline-flex h-21 items-center gap-2 max-md:hidden">
          <Link
            className="inline-flex h-10 items-center justify-center rounded-[22px] border border-solid border-[#dce9e1] bg-white px-5 [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] text-sm font-bold leading-[normal] tracking-[0] text-[#0e1a14] transition-colors hover:bg-[#f5f9f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d452f] focus-visible:ring-offset-2"
            to="/login"
          >
            Masuk
          </Link>
          <Link
            className="inline-flex h-10 items-center justify-center rounded-[22px] bg-[#0d452f] px-5 [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] text-sm font-bold leading-[normal] tracking-[0] text-white transition-colors hover:bg-[#0a3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d452f] focus-visible:ring-offset-2"
            to="/register"
          >
            Daftar
          </Link>
        </div>
      </div>

      {/* Panel menu di layar HP */}
      <nav
        id="menu-mobile"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        className={`absolute left-4 top-full mt-2 flex w-max flex-col items-start gap-3 rounded-3xl bg-[#d6efe2]/90 p-3 shadow-md backdrop-blur-sm transition-[opacity,transform,visibility] duration-150 md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <a
          href="#"
          onClick={goToTop}
          className={`${MOBILE_PILL} bg-white text-[#0e1a14] hover:bg-[#f5f9f6]`}
        >
          Beranda
        </a>

        {navigationItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleMobileNavClick(e, item.href)}
            className={`${MOBILE_PILL} bg-white text-[#0e1a14] hover:bg-[#f5f9f6]`}
          >
            {item.label}
          </a>
        ))}

        <div className="flex items-center gap-2">
          <Link
            to="/register"
            onClick={closeMenu}
            className={`${MOBILE_PILL} bg-[#0d452f] text-white hover:bg-[#0a3826]`}
          >
            Daftar
          </Link>
          <Link
            to="/login"
            onClick={closeMenu}
            className={`${MOBILE_PILL} bg-white text-[#0e1a14] hover:bg-[#f5f9f6]`}
          >
            Masuk
          </Link>
        </div>
      </nav>
    </header>
  );
};