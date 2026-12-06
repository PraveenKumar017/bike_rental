import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bike, Menu, X, LogOut, LogIn, MapPin, UserRound } from "lucide-react";
import { useBooking } from "../context/BookingContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { user, clearUser } = useBooking();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setOpen(false);
    navigate("/");
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  const handleLogout = () => {
    clearUser();
    setOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-primary/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
              <Bike className="h-6 w-6 text-white" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold tracking-wide">TWINS NANBAN</span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-muted">Coimbatore</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-semibold text-muted transition-colors hover:text-accent">Home</Link>
            <Link to="/bikes" className="text-sm font-semibold text-muted transition-colors hover:text-accent">Bikes</Link>
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, "about")}
              className="text-sm font-semibold text-muted transition-colors hover:text-accent"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="text-sm font-semibold text-muted transition-colors hover:text-accent"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              Coimbatore, Tamil Nadu
            </span>

            {user ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-semibold">
                  <UserRound className="h-3.5 w-3.5 text-accent" />
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:text-error"
                  aria-label="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#D94A36]"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
            )}

            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-border bg-secondary px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              <Link to="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-card">Home</Link>
              <Link to="/bikes" className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-card">Bikes</Link>
              <a
                href="#about"
                onClick={(e) => scrollToSection(e, "about")}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-card"
              >
                About
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-card"
              >
                Contact
              </a>
              {!user && (
                <Link
                  to="/login"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white"
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
