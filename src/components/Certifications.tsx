import { motion } from "framer-motion";
import { certifications } from "../data/portfolio";
import { Award, BadgeCheck, ExternalLink, Sparkles } from "lucide-react";

export function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-400/10 border border-teal-400/20 text-teal-300 text-sm font-semibold mb-5">
            <Sparkles className="w-4 h-4" />
            Credentials & Milestones
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Certifications & <span className="text-gradient">Internships</span>
          </h2>
          <p className="text-slate-400 mt-5 leading-relaxed">
            A collection of certifications and hands-on experiences that support my growth as a Python backend developer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.title + index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group relative"
            >
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-teal-400/50 via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full rounded-3xl border border-slate-800 bg-slate-900/90 p-3 shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:border-teal-400/40 group-hover:shadow-teal-500/10">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 border border-slate-700/70">
                  {cert.image ? (
                    cert.image.endsWith(".pdf") ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-indigo-950 text-slate-300 p-6 text-center">
                        <Award className="w-14 h-14 mb-4 text-teal-300" />
                        <span className="text-sm font-bold">{cert.title}</span>
                        <span className="text-xs mt-2 text-slate-400">PDF certificate</span>
                      </div>
                    ) : (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-contain bg-white transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-800">
                      <Award className="w-12 h-12 text-slate-500" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    {cert.image && (
                      <a
                        href={cert.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8FAFC] text-[#0B0F19] text-sm font-bold shadow-xl translate-y-3 group-hover:translate-y-0 transition-transform duration-300 hover:bg-[#D1FAE5]"
                      >
                        View certificate
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-slate-950/80 border border-white/15 text-teal-300 text-xs font-bold flex items-center justify-center backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="px-3 pt-5 pb-3">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 p-2 rounded-xl bg-teal-400/10 text-teal-300">
                      <BadgeCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold leading-snug group-hover:text-teal-300 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mt-2">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
