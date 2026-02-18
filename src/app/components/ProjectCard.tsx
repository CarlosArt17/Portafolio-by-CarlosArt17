import { ExternalLink, Github } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  index: number;
  imageContain?: boolean;
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  githubUrl,
  liveUrl,
  index,
  imageContain = false,
}: ProjectCardProps) {
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
      >
        <div
          className="relative overflow-hidden aspect-video bg-slate-100 cursor-pointer"
          onClick={() => setIsImageExpanded(true)}
        >
          <ImageWithFallback
            src={image}
            alt={title}
            className={`w-full h-full ${imageContain ? 'object-contain' : 'object-cover'} group-hover:scale-105 transition-transform duration-300`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="absolute bottom-4 right-4 flex gap-2">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-full hover:bg-slate-100 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github size={20} className="text-slate-900" />
                </a>
              )}
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-full hover:bg-slate-100 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={20} className="text-slate-900" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl mb-2">{title}</h3>
          <p className="text-slate-600 mb-4 text-justify">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Modal para imagen expandida */}
      {isImageExpanded && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setIsImageExpanded(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-6xl max-h-[90vh] w-full"
          >
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}