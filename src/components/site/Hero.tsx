import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const luxuryEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };
  const lineVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: luxuryEase } },
  };
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: luxuryEase } },
  };

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden bg-[#020817]"
      style={{
        maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/60 via-[#0a1628]/30 to-[#020817]" />

      <motion.div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.25) 0%, rgba(29,78,216,0.08) 40%, transparent 70%)",
          filter: "blur(80px)",
          willChange: "opacity",
        }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-1/4 right-1/4 w-[800px] h-[800px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.4) 0%, rgba(59,130,246,0.1) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(2,8,23,0.9) 0%, rgba(2,8,23,0.6) 40%, transparent 70%)",
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 50%)",
          filter: "blur(100px)",
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] bg-white rounded-full"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 29) % 100}%`,
              opacity: ((i * 17) % 50) / 100 + 0.2,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: ((i * 13) % 30) / 10 + 2,
              repeat: Infinity,
              delay: ((i * 7) % 20) / 10,
            }}
          />
        ))}
      </div>


      <motion.header
        className="relative z-10 flex items-center justify-between px-8 md:px-16 py-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: luxuryEase }}
      >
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
      </motion.header>

      <motion.div
        className="relative z-10 flex-1 flex items-center px-8 md:px-16"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="grid lg:grid-cols-2 gap-8 w-full max-w-7xl mx-auto">
          <div className="flex flex-col justify-center space-y-6">
            <motion.h1
              className="font-serif font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span className="block text-white" variants={lineVariants}>
                De andre arbejder
              </motion.span>
              <motion.span className="block text-white" variants={lineVariants}>
                for influencere.
              </motion.span>
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300"
                variants={lineVariants}
              >
                Vi arbejder for jer –
              </motion.span>
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300"
                variants={lineVariants}
              >
                med fuld gennemsigtighed.
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-white/50 text-sm"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 1.1, duration: 0.8, ease: luxuryEase }}
            >
              Bedre samarbejder. Bedre vilkår. Mindre besvær.
            </motion.p>

            <motion.div
              className="pt-2"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 1.3, duration: 0.8, ease: luxuryEase }}
            >
              <a
                href="#services"
                className="group inline-flex items-center gap-3 px-8 py-4 border border-white/20 rounded-lg text-sm text-white/80 hover:border-blue-400/50 hover:text-blue-300 transition-all duration-300 backdrop-blur-sm"
              >
                <span>Oplev hvordan influencer marketing burde fungere</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
            </motion.div>
          </div>

          <div className="flex items-center justify-end lg:pr-8">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5, ease: luxuryEase }}
            >
              <div
                className="absolute inset-0 scale-[3] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(59,130,246,0.5) 0%, rgba(59,130,246,0.2) 25%, transparent 65%)",
                }}
              />
              <motion.div
                className="absolute inset-0 scale-[3]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(59,130,246,0.6) 0%, rgba(59,130,246,0.2) 30%, transparent 65%)",
                  filter: "blur(80px)",
                }}
                animate={{ scale: [3, 3.3, 3], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 1, 0, -1, 0] }}
                transition={{
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                }}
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
                      <feGaussianBlur stdDeviation="12" result="blur3" />
                      <feMerge>
                        <feMergeNode in="blur3" />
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
                  <motion.path
                    d="M150 5 Q152 148 295 150 Q152 152 150 295 Q148 152 5 150 Q148 148 150 5"
                    fill="url(#starGradient)"
                    filter="url(#starGlow)"
                    animate={{ opacity: [0.85, 1, 0.85], scale: [1, 1.02, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 text-white/50"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.8, ease: luxuryEase }}
      >
        <span className="text-sm">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
