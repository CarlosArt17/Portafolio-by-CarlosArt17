
# Portafolio

Este es un proyecto de portafolio personal desarrollado en React, diseñado inicialmente en Figma y posteriormente implementado en código. El proyecto representa un sitio web moderno y responsivo para mostrar información personal, proyectos, educación y contacto.

## Propósito

El propósito de este portafolio es servir como una plataforma digital para presentar el trabajo, habilidades y experiencia de un desarrollador o profesional. Incluye secciones clave como una introducción hero, información sobre el perfil, proyectos destacados, formación académica, información de contacto y un pie de página.

## Funcionamiento

La aplicación es una Single Page Application (SPA) construida con React y Vite. Utiliza componentes modulares para cada sección del sitio, con un diseño responsivo que se adapta a diferentes dispositivos. Las animaciones y transiciones están manejadas por bibliotecas como Motion, y el estilo se basa en Tailwind CSS con componentes de UI reutilizables de shadcn/ui.

### Estructura del Código

- **src/app/App.tsx**: Componente principal que renderiza todas las secciones del portafolio.
- **src/app/components/**: Carpeta con componentes individuales:
  - `Navigation.tsx`: Barra de navegación.
  - `Hero.tsx`: Sección de introducción principal.
  - `About.tsx`: Información personal.
  - `Projects.tsx`: Galería de proyectos.
  - `Education.tsx`: Formación académica.
  - `Contact.tsx`: Formulario de contacto.
  - `Footer.tsx`: Pie de página.
  - `ui/`: Componentes de UI reutilizables (botones, tarjetas, etc.).
- **src/assets/**: Archivos estáticos como estilos CSS.
- **public/**: Archivos públicos, incluyendo el favicon.
- **index.html**: Punto de entrada HTML.

## Tecnologías Utilizadas

- **React**: Biblioteca para construir la interfaz de usuario.
- **Vite**: Herramienta de construcción rápida para desarrollo.
- **TypeScript**: Superset de JavaScript para tipado estático.
- **Tailwind CSS**: Framework de CSS utilitario para estilos.
- **shadcn/ui**: Biblioteca de componentes UI accesibles.
- **Material-UI Icons**: Conjunto de iconos.
- **Motion**: Biblioteca para animaciones.
- **React Router**: Para navegación (aunque en este caso es una SPA simple).
- **Otras dependencias**: Incluyen bibliotecas para formularios, carruseles, gráficos, etc.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd Portafolio
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

## Uso

Para ejecutar el servidor de desarrollo:
```bash
npm run dev
```

Esto iniciará el servidor en `http://localhost:5173` (o el puerto configurado por Vite).

Para construir la versión de producción:
```bash
npm run build
```

Los archivos construidos estarán en la carpeta `dist/`.

## Características

- **Diseño Responsivo**: Se adapta a móviles, tablets y desktops.
- **Animaciones Suaves**: Transiciones y efectos visuales con Motion.
- **Componentes Reutilizables**: UI consistente con shadcn/ui.
- **Favicon Personalizado**: Ícono SVG agregado para la pestaña del navegador.
- **Formulario de Contacto**: Para interacciones con visitantes.
- **Galería de Proyectos**: Muestra trabajos destacados.

## Contribución

Si deseas contribuir, por favor abre un issue o envía un pull request. Asegúrate de seguir las mejores prácticas de código y mantener la consistencia con el diseño original de Figma.

## Licencia

Este proyecto es privado y está destinado para uso personal. Consulta el archivo de licencias si es necesario.
  