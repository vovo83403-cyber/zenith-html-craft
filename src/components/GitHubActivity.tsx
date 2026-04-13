import { github } from "@/data/data";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Github, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const GitHubActivity = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-card">
      <div className="container">
        <SectionHeader
          title={t("GitHub Activity", "গিটহাব কার্যকলাপ")}
          subtitle={t(
            "Our founder's open-source contributions and development activity",
            "আমাদের প্রতিষ্ঠাতার ওপেন-সোর্স অবদান এবং ডেভেলপমেন্ট কার্যকলাপ"
          )}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 space-y-6"
        >
          {/* Contribution Heatmap */}
          <div className="rounded-xl overflow-hidden border border-border bg-background p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Github className="w-4 h-4 text-primary" />
              {t("Contribution Heatmap", "কন্ট্রিবিউশন হিটম্যাপ")}
            </h3>
            <div className="overflow-x-auto">
              <img
                src={`https://ghchart.rshah.org/6C63FF/${github.username}`}
                alt="GitHub Contribution Heatmap"
                className="w-full min-w-[700px] rounded-lg"
                loading="lazy"
              />
            </div>
          </div>

          {/* Activity Graph */}
          <div className="rounded-xl overflow-hidden border border-border bg-background p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">
              {t("Activity Graph", "অ্যাক্টিভিটি গ্রাফ")}
            </h3>
            <div className="overflow-x-auto">
              <img
                src={github.contributionGraphUrl}
                alt="GitHub Activity Graph"
                className="w-full min-w-[600px] rounded-lg"
                loading="lazy"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-xl overflow-hidden border border-border bg-background p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">
              {t("Profile Stats", "প্রোফাইল পরিসংখ্যান")}
            </h3>
            <div className="overflow-x-auto">
              <img
                src={github.statsUrl}
                alt="GitHub Stats"
                className="w-full min-w-[600px] rounded-lg"
                loading="lazy"
              />
            </div>
          </div>

          <div className="text-center">
            <a
              href={github.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:border-primary/30 hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              {t("View GitHub Profile", "গিটহাব প্রোফাইল দেখুন")}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubActivity;
