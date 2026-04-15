import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CompanyLogo from "./components/CompanyLogo";
import FeaturuesSection from "./components/FeaturuesSection";
import DesignSection from "./components/DesignSection";
import CustomerSection from "./components/CustomerSection";
import About from "./components/About";
import TryNow from "./components/TryNow";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <CompanyLogo />
      <FeaturuesSection />
      <DesignSection />
      <CustomerSection />
      <About />
      <TryNow />
      <FooterSection />
    </div>
  );
}

export default App;
