import { useEffect, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";

// Lazy-loaded page
const Calculators = lazy(() => import("./pages/Calculators"));

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });

    let frame;

    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />

      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#e6d2a8] border-t-[#a77932]" />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculators" element={<Calculators />} />
        </Routes>
      </Suspense>

      <Footer />
    </>
  );
}
