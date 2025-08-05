import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const deliveryPlatforms = [
  {
    name: "UberEats",
    logo: "🚗",
    color: "bg-green-500",
    url: "#",
  },
  {
    name: "DoorDash",
    logo: "🚪",
    color: "bg-red-500",
    url: "#",
  },
  {
    name: "Deliveroo",
    logo: "🦘",
    color: "bg-teal-500",
    url: "#",
  },
  {
    name: "Grubhub",
    logo: "🍽️",
    color: "bg-orange-500",
    url: "#",
  },
];

export const DeliveryPlatforms = () => {
  return (
    <section className="py-16 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Order for Delivery</h2>
          <p className="text-xl text-white/90">
            Get Madam Diep's delicious noodles delivered right to your door
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {deliveryPlatforms.map((platform) => (
            <Card key={platform.name} className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="text-5xl mb-4">{platform.logo}</div>
                <h3 className="font-semibold text-lg mb-4">{platform.name}</h3>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  asChild
                >
                  <a href={platform.url} target="_blank" rel="noopener noreferrer">
                    Order Now
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-white/80 text-lg">
            Available for delivery in most areas • Minimum order may apply
          </p>
        </div>
      </div>
    </section>
  );
};