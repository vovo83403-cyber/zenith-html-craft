import { process as processSteps } from "@/data/data";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const HowWeWork = () => {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeader title="How We Work" subtitle="Our proven 4-step process ensures quality delivery every time" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center p-6 rounded-xl bg-card border border-border shadow-card"
            >
              <div className="w-10 h-10 rounded-full gradient-primary text-primary-foreground font-heading font-bold flex items-center justify-center mx-auto mb-4 text-sm">
                {step.step}
              </div>
              <step.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-heading font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
