import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import InterviewTypes from "../components/InterviewTypes";
import Footer from "../components/Footer";

import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <Hero
        onStart={() => {
          navigate("/interviews");
        }}
      />

      <Features />

      <InterviewTypes />

      <Footer />
    </div>
  );
}

export default HomePage;