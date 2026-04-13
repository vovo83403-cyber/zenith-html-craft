import { industries } from "@/data/data";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const IndustriesWeServe = () => {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeader title="Industries We Serve" subtitle="We build solutions across diverse sectors" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 max-w-3xl mx-auto">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <ind.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-foreground">{ind.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
