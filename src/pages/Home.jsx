import About from "../components/About";
import Services from "../components/Services";
import Calculator from "../components/Calculator";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />

        <Calculator />
        <Contact />
      </main>
    </>
  );
};

export default Home;
