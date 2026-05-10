import { MessageSquare, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const luxuryEase = [0.22, 1, 0.36, 1] as const;

export function Services() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const childVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: luxuryEase } },
  };

  return (
    <motion.section
      id="services"
      className="relative min-h-screen flex flex-col bg-[#020817] -mt-px overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
      variants={sectionVariants}
    >
      <div className="absolute inset-0 bg-[#020817]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 65% 50%, rgba(29,78,216,0.18) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 40% at 70% 40%, rgba(59,130,246,0.12) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "120px 80px",
        }}
      />

      <motion.header
        className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6"
        variants={childVariants}
      >
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 300 300" className="w-5 h-5" aria-hidden="true">
            <path
              d="M150 5 Q165 140 295 150 Q165 160 150 295 Q135 160 5 150 Q135 140 150 5"
              fill="white"
            />
          </svg>
          <span className="text-sm font-medium tracking-wide text-white">Nova Dania</span>
        </div>
        <span className="text-sm text-white/50">02</span>
      </motion.header>

      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto w-full">
          <motion.h2
            className="font-serif font-medium text-4xl md:text-5xl lg:text-7xl text-center mb-16 tracking-tight text-white"
            variants={childVariants}
          >
            To måder at arbejde sammen på
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 gap-6 lg:gap-8"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
            }}
          >
            {[
              {
                icon: MessageSquare,
                title: "Gratis rådgivning",
                desc: "Få en uafhængig sparringspartner, der hjælper jer med at vurdere tilbud, sammenligne muligheder og træffe bedre beslutninger – helt uden omkostninger.",
              },
              {
                icon: Sparkles,
                title: "Komplet kampagnehåndtering",
                desc: "Vi repræsenterer jer hele vejen – fra behovsafklaring og valg af samarbejder til forhandling og eksekvering. I får én samlet løsning med bedre overblik, bedre vilkår og minimal administration.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-8 lg:p-10 text-center transition-all duration-700 hover:border-white/30 hover:shadow-[inset_0_0_80px_rgba(29,78,216,0.18),0_0_60px_rgba(29,78,216,0.10)]"
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: luxuryEase } },
                }}
                whileHover={{ y: -8, transition: { duration: 0.4, ease: luxuryEase } }}
              >
                <div className="pointer-events-none absolute -inset-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-blue-600/20 blur-[100px]" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                  <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-blue-600/20 blur-[100px]" />
                </div>
                <div className="absolute inset-[1px] rounded-[31px] bg-gradient-to-b from-white/[0.05] to-transparent pointer-events-none" />
                <div className="relative flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shadow-[0_0_30px_rgba(59,130,246,0.25)]">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="font-serif text-2xl lg:text-3xl mb-4 text-white">{title}</h3>
                  <p className="text-white/60 leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
