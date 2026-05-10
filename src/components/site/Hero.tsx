import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const luxuryEase = [0.22, 1, 0.36, 1] as const;

const heroContainer = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: luxuryEase } },
};

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden bg-[#020817]"
      style={{
        maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
      }}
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

      <header className="relative z-10 flex items-center justify-between px-8 md:px-16 py-8">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 300 300" className="w-4 h-4" aria-hidden="true">
            <path
              d="M150 5 Q165 140 295 150 Q165 160 150 295 Q135 160 5 150 Q135 140 150 5"
              fill="white"
            />
          </svg>
          <span className="text-sm font-medium tracking-wider text-white uppercase">
            Nova Dania
          </span>
        </div>
        <span className="text-sm text-white/50">01</span>
      </header>

      <motion.div
        className="relative z-10 flex-1 flex items-center px-8 md:px-16"
        variants={heroContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-2 gap-8 w-full max-w-7xl mx-auto">
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="font-serif font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-relaxed md:leading-[1.1] tracking-tight">
              <motion.span className="block text-white" variants={heroItem}>De andre arbejder</motion.span>
              <motion.span className="block text-white" variants={heroItem}>for influencere.</motion.span>
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300"
                variants={heroItem}
              >
                Vi arbejder for jer –
              </motion.span>
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300"
                variants={heroItem}
              >
                med fuld gennemsigtighed.
              </motion.span>
            </h1>

            <motion.p className="text-white/50 text-sm" variants={heroItem}>
              Bedre samarbejder. Bedre vilkår. Mindre besvær.
            </motion.p>

            <motion.div className="pt-2" variants={heroItem}>
              <a
                href="#services"
                className="group inline-flex items-center gap-3 px-8 py-4 border border-white/20 rounded-lg text-sm text-white/80 hover:border-blue-400/50 hover:text-blue-300 hover:bg-white/[0.03] transition-colors duration-500 backdrop-blur-sm"
              >
                <span>Oplev hvordan influencer marketing burde fungere</span>
                <span className="group-hover:translate-x-1 transition-transform duration-500">
                  →
                </span>
              </a>
            </motion.div>
          </div>

          <motion.div className="flex items-center justify-end lg:pr-8" variants={heroItem}>
            <div className="relative">
              <div
                className="absolute inset-0 scale-[2.5]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(59,130,246,0.35) 0%, rgba(29,78,216,0.1) 40%, transparent 65%)",
                  filter: "blur(50px)",
                }}
              />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ willChange: "transform" }}
              >
                <svg
                  viewBox="0 0 300 300"
                  className="relative w-56 h-56 md:w-72 md:h-72 lg:w-[360px] lg:h-[360px]"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="starGlow" x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur stdDeviation="4" result="blur1" />
                      <feGaussianBlur stdDeviation="8" result="blur2" />
                      <feMerge>
                        <feMergeNode in="blur2" />
                        <feMergeNode in="blur1" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <radialGradient id="starGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="white" />
                      <stop offset="60%" stopColor="white" />
                      <stop offset="85%" stopColor="#93c5fd" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M150 5 Q152 148 295 150 Q152 152 150 295 Q148 152 5 150 Q148 148 150 5"
                    fill="url(#starGradient)"
                    filter="url(#starGlow)"
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 text-white/50">
        <span className="text-sm">Scroll</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
}
