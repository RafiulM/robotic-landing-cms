"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Factory,
  Microscope,
  Package,
  Cpu,
  Settings,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Clock,
  Wrench,
  BarChart3
} from "lucide-react";

const services = [
  {
    icon: Factory,
    title: "Factory Automation",
    description: "Complete production line automation with robotic assembly systems and quality control.",
    features: ["Assembly Line Robots", "Quality Control Systems", "Material Handling", "24/7 Operation"],
    badge: "Industrial"
  },
  {
    icon: Microscope,
    title: "Laboratory Robotics",
    description: "Precision robotic systems for research labs, medical facilities, and testing environments.",
    features: ["Sample Processing", "Automated Testing", "Data Collection", "Precision Handling"],
    badge: "Scientific"
  },
  {
    icon: Package,
    title: "Warehousing Solutions",
    description: "Intelligent robotic systems for inventory management, picking, and logistics automation.",
    features: ["Inventory Robots", "Pick & Place", "Sortation Systems", "Fleet Management"],
    badge: "Logistics"
  }
];

const benefits = [
  {
    icon: Cpu,
    title: "AI Integration",
    description: "Advanced artificial intelligence for decision-making and optimization"
  },
  {
    icon: Settings,
    title: "Custom Solutions",
    description: "Tailored robotic systems designed for your specific requirements"
  },
  {
    icon: Zap,
    title: "Energy Efficient",
    description: "Low-power consumption with maximum operational efficiency"
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Advanced safety protocols and emergency stop systems"
  },
  {
    icon: TrendingUp,
    title: "Scalable Growth",
    description: "Systems that grow with your business needs"
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "24/7 technical support and maintenance services"
  }
];

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Comprehensive Robotics
            <span className="text-primary"> Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From manufacturing floors to research laboratories, we provide state-of-the-art robotic systems
            tailored to your specific industry needs.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-primary/10 hover:border-primary/30 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="flex justify-center mb-2">
                  <Badge variant="outline" className="border-primary/20 text-primary">
                    {service.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50 p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
              Why Choose Our
              <span className="text-primary"> Robotics?</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our robotic solutions combine cutting-edge technology with proven reliability
              to deliver unmatched performance and value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4 p-4 rounded-lg border border-border/30 bg-card/50">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}