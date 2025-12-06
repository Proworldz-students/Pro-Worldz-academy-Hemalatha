import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Enroll & Get Started",
    description: "Choose your course and complete enrollment. Get instant access to learning materials.",
    features: ["Course materials", "Community access", "Mentor assigned"],
  },
  {
    number: "02",
    title: "Learn & Practice",
    description: "Attend live sessions, complete hands-on projects, and practice real-world scenarios.",
    features: ["Live sessions", "Project assignments", "Doubt clearing"],
  },
  {
    number: "03",
    title: "Build Your Portfolio",
    description: "Work on industry projects and build a portfolio that showcases your skills.",
    features: ["Real projects", "Portfolio review", "Code review"],
  },
  {
    number: "04",
    title: "Get Certified & Placed",
    description: "Complete certification, get interview preparation, and land your dream job.",
    features: ["Certification", "Interview prep", "Job support"],
  },
];

const LearningPathSection = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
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
            Your Journey
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            The Learning{" "}
            <span className="text-gradient">Path</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A structured approach to transform you from beginner to industry-ready professional
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20 transform md:-translate-x-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex items-center gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold transform md:-translate-x-1/2 z-10 shadow-lg shadow-primary/30">
                {step.number}
              </div>

              {/* Content Card */}
              <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                <div className="bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {step.description}
                  </p>
                  <ul className="space-y-2">
                    {step.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Arrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center mt-8"
        >
          <div className="flex items-center gap-4 text-primary">
            <span className="text-lg font-semibold">Start Your Success Story</span>
            <ArrowRight className="w-6 h-6 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LearningPathSection;
