"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Star, Zap } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for small operations",
    price: "Contact Sales",
    badge: "Basic",
    features: [
      "Up to 5 robot units",
      "Basic automation workflows",
      "Email support",
      "Standard maintenance",
      "1-year warranty",
      "Monthly performance reports"
    ],
    notIncluded: [
      "Custom software development",
      "24/7 priority support",
      "AI optimization",
      "Predictive maintenance"
    ],
    highlighted: false
  },
  {
    name: "Professional",
    description: "Ideal for growing factories",
    price: "Contact Sales",
    badge: "Popular",
    features: [
      "Up to 25 robot units",
      "Advanced automation workflows",
      "Priority email & phone support",
      "Enhanced maintenance package",
      "2-year warranty",
      "Real-time monitoring dashboard",
      "Custom integration support"
    ],
    notIncluded: [
      "24/7 dedicated support team",
      "Advanced AI optimization",
      "Predictive maintenance analytics"
    ],
    highlighted: true
  },
  {
    name: "Enterprise",
    description: "Complete automation solutions",
    price: "Contact Sales",
    badge: "Advanced",
    features: [
      "Unlimited robot units",
      "Complete automation ecosystem",
      "24/7 dedicated support team",
      "Premium maintenance package",
      "3-year comprehensive warranty",
      "Advanced analytics dashboard",
      "Custom software development",
      "AI-powered optimization",
      "Predictive maintenance",
      "On-site technician support"
    ],
    notIncluded: [],
    highlighted: false
  }
];

export function PricingSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Pricing Plans
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Flexible
            <span className="text-primary"> Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-4">
            Choose the perfect robotics solution for your business. All plans include installation,
            training, and ongoing support tailored to your needs.
          </p>
          <p className="text-sm text-muted-foreground">
            Contact our sales team for a customized quote based on your specific requirements
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`relative group transition-all duration-300 ${
                plan.highlighted
                  ? 'border-primary shadow-xl scale-105 bg-gradient-to-b from-primary/5 to-card'
                  : 'border-border hover:border-primary/30 hover:shadow-lg bg-card/50'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-6">
                {plan.badge && !plan.highlighted && (
                  <Badge variant="outline" className="w-fit mx-auto mb-2 border-primary/20 text-primary">
                    {plan.badge}
                  </Badge>
                )}
                <CardTitle className="text-2xl font-bold text-foreground">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {plan.description}
                </CardDescription>
                <div className="mt-4">
                  <div className="text-3xl font-bold text-primary">{plan.price}</div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}

                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3 opacity-60">
                      <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-muted-foreground" />
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className={`w-full py-3 font-semibold transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl'
                      : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground hover:shadow-md'
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {plan.highlighted && <Zap className="w-4 h-4 mr-2" />}
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Information */}
        <div className="bg-secondary/30 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-semibold mb-4 text-foreground">
            Need a Custom Solution?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We specialize in creating bespoke robotic systems tailored to unique industrial challenges.
            Our engineering team works closely with you to design and implement solutions that perfectly match your requirements.
          </p>
          <Button variant="outline" size="lg" className="border-primary/20 hover:border-primary/40">
            Discuss Custom Requirements
          </Button>
        </div>
      </div>
    </section>
  );
}