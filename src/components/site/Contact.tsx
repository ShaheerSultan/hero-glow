import { useState } from "react";
import { User, Mail, Phone, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const luxuryEase = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: luxuryEase, staggerChildren: 0.2 },
    },
  };
  const childVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: luxuryEase } },
  };
  const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };
  const inputVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: luxuryEase } },
  };

  const inputClass =
    "w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-blue-400/60 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] transition-all duration-500 hover:border-white/20";

  return (
    <motion.section
      className="relative min-h-screen flex flex-col bg-[#020817] overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
      variants={sectionVariants}
    >
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.25) 0%, rgba(59,130,246,0.08) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <motion.header
        className="relative flex items-center justify-end px-6 md:px-12 py-6"
        variants={childVariants}
      >
        <span className="text-sm text-white/50">04</span>
      </motion.header>

      <div className="relative flex-1 flex items-center justify-center px-6 md:px-12 lg:px-20 py-16">
        <div className="w-full max-w-xl">
          <motion.h2
            className="font-serif italic font-medium text-4xl md:text-5xl lg:text-6xl mb-4 tracking-tight text-white text-center"
            variants={childVariants}
          >
            Lad os gennemgå jeres muligheder.
          </motion.h2>
          <motion.p
            className="text-white/60 mb-10 text-center"
            variants={childVariants}
          >
            Udfyld formularen – vi vender tilbage med et konkret overblik over jeres muligheder.
          </motion.p>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4"
            variants={formContainerVariants}
          >
            <motion.div className="relative" variants={inputVariants}>
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Navn*"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
              />
            </motion.div>

            <motion.div className="relative" variants={inputVariants}>
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="email"
                placeholder="Email*"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={inputClass}
              />
            </motion.div>

            <motion.div className="relative" variants={inputVariants}>
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="tel"
                placeholder="Telefon"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={inputClass}
              />
            </motion.div>

            <motion.div className="relative" variants={inputVariants}>
              <MessageSquare className="absolute left-4 top-5 w-5 h-5 text-white/40" />
              <textarea
                placeholder="Meddelelse*"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </motion.div>

            <motion.button
              type="submit"
              className="group w-full flex items-center justify-center gap-2 py-4 bg-blue-500 hover:bg-blue-400 text-white font-medium rounded-xl shadow-[0_10px_40px_-10px_rgba(59,130,246,0.6)] transition-all duration-500"
              variants={inputVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.3, ease: luxuryEase } }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Send forespørgsel</span>
              <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </motion.button>
          </motion.form>

          <motion.p
            className="text-center text-white/50 text-sm mt-6"
            variants={childVariants}
          >
            Vi vender tilbage inden for 24 timer
          </motion.p>
        </div>
      </div>
    </motion.section>
  );
}
