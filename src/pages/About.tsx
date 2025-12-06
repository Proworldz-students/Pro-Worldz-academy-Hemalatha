import { motion } from "framer-motion";
import { Shield, Target, Eye, Heart, Lightbulb, Users, Award, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Empowering the{" "}
              <span className="text-gradient">Next Generation</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Welcome to Secure Worldz — a next-generation cybersecurity and technology company 
              built with passion, purpose, and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our <span className="text-gradient">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded by <strong className="text-foreground">Jaiganesh Lakshmanan</strong>, 
                  a young Cybersecurity Expert, Ethical Hacker, and Website Developer, 
                  Secure Worldz was born from a dream —
                </p>
                <blockquote className="border-l-4 border-primary pl-4 text-xl font-medium text-foreground italic">
                  "To make technology learning smarter, practical, and powerful for everyone."
                </blockquote>
                <p>
                  From humble beginnings to training <strong className="text-primary">1000+ students</strong> across 
                  Tamil Nadu, Secure Worldz has transformed from an idea into an inspiring movement — 
                  empowering learners to think differently, build confidently, and take charge of 
                  their digital future with pride.
                </p>
                <p>
                  Every student we train, every workshop we conduct, and every innovation we craft 
                  is rooted in our belief that technology is for everyone.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 border border-primary/20">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-6">
                    <span className="text-4xl font-bold text-primary-foreground">JL</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Jaiganesh Lakshmanan
                  </h3>
                  <p className="text-primary font-medium mb-4">Founder & CEO</p>
                  <p className="text-muted-foreground text-sm italic">
                    "I started Secure Worldz with a simple vision — to make every student believe 
                    that learning technology is not hard; it's just about learning it the right way."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our <span className="text-gradient">Vision & Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Eye,
                title: "Vision",
                description: "To create a world where technology empowers — not intimidates.",
              },
              {
                icon: Target,
                title: "Mission",
                description: "Shape industry-ready professionals with purpose-driven innovation.",
              },
              {
                icon: Heart,
                title: "Passion",
                description: "We don't just teach skills — we ignite mindsets for digital leadership.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "Combining creativity, technology, and real-time problem-solving.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-background mb-6">
              What We <span className="text-primary">Do</span>
            </h2>
            <p className="text-background/70">
              We are not just another tech company — we are a hub of innovation and future thinkers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: Shield, label: "Cybersecurity & Ethical Hacking" },
              { icon: Rocket, label: "Web & App Development" },
              { icon: Lightbulb, label: "AI & IoT Development" },
              { icon: Award, label: "Customized Operating Systems" },
              { icon: Users, label: "Workshops & Collaborations" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-6 text-center hover:border-primary/50 transition-colors"
              >
                <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <p className="text-background font-medium text-sm">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Motto */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Our Motto
            </h2>
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient mb-8">
              "Think Own. Build Own. Next Thing Own."
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              This isn't just a line — it's a culture. A mindset. A way of approaching life and technology.
              We believe that every learner has the power to think independently, create boldly, 
              and shape the next big innovation.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;
