import { Bike, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-card bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Bike className="h-6 w-6 text-primary" />
              </span>
              <span className="font-display text-lg font-bold tracking-wide">THROTTLE</span>
            </div>
            <p className="mt-4 text-sm text-muted">
              Self-drive motorcycle rentals in the heart of Coimbatore, Tamil Nadu.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-lg border border-card bg-card p-2 text-muted transition-colors hover:text-accent" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-lg border border-card bg-card p-2 text-muted transition-colors hover:text-accent" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="rounded-lg border border-card bg-card p-2 text-muted transition-colors hover:text-accent" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="rounded-lg border border-card bg-card p-2 text-muted transition-colors hover:text-accent" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/" className="text-muted transition-colors hover:text-accent">Home</Link></li>
              <li><Link to="/bikes" className="text-muted transition-colors hover:text-accent">Available Bikes</Link></li>
              <li><Link to="/login" className="text-muted transition-colors hover:text-accent">Demo Login</Link></li>
              <li><Link to="/booking-confirmation" className="text-muted transition-colors hover:text-accent">Booking Confirmation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                <span>Gandhipuram, Coimbatore, Tamil Nadu 501001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <a href="tel:+919422567890" className="hover:text-accent">+91 9422 567 890</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <a href="mailto:hello@throttle.demo" className="hover:text-accent">hello@throttle.demo</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Demo Notice</h3>
            <p className="mt-4 text-sm text-muted">
              This website is a frontend demonstration. Pricing, availability and bookings are demo data and
              must not be used for real reservations.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-card pt-8 sm:flex-row">
          <p className="text-xs text-muted">© {year} Throttle Bike Rental. All rights reserved.</p>
          <p className="text-xs text-muted">Demo project — not a real booking service.</p>
        </div>
      </div>
    </footer>
  );
}
