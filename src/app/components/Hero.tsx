import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 64;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1714929818826-583ce7c11422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGlsbHVzdHJhdGlvbiUyMGNhcnRvb258ZW58MXx8fHwxNzcwOTQyMzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Programming background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50/95 via-slate-100/90 to-slate-50/95 backdrop-blur-sm"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-4">
            Soy <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Carlos Arturo José Fragoso</span>
          </h1>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-slate-700">
            Ingeniero de Software
          </h2>

          <p className="text-xl sm:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto">
            Creo experiencias digitales modernas y funcionales. 
            Especializado en React, Node.js y tecnologías web de vanguardia.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => scrollToSection("proyectos")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow"
            >
              Ver Proyectos <ArrowRight size={20} />
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-lg border-2 border-slate-200 hover:border-blue-600 transition-colors"
            >
              Contáctame
            </button>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/CarlosArt17"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
            >
              <Github size={24} className="text-slate-900" />
            </a>
            <a
              href="https://linkedin.com/CarlosArt17"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
            >
              <Linkedin size={24} className="text-blue-600" />
            </a>
            <a
              href="mailto:contacto@ejemplo.com"
              className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all"
            >
              <Mail size={24} className="text-purple-600" />
            </a>
          </div>
        </motion.div>

        {/* Animated background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"
          />
        </div>
      </div>
    </section>
  );
}
