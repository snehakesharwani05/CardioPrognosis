import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.jpeg";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Predict", href: "/prediction" },
  { label: "Insights", href: "/dashboard" },
  { label: "History", href: "/dashboard" },
  { label: "About", href: "/#about" },
];

export default function Navbar({
  activeRoute = "Home",
  onNavigate,
  onDashboardClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e, label, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(label, href);
    }
    setMobileOpen(false);
  };

  return (
    <div className="sticky top-0 z-50 w-full pt-2.5 px-4">
      <header className="mx-auto w-full max-w-8xl rounded-2xl border border-slate-200/70 bg-gradient-to-r from-white via-white/90 to-white/65 shadow-xs backdrop-blur-md">
        <div className="flex h-14 w-full items-center justify-between px-3 sm:px-4">
          {/* Left: Logo + CardioPrognosis pushed closer to left edge */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "Home", "/")}
            className="flex shrink-0 items-center gap-1 focus:outline-none"
          >
            <img
              src={logo}
              alt="CardioPrognosis Logo"
              className="h-10 w-10 shrink-0 object-contain mix-blend-multiply"
            />
            <span className="text-xl font-bold tracking-tight whitespace-nowrap sm:text-2xl">
              <span className="text-[#0E3B32]">Cardio</span>
              <span className="font-semibold text-[#168A73]">Prognosis</span>
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.label, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-semibold text-[#168A73]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: View Dashboard pushed closer to right edge */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={onDashboardClick}
              className="hidden rounded-full bg-[#155245] px-5 py-2 font-sans text-sm font-semibold whitespace-nowrap text-white shadow-xs transition hover:bg-[#104237] focus:ring-2 focus:ring-[#168A73] focus:ring-offset-2 focus:outline-none md:inline-flex md:items-center md:justify-center"
            >
              View Dashboard
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-slate-200/70 bg-white/95 px-4 py-3 rounded-b-2xl backdrop-blur-md md:hidden">
            <nav className="flex flex-col space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.label;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.label, item.href)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-[#168A73]/10 text-[#168A73]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDashboardClick?.();
                }}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#155245] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#104237]"
              >
                View Dashboard
              </button>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}