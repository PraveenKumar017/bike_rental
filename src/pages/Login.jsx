import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bike, LogIn, Zap, AlertCircle, CheckCircle2 } from "lucide-react";
import { useBooking, generateBookingReference } from "../context/BookingContext";
import { getBikeById } from "../utils/availability";
import { calculateRental } from "../utils/priceCalculator";
import users from "../data/users.json";
import { todayPlusDays } from "../utils/dateHelpers";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, setUser, setBooking, draft } = useBooking();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (user) navigate("/booking-confirmation", { replace: true });
  }, [user, navigate]);

  const completeLogin = (u) => {
    const bikeId = location.state?.vehicleId || draft?.vehicleId;
    const bike = getBikeById(bikeId);
    const pickupDate = draft?.pickupDate || todayPlusDays(1);
    const pickupTime = draft?.pickupTime || "10:00";
    const returnDate = draft?.returnDate || todayPlusDays(3);
    const returnTime = draft?.returnTime || "18:00";

    const rental = bike ? calculateRental(bike, pickupDate, pickupTime, returnDate, returnTime) : null;

    const newBooking = {
      reference: generateBookingReference(),
      vehicleId: bikeId,
      customer: { name: u.name, email: u.email, phone: u.phone },
      pickupLocation: draft?.pickupLocation || "Gandhipuram",
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
      durationHours: rental?.durationHours || 0,
      rentalCharge: rental?.rentalCharge || 0,
      securityDeposit: rental?.securityDeposit || 0,
      total: rental?.total || 0,
      status: "Booking Confirmed",
    };

    setBooking(newBooking);
    setUser({ id: u.id, name: u.name, email: u.email, phone: u.phone });
    navigate("/booking-confirmation");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = (users.users || []).find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      setError("Invalid demo credentials. Please use demo@example.com / demo123.");
      return;
    }
    setError("");
    completeLogin(found);
  };

  const handleDemoUser = () => {
    const demo = (users.users || [])[0];
    if (demo) completeLogin(demo);
  };

  const handleCreateAccount = () => {
    setNotice("Demo mode: account creation is disabled. Please use the demo login instead.");
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center px-4 py-16">
      <div className="w-full rounded-2xl bg-card p-8">
        <div className="flex items-center justify-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent">
            <Bike className="h-6 w-6 text-white" />
          </span>
          <span className="font-display text-xl font-bold">TWINS NANBAN</span>
        </div>

        <h1 className="mt-6 text-center font-display text-2xl font-bold">Demo Login</h1>
        <p className="mt-2 text-center text-sm text-muted">Demo only — no real authentication is used.</p>

        {error && (
          <p className="mt-4 flex items-center gap-2 rounded-lg bg-error/10 px-4 py-3 text-sm font-semibold text-error">
            <AlertCircle className="h-4 w-4" /> {error}
          </p>
        )}
        {notice && (
          <p className="mt-4 flex items-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm text-muted">
            <CheckCircle2 className="h-4 w-4 text-accent" /> {notice}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@example.com"
              className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
            />
          </div>
          <button type="submit" className="btn-primary w-full py-3">
            <LogIn className="h-4 w-4" /> Login
          </button>
        </form>

        <button onClick={handleDemoUser} className="btn-outline mt-4 w-full py-3">
          <Zap className="h-4 w-4 text-accent" /> Continue as Demo User
        </button>

        <div className="mt-6 text-center">
          <button onClick={handleCreateAccount} className="text-sm font-semibold text-accent hover:text-[#D94A36]">
            Create Account
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Demo credentials: demo@example.com / demo123
        </p>

        <p className="mt-4 text-center text-xs text-muted">
          <Link to="/" className="font-semibold text-accent hover:text-[#D94A36]">Back to home</Link>
        </p>
      </div>
    </div>
  );
}
