import { Code2, Palette, Rocket, Users } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  const skills = [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Angular"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Java", "Python"],
    },
    {
      category: "Herramientas",
      items: ["Git", "Docker", "AWS", "Figma", "Metodologias agiles", "DevOps"],
    },
  ];

  const values = [
    {
      icon: Code2,
      title: "Código Limpio",
      description: "Escribo código mantenible, escalable y bien documentado.",
    },
    {
      icon: Palette,
      title: "Diseño UI/UX",
      description: "Creo interfaces intuitivas con atención al detalle.",
    },
    {
      icon: Rocket,
      title: "Innovación",
      description: "Siempre explorando nuevas tecnologías y mejores prácticas.",
    },
    {
      icon: Users,
      title: "Colaboración",
      description: "Trabajo efectivamente en equipo y comunico ideas claramente.",
    },
  ];

  return (
    <section id="sobre-mi" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl mb-8 text-center">Sobre Mí</h1>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl mb-6 flex items-center justify-center">
                  <span className="text-8xl">💻</span>
                </div>
                <h2 className="text-2xl mb-4">Desarrollador Apasionado</h2>
                <p className="text-slate-600 leading-relaxed">
                  Soy un desarrollador full stack con más de 3 años de experiencia 
                  creando aplicaciones web modernas. Me especializo en construir 
                  productos digitales que no solo funcionan perfectamente, sino 
                  que también ofrecen experiencias excepcionales a los usuarios.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl mb-6">Habilidades Técnicas</h2>
              {skills.map((skillGroup, index) => (
                <motion.div
                  key={skillGroup.category}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <h3 className="text-lg mb-3 text-blue-600">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <h2 className="text-3xl mb-12 text-center">Valores Profesionales</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg mb-2">{value.title}</h3>
                <p className="text-slate-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}