import { motion } from "framer-motion";

const partners = [
  { name: "Prince Sri Venkateshwara College", type: "Educational Partner" },
  { name: "Amit University", type: "Academic Partner" },
  { name: "Education Trust", type: "Training Partner" },
  { name: "Women's Safety Initiative", type: "Community Partner" },
  { name: "Tamil Nadu Tech Hub", type: "Industry Partner" },
  { name: "Startup TN", type: "Ecosystem Partner" },
];

const PartnersSection = () => {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-muted-foreground text-sm uppercase tracking-wider">
            Trusted by Leading Institutions
          </span>
        </motion.div>

        {/* Scrolling Partners */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 mx-8 px-8 py-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="text-lg font-semibold text-foreground whitespace-nowrap">
                  {partner.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {partner.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
