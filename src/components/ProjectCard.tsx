import { motion } from 'motion/react';
import { Project } from '../types';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group glass rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full"
    >
      <div className="relative overflow-hidden aspect-video">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-contain bg-slate-100/50 group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
          <div className="flex gap-3">
            {project.github && (
              <a href={project.github} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-slate-900 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            )}
            <a href={project.link || "#"} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-slate-900 transition-colors">
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur shadow-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary">
          {project.category}
        </div>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold group-hover:text-primary transition-colors flex items-center gap-1">
            {project.title} <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 group-hover:translate-y-0" />
          </h3>
        </div>
        
        <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
          {project.description}
        </p>

        {project.metrics && (
          <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-y border-slate-100">
            {project.metrics.map((metric, i) => (
              <div key={metric.label}>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{metric.label}</p>
                <p className="text-lg font-display font-bold text-slate-800">{metric.value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-wrap gap-1">
            {project.tags.slice(0, 2).map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold uppercase">
                {tag}
              </span>
            ))}
          </div>
          {project.github && (
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" /> Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
