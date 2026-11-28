import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import ProductCatalogue from "@/components/ProductCatalogue";
import WhyChooseUs from "@/components/WhyChooseUs";
import GlobalPresence from "@/components/GlobalPresence";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F8F6]">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <ProductCatalogue />
        <WhyChooseUs />
        <GlobalPresence />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
