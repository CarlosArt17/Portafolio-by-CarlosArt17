import { GraduationCap, Award, BookOpen } from "lucide-react";
import { motion } from "motion/react";

export function Education() {
  const education = [
    {
      degree: "Licenciatura en Ingenieria de Software",
      institution: "Universidad Veracruzana",
      period: "2020 - 2024",
      description: "Especialización en creacion y desarrollo de Software",
    },
    // Agrega más títulos académicos aquí
  ];

  const certifications = [
    {
      title: "React Developer Certification",
      issuer: "Meta",
      date: "2025",
      description: "Certificación profesional en desarrollo con React",
    },
    {
      title: "JavaScript Advanced",
      issuer: "Udemy",
      date: "2024",
      description: "Curso avanzado de JavaScript moderno",
    },
    {
      title: "Node.js Backend Development",
      issuer: "Coursera",
      date: "2025",
      description: "Desarrollo de aplicaciones backend con Node.js",
    },
    // Agrega más certificaciones aquí
  ];

  const courses = [
    {
      title: "Full Stack Web Development",
      platform: "Platzi",
      duration: "120 horas",
    },
    {
      title: "Cloud Computing con AWS",
      platform: "Udemy",
      duration: "80 horas",
    },
    {
      title: "TypeScript desde cero",
      platform: "Udemy",
      duration: "40 horas",
    },
    {
      title: "Docker Deep Dive",
      platform: "Udemy",
      duration: "20 horas",
    },
    {
      title: "Oracle: Administración de Base de Datos",
      platform: "Udemy",
      duration: "23 horas",
    },
    {
      title: "Universidad Java",
      platform: "Udemy",
      duration: "150 horas",
    },
    // Agrega más cursos aquí
  ];

  return (
    <section id="educacion" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl mb-4">Educación y Formación</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Mi trayectoria académica y desarrollo profesional continuo
            </p>
          </div>

          {/* Grado Académico */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-white" size={24} />
              </div>
              <h2 className="text-3xl">Formación Académica</h2>
            </div>
            <div className="grid gap-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl mb-2">{edu.degree}</h3>
                      <p className="text-lg text-slate-600">{edu.institution}</p>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {edu.period}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-600">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certificaciones */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Award className="text-white" size={24} />
              </div>
              <h2 className="text-3xl">Certificaciones</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="text-purple-600" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl mb-1">{cert.title}</h3>
                      <p className="text-sm text-slate-600 mb-2">
                        {cert.issuer} • {cert.date}
                      </p>
                      <p className="text-sm text-slate-500">{cert.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Cursos */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-lg flex items-center justify-center">
                <BookOpen className="text-white" size={24} />
              </div>
              <h2 className="text-3xl">Cursos Destacados</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {courses.map((course, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="text-indigo-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg mb-1">{course.title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>{course.platform}</span>
                    <span className="px-2 py-1 bg-slate-100 rounded text-xs">
                      {course.duration}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
