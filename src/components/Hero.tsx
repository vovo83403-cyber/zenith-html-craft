import { hero } from "@/data/data";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center py-16 overflow-hidden">
      {/* BG decorations */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for new projects
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              {hero.headline.split("Custom Web Applications").map((part, i) =>
                i === 0 ? (
                  <span key={i}>
                    {part}
                    <span className="text-gradient-primary">Custom Web Applications</span>
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              {hero.subtext}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-primary hover:opacity-90 transition-opacity">
                {hero.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#projects" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg border border-border bg-card text-foreground font-semibold hover:border-primary/30 transition-colors">
                <Play className="w-4 h-4" />
                {hero.ctaSecondary}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
