import { ProjectCard } from "./ProjectCard";
import { motion } from "motion/react";
import vidaRosaImage from "@/assets/VidaRosaNetwork.png";
import appVidaRosaImage from "@/assets/VidaRosaApp.png";
import inventorySystemImage from "@/assets/SistemaGestion.png";
import dashboardImage from "@/assets/DashboardAnalitico.png";

export function Projects() {
  const projects = [
    {
      title: "App Vida Rosa",
      description:
        "Aplicación móvil para la difusión de información y recursos sobre el cáncer de mama. Permite recopilar datos de usuarios mediante formularios de evaluación de factores de riesgo y ofrece funciones como un calendario de autoexploración, un juego tipo trivia y un reproductor de videos informativos al estilo TikTok por mencionar las mas destacables.",
      image: appVidaRosaImage,
      tags: ["Figma", "Flutter"],
      githubUrl: "https://github.com",
      liveUrl: "https://drive.google.com/file/d/1PtVjTp1g3DpGHON51ww6y41MGfWNi3P2/view?usp=drivesdk",
      imageContain: true,
    },
    {
      title: "Vida Rosa Network",
      description:
        "Sistema de microservicios en Python con Flask, utilizando Nginx como proxy inverso para gestionar la redirección de peticiones y certificados SSL. Está orquestado en Docker mediante Docker Compose y desplegado en un VPS de IONOS, con un workflow de GitHub para actualizaciones automatizadas.",
      image: vidaRosaImage,
      tags: ["Python", "Flask", "NGINX", "Postgres", "Docker", "GitHub", "IONOS"],
      githubUrl: "https://github.com",
      liveUrl: "https://ejemplo.com",
      imageContain: true,
    },
    {
      title: "Sistema de Gestión de Inventario",
      description:
        "Aplicación web para la gestión de de inventarios, productos y control de stock en tiempo real",
      image: inventorySystemImage,
      tags: ["Angular", "Java", "Spring Boot", "SQL Server", "Docker"],
      githubUrl: "https://github.com",
      imageContain: true,
    },
    {
      title: "Dashboard Analítico",
      description:
        "Dashboard interactivo para visualización de datos empresariales con gráficos dinámicos y KPIs personalizables.",
      image: dashboardImage,
      tags: ["React", "D3.js", "Express", "MongoDB"],
      githubUrl: "https://github.com",
      liveUrl: "https://ejemplo.com",
      imageContain: true,
    },
  ];

  return (
    <section id="proyectos" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl mb-4">Mis Proyectos</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Una selección de proyectos que he desarrollado, desde aplicaciones
              web hasta aplicaciones moviles y sistemas de gestión.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}