import { motion } from "framer-motion";
import { Award, GraduationCap, Shield, Users } from "lucide-react";

const achievements = [
  {
    icon: GraduationCap,
    title: "Prince Sri Venkateshwara College, Ponmar",
    description: "Cybersecurity Event",
  },
  {
    icon: Award,
    title: "Amit University",
    description: "Cybersecurity & Tech Awareness Program",
  },
  {
    icon: Users,
    title: "Women's Safety Workshop",
    description: "Cybersecurity Training Initiative",
  },
  {
    icon: Shield,
    title: "Education Trust",
    description: "Cybersecurity Awareness & Training Sessions",
  },
];

const AchievementsSection = () => {
  return (
    <section className="py-24 bg-background">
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
            Our Impact
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Proud{" "}
            <span className="text-gradient">Achievements</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Each event stands as a testament to our commitment: to spread awareness, 
            build skills, and create a safer digital world for everyone.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <achievement.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {achievement.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {achievement.description}
                </p>
              </div>
              {/* Badge */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                🏅
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
