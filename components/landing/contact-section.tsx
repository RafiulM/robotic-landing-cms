"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  Building,
  Users,
  Award
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    description: "sales@robotics-company.com",
    action: "Send Email"
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "+1 (555) 123-4567",
    action: "Call Now"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "123 Tech Park Drive, Silicon Valley, CA 94025",
    action: "Get Directions"
  }
];

const stats = [
  {
    icon: Building,
    value: "500+",
    label: "Factories Automated"
  },
  {
    icon: Users,
    value: "50+",
    label: "Expert Engineers"
  },
  {
    icon: Award,
    value: "15+",
    label: "Years Experience"
  }
];

export function ContactSection() {
  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Get In Touch
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Start Your
            <span className="text-primary"> Automation Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your operations with cutting-edge robotics? Our team is here to
            answer your questions and provide personalized solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="p-6 lg:p-8 bg-card/50 backdrop-blur-sm border border-border/50">
            <CardHeader className="px-0 pb-6">
              <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-primary" />
                Request a Consultation
              </CardTitle>
              <CardDescription>
                Fill out the form below and our robotics experts will contact you within 24 hours.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-0 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    First Name *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Company *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Your Company Name"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Email *
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Project Details *
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  placeholder="Tell us about your automation needs..."
                />
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 font-semibold">
                <Send className="w-4 h-4 mr-2" />
                Send Request
              </Button>
            </CardContent>
          </Card>

          {/* Contact Information & Stats */}
          <div className="space-y-8">
            {/* Quick Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm border border-border/50">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{info.description}</p>
                  <Button variant="outline" size="sm" className="text-xs border-primary/20 hover:border-primary/40">
                    {info.action}
                  </Button>
                </Card>
              ))}
            </div>

            {/* Business Hours */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Business Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="text-foreground font-medium">9:00 AM - 6:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="text-foreground font-medium">10:00 AM - 4:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="text-foreground font-medium">Closed</span>
                </div>
              </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="p-4 text-center bg-primary/5 border border-primary/20">
                  <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </Card>
              ))}
            </div>

            {/* Response Time Promise */}
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/20">
              <h4 className="font-semibold text-foreground mb-2">Our Response Promise</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Initial response within 24 hours</li>
                <li>• Detailed proposal within 3-5 business days</li>
                <li>• Free consultation and site assessment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}