import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const comboMeals = [
  {
    name: "Ramen Combo",
    description: "Classic Ramen + 3 Fried Dumplings + Soft Drink",
    originalPrice: 22.47,
    comboPrice: 19.99,
    savings: 2.48,
    image: "🍜",
  },
  {
    name: "Pho Combo",
    description: "Vietnamese Pho + 2 Spring Rolls + Asian Iced Tea",
    originalPrice: 21.48,
    comboPrice: 18.99,
    savings: 2.49,
    image: "🍲",
  },
  {
    name: "Family Feast",
    description: "2 Signature Bowls + 6 Egg Rolls + 2 Drinks",
    originalPrice: 43.47,
    comboPrice: 37.99,
    savings: 5.48,
    image: "👨‍👩‍👧‍👦",
  },
  {
    name: "Quick Lunch",
    description: "Any Noodle Bowl + 2 Spring Rolls + Water",
    originalPrice: 19.48,
    comboPrice: 16.99,
    savings: 2.49,
    image: "⏰",
  },
];

const appetizers = [
  { name: "Egg Rolls (3 pieces)", price: 4.99, image: "🥠" },
  { name: "Spring Rolls (2 pieces)", price: 5.49, image: "🌯" },
  { name: "Fried Dumplings (4 pieces)", price: 6.99, image: "🥟" },
];

const drinks = [
  { name: "Asian Iced Tea", price: 2.99, image: "🧊" },
  { name: "Hot Jasmine Tea", price: 2.49, image: "🍵" },
  { name: "Fresh Coconut Water", price: 3.49, image: "🥥" },
  { name: "Soft Drinks", price: 2.99, image: "🥤" },
];

export const ComboMeals = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Combo Meals & Appetizers</h2>
          <p className="text-xl text-muted-foreground">
            Complete your meal with our value-packed combos and delicious sides
          </p>
        </div>

        {/* Combo Meals */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">Value Combo Meals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {comboMeals.map((combo) => (
              <Card key={combo.name} className="group hover:shadow-warm transition-all duration-300 hover:-translate-y-2">
                <CardHeader className="text-center">
                  <div className="text-5xl mb-4">{combo.image}</div>
                  <CardTitle className="text-lg">{combo.name}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {combo.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-3">
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground line-through">
                      Regular: ${combo.originalPrice.toFixed(2)}
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      ${combo.comboPrice.toFixed(2)}
                    </div>
                    <Badge variant="secondary" className="bg-warm-orange text-white">
                      Save ${combo.savings.toFixed(2)}
                    </Badge>
                  </div>
                  <Button variant="warm" className="w-full">
                    Order Combo
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Appetizers and Drinks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Appetizers */}
          <div>
            <h3 className="text-2xl font-semibold text-center mb-8">Appetizers</h3>
            <div className="space-y-4">
              {appetizers.map((appetizer) => (
                <Card key={appetizer.name} className="hover:shadow-md transition-all">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{appetizer.image}</span>
                      <span className="font-medium">{appetizer.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-primary">
                        ${appetizer.price.toFixed(2)}
                      </span>
                      <Button variant="outline" size="sm">
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Drinks */}
          <div>
            <h3 className="text-2xl font-semibold text-center mb-8">Beverages</h3>
            <div className="space-y-4">
              {drinks.map((drink) => (
                <Card key={drink.name} className="hover:shadow-md transition-all">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{drink.image}</span>
                      <span className="font-medium">{drink.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-primary">
                        ${drink.price.toFixed(2)}
                      </span>
                      <Button variant="outline" size="sm">
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};