import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus } from "lucide-react";

interface CustomBowl {
  broth: string;
  noodles: string;
  toppings: string[];
}

const brothOptions = [
  { name: "Chicken Broth", description: "Rich and savory", price: 0 },
  { name: "Pork Broth", description: "Deep and hearty", price: 0 },
  { name: "Vegan Broth", description: "Plant-based perfection", price: 0 },
];

const noodleOptions = [
  { name: "Egg Noodles", description: "Classic and chewy", price: 0 },
  { name: "Wheat Noodles", description: "Thick and satisfying", price: 0 },
  { name: "Rice Noodles", description: "Light and delicate", price: 0 },
];

const toppingOptions = [
  // Proteins
  { name: "Char Siu Pork", category: "protein", price: 2.50 },
  { name: "Grilled Chicken", category: "protein", price: 2.50 },
  { name: "Soft Boiled Egg", category: "protein", price: 1.50 },
  { name: "Tofu", category: "protein", price: 2.00 },
  { name: "Beef Slices", category: "protein", price: 3.00 },
  { name: "Shrimp", category: "protein", price: 3.50 },
  
  // Vegetables
  { name: "Green Onions", category: "vegetable", price: 0.50 },
  { name: "Bean Sprouts", category: "vegetable", price: 0.50 },
  { name: "Corn", category: "vegetable", price: 0.75 },
  { name: "Mushrooms", category: "vegetable", price: 1.00 },
  { name: "Bamboo Shoots", category: "vegetable", price: 1.00 },
  { name: "Seaweed", category: "vegetable", price: 0.75 },
];

export const NoodleCustomizer = () => {
  const [customBowl, setCustomBowl] = useState<CustomBowl>({
    broth: "",
    noodles: "",
    toppings: [],
  });

  const [toppingCounts, setToppingCounts] = useState<Record<string, number>>({});

  const baseBowlPrice = 12.99;
  const freeToppingsCount = 3;

  const getTotalToppings = () => {
    return Object.values(toppingCounts).reduce((sum, count) => sum + count, 0);
  };

  const getExtraToppingsPrice = () => {
    const totalToppings = getTotalToppings();
    const extraToppings = Math.max(0, totalToppings - freeToppingsCount);
    return toppingOptions.reduce((total, topping) => {
      const count = toppingCounts[topping.name] || 0;
      const extraCount = Math.max(0, count - Math.max(0, freeToppingsCount - getTotalToppings() + count));
      return total + (extraCount * topping.price);
    }, 0);
  };

  const getTotalPrice = () => {
    return baseBowlPrice + getExtraToppingsPrice();
  };

  const updateToppingCount = (toppingName: string, delta: number) => {
    setToppingCounts(prev => ({
      ...prev,
      [toppingName]: Math.max(0, (prev[toppingName] || 0) + delta)
    }));
  };

  const proteinToppings = toppingOptions.filter(t => t.category === "protein");
  const vegetableToppings = toppingOptions.filter(t => t.category === "vegetable");

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Build Your Perfect Bowl</h2>
          <p className="text-xl text-muted-foreground">Customize your noodle bowl exactly how you like it</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-warm">
            <CardHeader>
              <CardTitle className="text-2xl">Custom Noodle Bowl</CardTitle>
              <CardDescription>
                Start with base price ${baseBowlPrice.toFixed(2)} • First 3 toppings free
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Broth Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Choose Your Broth</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {brothOptions.map((broth) => (
                    <Card
                      key={broth.name}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        customBowl.broth === broth.name
                          ? "ring-2 ring-primary bg-primary/5"
                          : ""
                      }`}
                      onClick={() => setCustomBowl(prev => ({ ...prev, broth: broth.name }))}
                    >
                      <CardContent className="p-4 text-center">
                        <h4 className="font-medium">{broth.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{broth.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Noodle Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Choose Your Noodles</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {noodleOptions.map((noodle) => (
                    <Card
                      key={noodle.name}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        customBowl.noodles === noodle.name
                          ? "ring-2 ring-primary bg-primary/5"
                          : ""
                      }`}
                      onClick={() => setCustomBowl(prev => ({ ...prev, noodles: noodle.name }))}
                    >
                      <CardContent className="p-4 text-center">
                        <h4 className="font-medium">{noodle.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{noodle.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Toppings Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Choose Your Toppings</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Proteins */}
                  <div>
                    <h4 className="font-medium text-warm-orange mb-4">Proteins</h4>
                    <div className="space-y-3">
                      {proteinToppings.map((topping) => (
                        <div key={topping.name} className="flex items-center justify-between p-3 rounded-lg border">
                          <div className="flex-1">
                            <span className="font-medium">{topping.name}</span>
                            <span className="text-sm text-muted-foreground ml-2">
                              +${topping.price.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => updateToppingCount(topping.name, -1)}
                              disabled={!toppingCounts[topping.name]}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Badge variant="secondary" className="min-w-[24px]">
                              {toppingCounts[topping.name] || 0}
                            </Badge>
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => updateToppingCount(topping.name, 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Vegetables */}
                  <div>
                    <h4 className="font-medium text-pastel-green mb-4">Vegetables</h4>
                    <div className="space-y-3">
                      {vegetableToppings.map((topping) => (
                        <div key={topping.name} className="flex items-center justify-between p-3 rounded-lg border">
                          <div className="flex-1">
                            <span className="font-medium">{topping.name}</span>
                            <span className="text-sm text-muted-foreground ml-2">
                              +${topping.price.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => updateToppingCount(topping.name, -1)}
                              disabled={!toppingCounts[topping.name]}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Badge variant="secondary" className="min-w-[24px]">
                              {toppingCounts[topping.name] || 0}
                            </Badge>
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => updateToppingCount(topping.name, 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-warm-yellow/10 rounded-lg">
                  <div className="flex justify-between items-center text-sm">
                    <span>Total toppings: {getTotalToppings()}</span>
                    <span className="text-warm-orange">
                      {getTotalToppings() <= freeToppingsCount 
                        ? `${freeToppingsCount - getTotalToppings()} free toppings remaining`
                        : `${getTotalToppings() - freeToppingsCount} extra toppings`
                      }
                    </span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Order Summary */}
              <div className="flex justify-between items-center">
                <div className="text-2xl font-bold">
                  Total: ${getTotalPrice().toFixed(2)}
                </div>
                <Button 
                  variant="hero" 
                  size="lg"
                  disabled={!customBowl.broth || !customBowl.noodles}
                >
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};