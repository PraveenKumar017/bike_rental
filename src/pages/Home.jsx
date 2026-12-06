import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  BadgeCheck,
  Zap,
  Star,
  Plus,
  Minus,
  KeyRound,
  CalendarClock,
  Search,
  Check,
  Bike,
} from "lucide-react";
import SearchWidget from "../components/SearchWidget";
import BikeCard from "../components/BikeCard";
import { bikes } from "../utils/availability";
import testimonialsData from "../data/testimonials.json";
import faqsData from "../data/faqs.json";

const popularBikes = [...bikes].sort((a, b) => b.popularity - a.popularity).slice(0, 3);
const electricBikes = bikes.filter((b) => b.fuelType === "Electric" && b.availability === "available");
const testimonials = testimonialsData.testimonials || [];
const faqs = faqsData.faqs || [];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(faqs[0]?.id);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                Coimbatore, Tamil Nadu
              </span>
              <h1 className="mt-6 font-display text-5xl font-extrabold leading-tight sm:text-6xl">
                Your Ride. <span className="text-accent">Your Freedom.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted">
                Self-drive motorcycles and electric bikes for city commutes and highway escapes. Pick a bike,
                choose your dates, and ride.
              </p>
              <div className="mt-8 max-w-xl">
                <SearchWidget />
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-card bg-secondary shadow-2xl">
                <img
                  src="/images/banners/hero.svg"
                  alt="Royal Enfield Hunter 350 demo rental in Coimbatore"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section id="popular" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Riders love</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Popular Bikes</h2>
            </div>
            <Link to="/bikes" className="hidden items-center gap-1 text-sm font-bold text-accent hover:text-amber-400 sm:flex">
              View all bikes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularBikes.map((b) => (
              <BikeCard key={b.id} bike={b} />
            ))}
          </div>
        </div>
      </section>

      {/* ELECTRIC */}
      <section id="electric" className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-accent">
                <Zap className="h-4 w-4" /> Zero emissions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Electric Vehicle Collection</h2>
              <p className="mt-3 max-w-2xl text-muted">
                Switch to electric with full-charge pickup, swappable batteries and quiet city performance.
              </p>
            </div>
            <Link to="/bikes" className="inline-flex items-center justify-center gap-2 rounded-lg border border-card bg-card px-6 py-3 text-sm font-bold hover:border-accent hover:text-accent">
              Explore electric bikes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {electricBikes.map((b) => (
              <BikeCard key={b.id} bike={b} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-accent">Simple process</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold sm:text-4xl">How It Works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { icon: Search, title: "1. Choose your bike", text: "Browse the fleet and pick from petrol, electric and premium motorcycles." },
              { icon: CalendarClock, title: "2. Pick dates & location", text: "Select pickup and return date/time from your preferred Coimbatore location." },
              { icon: KeyRound, title: "3. Ride & return", text: "Demo login, confirmation and you are on the road. Return at the agreed time." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-card p-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                  <Icon className="h-7 w-7 text-accent" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="about" className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-accent">Why riders choose us</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold sm:text-4xl">Why Choose Us</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Fully insured", text: "Third-party insurance included in every demo rental." },
              { icon: Clock, title: "Flexible hours", text: "Hourly, daily, weekly and monthly rental plans." },
              { icon: BadgeCheck, title: "Well maintained", text: "Demo fleet serviced and safety checked before every rental." },
              { icon: Zap, title: "Electric option", text: "Quiet, clean and economical electric rides available." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-card p-6">
                <Icon className="h-8 w-8 text-accent" />
                <h3 className="mt-4 font-display font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-accent">Rider stories</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold sm:text-4xl">Demo Testimonials</h2>
          <p className="mt-3 text-center text-sm text-muted">Clearly marked demo content — not real customer reviews.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.id} className="rounded-xl bg-card p-6">
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-foreground">“{t.text}”</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-bold">{t.name}</span>
                  <span className="text-xs text-muted">{t.bike}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-accent">Good to know</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold sm:text-4xl">FAQ</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <div key={f.id} className="overflow-hidden rounded-xl bg-card">
                <button
                  onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-semibold">{f.question}</span>
                  {openFaq === f.id ? <Minus className="h-5 w-5 text-accent" /> : <Plus className="h-5 w-5 text-accent" />}
                </button>
                {openFaq === f.id && (
                  <p className="border-t border-card px-5 py-4 text-sm text-muted">{f.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-accent p-10 text-center sm:p-14">
            <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">Ready to ride?</h2>
            <p className="mx-auto mt-4 max-w-xl text-primary/80">
              Your ride is waiting. Search available bikes in Coimbatore and book your freedom in minutes.
            </p>
            <Link
              to="/bikes"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 font-bold text-accent transition-transform hover:scale-105"
            >
              Find your bike <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
