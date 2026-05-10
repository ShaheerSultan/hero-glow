import { Users, Globe, Layers, Shield } from "lucide-react";
import { motion } from "framer-motion";

const luxuryEase = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    icon: Users,
    title: "Vi repræsenterer jer – og forhandler i jeres interesse",
    description: "Bedre vilkår, bedre priser og bedre samarbejder.",
  },
  {
    icon: Globe,
    title: "Vi giver jer adgang til hele markedet",
    description: "Alle bureauer. Alle muligheder. Ingen begrænsninger.",
  },
  {
    icon: Layers,
    title: "Vi skaber struktur og overblik",
    description: "Vi håndterer processen, så I kan fokusere på jeres forretning.",
  },
  {
    icon: Shield,
    title: "Fuld gennemsigtighed – hele vejen",
    description: "I har fuld indsigt i priser, muligheder og beslutninger.",
  },
];

export function Features() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 1, ease: luxuryEase, staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };
  const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: luxuryEase } },
  };

  return (
    <motion.section
      className="relative min-h-screen flex flex-col justify-center bg-[#020817] overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(29,78,216,0.07)_0%,transparent_58%)]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 40% at 70% 40%, rgba(59,130,246,0.12) 0%, transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "120px 80px",
        }}
      />

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="absolute left-1/2 top-1/2 w-px h-[600px] -translate-x-1/2 -translate-y-1/2 origin-center"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(148,196,255,0.15) 15%, rgba(148,196,255,0.55) 40%, white 50%, rgba(148,196,255,0.55) 60%, rgba(148,196,255,0.15) 85%, transparent 100%)",
          }}
          initial={{ scaleY: 0, opacity: 0 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
          transition={{ duration: 1.4, ease: luxuryEase, delay: 0.2 }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-px w-[900px] -translate-x-1/2 -translate-y-1/2 origin-center"
          style={{
            background:
              "linear-gradient(to right, transparent 0%, rgba(148,196,255,0.15) 15%, rgba(148,196,255,0.55) 40%, white 50%, rgba(148,196,255,0.55) 60%, rgba(148,196,255,0.15) 85%, transparent 100%)",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
          transition={{ duration: 1.4, ease: luxuryEase, delay: 0.2 }}
        />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
        <div
          className="absolute rounded-full blur-[90px]"
          style={{
            width: 500,
            height: 500,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(29,78,216,0.32) 0%, rgba(29,78,216,0.10) 35%, transparent 58%)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          style={{ filter: "blur(1px)", boxShadow: "0 0 6px 2px rgba(200,225,255,0.9)" }}
        />
      </div>

      <motion.header
        className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-6"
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
        <span className="text-sm text-white/50">03</span>
      </motion.header>

      {/* Mobile-only background star */}
      <div className="md:hidden pointer-events-none absolute inset-0 z-0 overflow-hidden flex items-center justify-center">
        <div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.18) 0%, rgba(29,78,216,0.06) 40%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        <svg viewBox="0 0 300 300" className="relative w-40 h-40 opacity-30" aria-hidden="true">
          <path
            d="M150 5 Q152 148 295 150 Q152 152 150 295 Q148 152 5 150 Q148 148 150 5"
            fill="white"
          />
        </svg>
      </div>

      <div className="relative z-40 flex items-center px-6 md:px-12 lg:px-20 py-24 md:py-24">
        <motion.div className="max-w-5xl mx-auto w-full" variants={childVariants}>
          <div className="flex flex-col md:grid md:grid-cols-2 gap-x-16 gap-y-16 md:gap-y-12 lg:gap-y-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="relative flex gap-5 group"
                variants={childVariants}
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <div
                    className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(29,78,216,0.18) 0%, rgba(29,78,216,0.06) 40%, transparent 68%)",
                    }}
                  />
                </div>

                <motion.div
                  className="relative flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4, ease: luxuryEase }}
                >
                  <feature.icon
                    className="w-5 h-5 text-blue-400"
                    strokeWidth={1.2}
                  />
                </motion.div>
                <div className="relative">
                  <h3 className="font-medium text-lg text-white mb-2 group-hover:text-blue-300 transition-colors duration-500">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
