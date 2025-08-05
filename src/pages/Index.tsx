import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NoodleCustomizer } from "@/components/NoodleCustomizer";
import { PreMadeBowls } from "@/components/PreMadeBowls";
import { ComboMeals } from "@/components/ComboMeals";
import { DeliveryPlatforms } from "@/components/DeliveryPlatforms";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <div id="customize">
        <NoodleCustomizer />
      </div>
      <div id="signature">
        <PreMadeBowls />
      </div>
      <div id="combos">
        <ComboMeals />
      </div>
      <div id="delivery">
        <DeliveryPlatforms />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
