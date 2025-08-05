import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import madamDiepLogo from "@/assets/madam-diep-logo.png";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={madamDiepLogo} 
                alt="Madam Diep" 
                className="h-10 w-10 object-contain filter brightness-0 invert"
              />
              <h3 className="text-xl font-bold">Madam Diep</h3>
            </div>
            <p className="text-background/80 leading-relaxed">
              Authentic Asian noodles made with love and tradition. 
              Every bowl tells a story of family recipes passed down through generations.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-warm-orange" />
                <span className="text-sm">123 Noodle Street, Food District</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-warm-orange" />
                <span className="text-sm">(555) 123-NOODLE</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-warm-orange" />
                <span className="text-sm">hello@madamdiep.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="h-4 w-4 text-warm-orange" />
              Hours
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Monday - Thursday</span>
                <span>11AM - 9PM</span>
              </div>
              <div className="flex justify-between">
                <span>Friday - Saturday</span>
                <span>11AM - 10PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>12PM - 8PM</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Stay Updated</h4>
            <p className="text-sm text-background/80">
              Get the latest news and special offers delivered to your inbox.
            </p>
            <div className="space-y-2">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full px-3 py-2 rounded-md bg-background text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-warm-orange"
              />
              <Button variant="warm" className="w-full">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-background/20" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/60">
            © 2024 Madam Diep. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-background/80 hover:text-warm-orange transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/80 hover:text-warm-orange transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-background/80 hover:text-warm-orange transition-colors">
              Nutrition Info
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};