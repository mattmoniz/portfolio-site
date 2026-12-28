import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Projects,
} from "./components";

const Handyman = lazy(() => import("./pages/Handyman"));
const HandymanAdmin = lazy(() => import("./pages/HandymanAdmin"));

const PageLoader = () => (
  <div className="min-h-screen bg-primary text-white flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-[#915eff] border-t-transparent rounded-full animate-spin" />
      <p className="text-secondary text-sm">Loading...</p>
    </div>
  </div>
);

const DevPortfolio = () => {
  useEffect(() => {
    document.title = "Matt Moniz – Web Developer";
  }, []);

  return (
    <div className="relative z-0 bg-primary">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <Projects />
      <div className="relative z-0">
        <Contact />
      </div>
    </div>
  );
};

const NotFound = () => {
  useEffect(() => {
    document.title = "Page Not Found – Matt Moniz";
  }, []);

  return (
    <div className="min-h-screen bg-primary text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="text-[#915eff] text-sm font-semibold uppercase tracking-widest">404</p>
      <h1 className="text-3xl sm:text-5xl font-black mt-2">Page Not Found</h1>
      <p className="text-secondary text-sm sm:text-base mt-3 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="bg-[#915eff] hover:bg-[#7e47f2] text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
        >
          Developer Portfolio
        </Link>
        <Link
          to="/handyman"
          className="bg-[#151030] hover:bg-[#1c1642] text-white font-semibold px-6 py-3 rounded-xl border border-white/10 transition-colors text-sm"
        >
          Handyman Services
        </Link>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<DevPortfolio />} />
          <Route path="/handyman" element={<Handyman />} />
          <Route path="/handyman/admin" element={<HandymanAdmin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
