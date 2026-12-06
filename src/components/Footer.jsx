import { Bike, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-foreground text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Bike className="h-6 w-6 text-white" />
              </span>
              <span className="font-display text-lg font-bold tracking-wide text-white">TWINS NANBAN</span>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Self-drive motorcycle rentals in the heart of Coimbatore, Tamil Nadu.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 bg-white/10 p-2 text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-white" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 bg-white/10 p-2 text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-white" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 bg-white/10 p-2 text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-white" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 bg-white/10 p-2 text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-white" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/" className="text-white/70 transition-colors hover:text-white">Home</Link></li>
              <li><Link to="/bikes" className="text-white/70 transition-colors hover:text-white">Available Bikes</Link></li>
              <li><Link to="/login" className="text-white/70 transition-colors hover:text-white">Login</Link></li>
              <li><Link to="/booking-confirmation" className="text-white/70 transition-colors hover:text-white">Booking Confirmation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                <span>Gandhipuram, Coimbatore, Tamil Nadu 501001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <a href="tel:+919422567890" className="hover:text-white">+91 9422 567 890</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <a href="mailto:hello@twinsnanban.com" className="hover:text-white">hello@twinsnanban.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Please Note</h3>
            <p className="mt-4 text-sm text-white/70">
              Pricing, availability and bookings shown here are indicative. Contact us to confirm your reservation.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-8">
          <p className="text-center text-xs text-white/60">© {year} Twins Nanban Bike Rental. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
