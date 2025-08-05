import { Button } from "@/components/ui/button";
import { Menu, ShoppingCart } from "lucide-react";
import madamDiepLogo from "@/assets/madam-diep-logo.png";

export const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src={madamDiepLogo} 
              alt="Madam Diep" 
              className="h-10 w-10 object-contain"
            />
            <h1 className="text-2xl font-bold text-foreground">Madam Diep</h1>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#customize" className="text-foreground hover:text-primary transition-colors">
              Build Your Bowl
            </a>
            <a href="#signature" className="text-foreground hover:text-primary transition-colors">
              Signature Bowls
            </a>
            <a href="#combos" className="text-foreground hover:text-primary transition-colors">
              Combos
            </a>
            <a href="#delivery" className="text-foreground hover:text-primary transition-colors">
              Delivery
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="relative">
              <ShoppingCart className="h-4 w-4" />
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Button>
            
            <Button variant="hero" className="hidden sm:flex">
              Order Now
            </Button>

            {/* Mobile menu button */}
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};