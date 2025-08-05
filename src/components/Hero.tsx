import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-noodles.jpg";
import madamDiepLogo from "@/assets/madam-diep-logo.png";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img 
              src={madamDiepLogo} 
              alt="Madam Diep" 
              className="h-24 w-24 object-contain filter brightness-0 invert"
            />
          </div>

          {/* Badge */}
          <Badge className="mb-6 bg-warm-orange text-white px-4 py-2 text-sm">
            🍜 Authentic Asian Noodles
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to
            <span className="block bg-gradient-to-r from-warm-orange to-warm-yellow bg-clip-text text-transparent">
              Madam Diep
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
            Craft your perfect noodle bowl with authentic Asian broths, fresh noodles, 
            and premium toppings. Made with love, just like grandma's recipe.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              Build Your Bowl
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/10 border-white text-white hover:bg-white hover:text-primary">
              View Menu
            </Button>
          </div>

          {/* Features */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">🥢</div>
              <h3 className="font-semibold mb-2">Customizable</h3>
              <p className="text-sm text-white/80">Build your perfect bowl with our fresh ingredients</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">🌿</div>
              <h3 className="font-semibold mb-2">Fresh Daily</h3>
              <p className="text-sm text-white/80">All broths and toppings made fresh every day</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="font-semibold mb-2">Fast Delivery</h3>
              <p className="text-sm text-white/80">Get your noodles delivered hot and fast</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};