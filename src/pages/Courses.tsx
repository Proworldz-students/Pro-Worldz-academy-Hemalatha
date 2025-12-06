import { motion } from "framer-motion";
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
  Clock,
  Users,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const courses = [
  {
    title: "Cybersecurity",
    description: "Master the art of protecting systems and networks from digital attacks. Learn penetration testing, threat analysis, and security protocols.",
    icon: Shield,
    duration: "8 weeks",
    students: "500+",
    features: ["Network Security", "Penetration Testing", "Threat Analysis", "Security Protocols"],
  },
  {
    title: "Website Development",
    description: "Build modern, responsive websites using HTML, CSS, JavaScript, and popular frameworks like React and Node.js.",
    icon: Globe,
    duration: "10 weeks",
    students: "800+",
    features: ["HTML/CSS/JS", "React & Node.js", "Database Design", "Deployment"],
  },
  {
    title: "Development with AI",
    description: "Harness the power of artificial intelligence. Learn machine learning, neural networks, and AI integration in applications.",
    icon: Brain,
    duration: "12 weeks",
    students: "300+",
    features: ["Machine Learning", "Neural Networks", "AI Integration", "Python & TensorFlow"],
  },
  {
    title: "Bug Bounty",
    description: "Become an ethical hacker. Learn to find vulnerabilities in systems and earn rewards through bug bounty programs.",
    icon: Bug,
    duration: "6 weeks",
    students: "400+",
    features: ["Vulnerability Assessment", "Bug Hunting", "Report Writing", "Bounty Platforms"],
  },
  {
    title: "Canva Design",
    description: "Create stunning graphics, presentations, and marketing materials using Canva and design principles.",
    icon: Palette,
    duration: "4 weeks",
    students: "600+",
    features: ["Graphic Design", "Brand Identity", "Social Media", "Marketing Materials"],
  },
  {
    title: "Desktop Development with Python",
    description: "Build powerful desktop applications using Python, Tkinter, PyQt, and modern GUI frameworks.",
    icon: Monitor,
    duration: "8 weeks",
    students: "250+",
    features: ["Python GUI", "Tkinter & PyQt", "Database Integration", "Desktop Apps"],
  },
  {
    title: "Business & Development",
    description: "Combine technical skills with business acumen. Learn project management, client handling, and entrepreneurial skills.",
    icon: Briefcase,
    duration: "6 weeks",
    students: "200+",
    features: ["Project Management", "Client Relations", "Business Strategy", "Leadership"],
  },
  {
    title: "App Development",
    description: "Create mobile applications for iOS and Android using React Native, Flutter, or native development tools.",
    icon: Smartphone,
    duration: "10 weeks",
    students: "450+",
    features: ["React Native", "Flutter", "iOS & Android", "App Publishing"],
  },
  {
    title: "Programming Languages",
    description: "Master multiple programming languages from fundamentals to advanced concepts. Python, Java, C++, and more.",
    icon: Code,
    duration: "12 weeks",
    students: "700+",
    features: ["Python", "Java", "C/C++", "Data Structures"],
  },
  {
    title: "Entrepreneurship & Startup Building",
    description: "Turn your ideas into successful startups. Learn business planning, funding, marketing, and scaling strategies.",
    icon: Rocket,
    duration: "8 weeks",
    students: "150+",
    features: ["Business Planning", "Funding Strategies", "Marketing", "Scaling"],
  },
];

const Courses = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Our Programs
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Industry-Ready{" "}
              <span className="text-gradient">Courses</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Hands-on, practical learning designed to transform you into a skilled professional.
              Choose from our comprehensive range of technology courses.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center shrink-0">
                    <course.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-3">
                      {course.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {course.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {course.students} trained
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {course.features.map((feature) => (
                        <span
                          key={feature}
                          className="inline-flex items-center gap-1 text-xs bg-accent text-accent-foreground px-3 py-1 rounded-full"
                        >
                          <CheckCircle className="w-3 h-3" />
                          {feature}
                        </span>
                      ))}
                    </div>

                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Courses;
