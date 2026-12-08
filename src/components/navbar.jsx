
import React from "react";

const leftLinks = [
  { label: "About", href: "#about" },
  { label: "Our Story", href: "#why-churpi" },
  { label: "Our Products", href: "#product" },
];

const rightLinks = [
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const linkClass =
    "whitespace-nowrap font-['Roboto'] text-[10px] uppercase tracking-[0.12em] text-[#000000] sm:text-[12px] sm:tracking-[0.2em]";

  return (
    <header id="top" className="w-full">

      <nav className="relative flex h-[123px] w-full flex-col items-center gap-3 bg-[#fffff3] px-3 py-3 sm:h-[129px] sm:px-6 lg:h-[54px] lg:flex-row lg:justify-between lg:gap-0 lg:px-12 lg:py-0">
        {/* Left Links */}
        <ul className="flex flex-nowrap items-center justify-center gap-x-2 sm:gap-x-6 lg:gap-11">
          {leftLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Center Logo */}
        <a
          href="#top"
          className="relative whitespace-nowrap font-['Moglan'] text-[27px] uppercase leading-none tracking-wide text-[#f0782a] sm:text-[32.5px] lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
          style={{
            fontFamily: "'Cormorant Garamond', 'Times New Roman', serif",
          }}
        >
          Himalayan Paws
        </a>

        {/* Right Links */}
        <ul className="flex flex-nowrap items-center justify-center gap-x-2 sm:gap-x-6 lg:gap-11">
          {rightLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
