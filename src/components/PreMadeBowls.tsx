import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const preMadeBowls = [
  {
    name: "Classic Ramen",
    description: "Rich pork broth with egg noodles, char siu pork, soft boiled egg, green onions, and bamboo shoots",
    price: 16.99,
    image: "🍜",
    popular: true,
  },
  {
    name: "Vietnamese Pho",
    description: "Clear beef broth with rice noodles, beef slices, bean sprouts, and fresh herbs",
    price: 15.99,
    image: "🍲",
    popular: false,
  },
  {
    name: "Hong Kong Style Noodles",
    description: "Wonton noodles in chicken broth with char siu pork, shrimp wontons, and bok choy",
    price: 17.99,
    image: "🥢",
    popular: false,
  },
  {
    name: "Pad Thai",
    description: "Stir-fried rice noodles with shrimp, tofu, bean sprouts, and tamarind sauce",
    price: 16.49,
    image: "🦐",
    popular: true,
  },
];

export const PreMadeBowls = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Chef's Signature Bowls</h2>
          <p className="text-xl text-muted-foreground">
            Can't decide? Try one of our carefully crafted signature noodle bowls
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {preMadeBowls.map((bowl) => (
            <Card key={bowl.name} className="group hover:shadow-warm transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="text-center">
                <div className="text-6xl mb-4">{bowl.image}</div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CardTitle className="text-xl">{bowl.name}</CardTitle>
                  {bowl.popular && (
                    <Badge variant="secondary" className="bg-warm-orange text-white">
                      Popular
                    </Badge>
                  )}
                </div>
                <CardDescription className="text-sm leading-relaxed">
                  {bowl.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-bold text-primary mb-4">
                  ${bowl.price.toFixed(2)}
                </div>
                <Button variant="warm" className="w-full">
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};