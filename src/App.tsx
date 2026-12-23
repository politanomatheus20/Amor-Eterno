import { Suspense, lazy } from "react";
import Contato from "./components/Contato";
import Depoimentos from "./components/Depoimentos";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MobileCTA from "./components/MobileCTA";
import PlanoFunerario from "./components/PlanoFunerario";
import Planos from "./components/Planos";
import Servicos from "./components/Servicos";
import Sobre from "./components/Sobre";
import Valores from "./components/Valores";
import WhatsAppButton from "./components/WhatsAppButton";

// O memorial (céu estrelado em canvas) é a parte mais pesada da página e fica
// bem abaixo da dobra: carrega em paralelo, sem atrasar a primeira tela.
const Memorial = lazy(() => import("./components/Memorial"));

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PlanoFunerario />
        <Planos />
        <Valores />
        <Depoimentos />
        <Sobre />
        <Servicos />
        <Suspense fallback={<div className="min-h-[600px] bg-[#130e08]" aria-hidden="true" />}>
          <Memorial />
        </Suspense>
        <FAQ />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileCTA />
    </div>
  );
}
