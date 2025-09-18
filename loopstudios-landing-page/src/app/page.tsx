import Creations from "@/components/Creations";
import Header from "../components/Header";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
    <Header />
    <main>
      <About />
      <Creations />
    </main>
    <Footer />
    </>
  );
}
