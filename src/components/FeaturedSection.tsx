import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bug, DollarSign, Target, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const FeaturedSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-foreground" />
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-primary/20 rounded-full text-primary text-sm font-medium mb-6">
              🔥 Flagship Program
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-background mb-6">
              Bug Hunter{" "}
              <span className="text-primary">Elite</span>
            </h2>
            <p className="text-background/70 text-lg leading-relaxed mb-8">
              Our signature one-day intensive experience designed to transform beginners 
              into ethical hackers with real-world confidence. Learn to discover 
              vulnerabilities, understand bug bounty platforms, and turn ethical 
              hacking into a powerful skill — and even a source of income.
            </p>
            <p className="text-2xl font-bold text-primary mb-8">
              "Learn. Hack. Earn."
            </p>
            <Link to="/courses">
              <Button variant="hero" size="lg" className="animate-pulse-glow">
                Join Bug Hunter Elite
              </Button>
            </Link>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              {
                icon: Bug,
                title: "Find Vulnerabilities",
                description: "Learn real techniques used by security researchers",
              },
              {
                icon: DollarSign,
                title: "Earn Rewards",
                description: "Turn your skills into income through bug bounties",
              },
              {
                icon: Target,
                title: "Hands-On Practice",
                description: "Work on real-world scenarios and platforms",
              },
              {
                icon: Trophy,
                title: "Get Certified",
                description: "Earn recognition for your expertise",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background/5 backdrop-blur-sm border border-background/10 rounded-2xl p-6 hover:border-primary/50 transition-colors"
              >
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-background mb-2">
                  {feature.title}
                </h3>
                <p className="text-background/60 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
