import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DualPurpose from "./components/DualPurpose";
import Benefits from "./components/Benefits";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <DualPurpose />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
