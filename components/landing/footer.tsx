"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Github,
  Instagram,
  Cpu,
  Shield,
  Zap,
  Award
} from "lucide-react";

const footerSections = [
  {
    title: "Solutions",
    links: [
      { name: "Factory Automation", href: "#services" },
      { name: "Laboratory Robotics", href: "#services" },
      { name: "Warehousing Systems", href: "#services" },
      { name: "Custom Integration", href: "#contact" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#team" },
      { name: "Our Team", href: "#team" },
      { name: "Careers", href: "#team" },
      { name: "Press", href: "#" }
    ]
  },
  {
    title: "Resources",
    links: [
      { name: "Documentation", href: "#" },
      { name: "Case Studies", href: "#" },
      { name: "Blog", href: "/blog" },
      { name: "Support", href: "#contact" }
    ]
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Compliance", href: "#" }
    ]
  }
];

const certifications = [
  { icon: Award, label: "ISO 9001" },
  { icon: Shield, label: "CE Certified" },
  { icon: Zap, label: "Energy Star" }
];

export function Footer() {
  return (
    <footer className="bg-card/50 backdrop-blur-sm border-t border-border/50">
      {/* Newsletter Section */}
      <div className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              Stay Updated
            </Badge>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Get the Latest Robotics Insights
            </h3>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter for industry news, product updates, and exclusive automation tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">RoboTech</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                Leading the future of industrial automation with state-of-the-art robotics
                solutions that transform how factories and laboratories operate.
              </p>

              {/* Certifications */}
              <div className="flex flex-wrap gap-4 mb-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <cert.icon className="w-4 h-4 text-primary" />
                    {cert.label}
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary" />
                  sales@robotics-company.com
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" />
                  +1 (555) 123-4567
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  123 Tech Park Drive, Silicon Valley, CA
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            {footerSections.map((section, index) => (
              <div key={index}>
                <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-muted-foreground hover:text-primary transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-sm text-muted-foreground">
              © 2024 RoboTech Automation Solutions. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Github className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}