import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield,
  Globe,
  Brain,
  Bug,
  Palette,
  Monitor,
  Briefcase,
  Smartphone,
  Code,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseCard from "./CourseCard";

// Course Images
import cybersecurityImg from "@/assets/courses/cybersecurity.jpg";
import webDevImg from "@/assets/courses/web-development.jpg";
import aiDevImg from "@/assets/courses/ai-development.jpg";
import bugBountyImg from "@/assets/courses/bug-bounty.jpg";
import canvaDesignImg from "@/assets/courses/canva-design.jpg";
import desktopDevImg from "@/assets/courses/desktop-development.jpg";
import businessDevImg from "@/assets/courses/business-development.jpg";
import appDevImg from "@/assets/courses/app-development.jpg";
import programmingImg from "@/assets/courses/programming-languages.jpg";
import entrepreneurshipImg from "@/assets/courses/entrepreneurship.jpg";

const courses = [
  {
    title: "Cybersecurity",
    description: "Master the art of protecting systems and networks from digital attacks.",
    icon: Shield,
    image: cybersecurityImg,
    duration: "12 weeks",
    students: "200+",
  },
  {
    title: "Website Development",
    description: "Build modern, responsive websites using the latest technologies.",
    icon: Globe,
    image: webDevImg,
    duration: "10 weeks",
    students: "350+",
  },
  {
    title: "Development with AI",
    description: "Harness the power of artificial intelligence in your applications.",
    icon: Brain,
    image: aiDevImg,
    duration: "8 weeks",
    students: "150+",
  },
  {
    title: "Bug Bounty",
    description: "Learn to find vulnerabilities and earn rewards as an ethical hacker.",
    icon: Bug,
    image: bugBountyImg,
    duration: "6 weeks",
    students: "180+",
  },
  {
    title: "Canva Design",
    description: "Create stunning graphics and visual content with professional tools.",
    icon: Palette,
    image: canvaDesignImg,
    duration: "4 weeks",
    students: "250+",
  },
  {
    title: "Desktop Development",
    description: "Build powerful desktop applications using Python and modern frameworks.",
    icon: Monitor,
    image: desktopDevImg,
    duration: "10 weeks",
    students: "120+",
  },
  {
    title: "Business & Development",
    description: "Combine technical skills with business acumen for entrepreneurial success.",
    icon: Briefcase,
    image: businessDevImg,
    duration: "8 weeks",
    students: "100+",
  },
  {
    title: "App Development",
    description: "Create mobile applications for iOS and Android platforms.",
    icon: Smartphone,
    image: appDevImg,
    duration: "12 weeks",
    students: "175+",
  },
  {
    title: "Programming Languages",
    description: "Master multiple programming languages from fundamentals to advanced.",
    icon: Code,
    image: programmingImg,
    duration: "16 weeks",
    students: "300+",
  },
  {
    title: "Entrepreneurship",
    description: "Turn your ideas into successful startups with practical guidance.",
    icon: Rocket,
    image: entrepreneurshipImg,
    duration: "6 weeks",
    students: "80+",
  },
];

const CoursesSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Our Programs
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Industry-Ready{" "}
            <span className="text-gradient">Courses</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Hands-on, practical learning designed to transform you into a skilled professional.
            Every course is built for real-world impact.
          </p>
        </motion.div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {courses.map((course, index) => (
            <CourseCard
              key={course.title}
              title={course.title}
              description={course.description}
              icon={course.icon}
              index={index}
              image={course.image}
              duration={course.duration}
              students={course.students}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/courses">
            <Button variant="default" size="lg">
              View All Courses
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesSection;
