"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Award,
  GraduationCap,
  Briefcase
} from "lucide-react";

const teamMembers = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief Executive Officer",
    bio: "PhD in Robotics from MIT with 15+ years leading automation projects for Fortune 500 companies.",
    expertise: ["Strategic Vision", "AI Integration", "Project Management"],
    avatar: "SC",
    awards: ["MIT Robotics Award", "Innovation Leader 2023"]
  },
  {
    name: "Marcus Rodriguez",
    role: "Chief Technology Officer",
    bio: "Former senior engineer at Boston Dynamics with expertise in advanced locomotion and control systems.",
    expertise: ["Mechanical Design", "Control Systems", "R&D Leadership"],
    avatar: "MR",
    awards: ["IEEE Robotics Fellow", "12 Patents"]
  },
  {
    name: "Dr. Emily Watson",
    role: "Head of AI Research",
    bio: "Stanford AI Lab graduate specializing in machine learning for industrial automation applications.",
    expertise: ["Machine Learning", "Computer Vision", "Neural Networks"],
    avatar: "EW",
    awards: ["Best Paper Award", "AI Excellence 2022"]
  },
  {
    name: "James Park",
    role: "VP of Engineering",
    bio: "Led robotics teams at Tesla and Amazon, bringing extensive experience in large-scale automation.",
    expertise: ["Systems Architecture", "Manufacturing", "Quality Control"],
    avatar: "JP",
    awards: ["Manufacturing Excellence", "Six Sigma Black Belt"]
  },
  {
    name: "Lisa Thompson",
    role: "Head of Customer Success",
    bio: "12+ years in enterprise solutions, ensuring seamless integration and maximum ROI for clients.",
    expertise: ["Client Relations", "Training Programs", "Support Systems"],
    avatar: "LT",
    awards: ["Customer Excellence Award", "100% Client Satisfaction"]
  },
  {
    name: "Dr. Ahmed Hassan",
    role: "Lead Research Engineer",
    bio: "Expert in sensor fusion and real-time systems with contributions to open-source robotics frameworks.",
    expertise: ["Sensor Systems", "Real-time Computing", "Open Source"],
    avatar: "AH",
    awards: ["Open Source Contributor", "Research Excellence"]
  }
];

export function TeamSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Our Team
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            World-Class
            <span className="text-primary"> Robotics Experts</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Meet the brilliant minds behind our cutting-edge automation solutions.
            Our team combines decades of experience from the world's leading tech companies and research institutions.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden"
            >
              <CardContent className="p-6">
                {/* Avatar */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-2xl font-bold text-primary border-2 border-primary/20 group-hover:scale-105 transition-transform duration-300">
                    {member.avatar}
                  </div>

                  {/* Online indicator */}
                  <div className="absolute bottom-2 right-1/2 transform translate-x-12 w-4 h-4 bg-green-500 rounded-full border-2 border-background"></div>
                </div>

                {/* Name and Role */}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-2">
                    {member.role}
                  </p>

                  {/* Awards */}
                  <div className="flex flex-wrap justify-center gap-1 mb-4">
                    {member.awards.slice(0, 2).map((award, awardIndex) => (
                      <Badge key={awardIndex} variant="outline" className="text-xs border-primary/20 text-primary">
                        <Award className="w-3 h-3 mr-1" />
                        {award}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {member.bio}
                </p>

                {/* Expertise */}
                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3 text-sm">Expertise:</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-3 pt-4 border-t border-border/30">
                  <button className="w-8 h-8 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors group/btn">
                    <Linkedin className="w-4 h-4 text-muted-foreground group-hover/btn:text-primary" />
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors group/btn">
                    <Twitter className="w-4 h-4 text-muted-foreground group-hover/btn:text-primary" />
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors group/btn">
                    <Mail className="w-4 h-4 text-muted-foreground group-hover/btn:text-primary" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Join Our Team */}
        <div className="mt-20 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 lg:p-12 border border-primary/20">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              We're Hiring!
            </Badge>
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Join Our Innovation Team
            </h3>
            <p className="text-muted-foreground mb-8">
              We're always looking for talented engineers, researchers, and innovators who want to shape
              the future of robotics. If you're passionate about automation and want to work on cutting-edge projects,
              we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors">
                View Open Positions
              </button>
              <button className="px-6 py-3 bg-background hover:bg-background/80 border border-border hover:border-primary/40 rounded-lg font-semibold transition-colors">
                Send Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}