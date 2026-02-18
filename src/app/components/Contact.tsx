import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "carlosartjosefra@gmail.com",
      href: "mailto:carlosartjosefra@gmail.com",
    },
    {
      icon: Phone,
      title: "Teléfono",
      value: "+52 (272) 230-3746",
      href: "tel:+522722303746",
    },
    {
      icon: MapPin,
      title: "Ubicación",
      value: "Veracruz, México",
    },
  ];

  return (
    <section id="contacto" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl mb-4">Contáctame</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él.
              No dudes en contactarme por cualquiera de estos medios.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <info.icon className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-sm text-slate-500 mb-2">
                      {info.title}
                    </h3>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-slate-900 hover:text-blue-600 transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-slate-900">{info.value}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}