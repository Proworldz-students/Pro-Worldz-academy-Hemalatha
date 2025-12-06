import { motion } from "framer-motion";
import {
  GraduationCap,
  Users,
  Trophy,
  Clock,
  Zap,
  HeartHandshake,
  Target,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Instructors",
    description: "Learn from industry professionals with real-world experience",
    color: "bg-red-500/10 text-red-500",
  },
  {
    icon: Users,
    title: "Small Batch Size",
    description: "Personalized attention with limited students per batch",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Trophy,
    title: "Placement Support",
    description: "Career guidance and job placement assistance",
    color: "bg-yellow-500/10 text-yellow-500",
  },
  {
    icon: Clock,
    title: "Flexible Timing",
    description: "Weekend and evening batches available",
    color: "bg-green-500/10 text-green-500",
  },
  {
    icon: Zap,
    title: "Hands-On Projects",
    description: "Build real projects that matter for your portfolio",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    icon: HeartHandshake,
    title: "Lifetime Support",
    description: "Access to community and mentors even after course",
    color: "bg-pink-500/10 text-pink-500",
  },
  {
    icon: Target,
    title: "Industry Curriculum",
    description: "Content designed based on current market demands",
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    icon: Sparkles,
    title: "Certification",
    description: "Recognized certificates to boost your resume",
    color: "bg-cyan-500/10 text-cyan-500",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Why Secure Worldz?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            What Makes Us{" "}
            <span className="text-gradient">Different</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We don't just teach — we transform. Here's why students choose us.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-all duration-300 cursor-pointer"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Line */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Join 1000+ students who have already started their journey
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-3">
              {["PS", "RK", "AR", "KN", "SP"].map((initials, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-xs font-bold text-foreground"
                >
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-sm text-muted-foreground ml-2">
              +995 more students
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
