import { Routes, Route } from "react-router-dom";
import { BookingProvider } from "./context/BookingContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BikeListing from "./pages/BikeListing";
import BikeDetails from "./pages/BikeDetails";
import Login from "./pages/Login";
import BookingConfirmation from "./pages/BookingConfirmation";

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bikes" element={<BikeListing />} />
          <Route path="/bikes/:id" element={<BikeDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <Layout />
    </BookingProvider>
  );
}
