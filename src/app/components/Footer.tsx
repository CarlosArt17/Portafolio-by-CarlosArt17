export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-400">
          © {new Date().getFullYear()} Portafolio by CarlosArt17. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
