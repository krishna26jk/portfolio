import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, Code2, Github, BrainCircuit, Globe, Server, Activity } from 'lucide-react';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import BackgroundAnimation from './components/BackgroundAnimation';
import { PROJECTS } from './constants';
import { cn } from './lib/utils';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen selection:bg-primary/20 relative z-0 overflow-hidden">
      <BackgroundAnimation />
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6",
        isScrolled ? "py-4" : "py-8"
      )}>
        <div className={cn(
          "max-w-7xl mx-auto flex items-center justify-center transition-all px-8 py-4 rounded-full relative",
          isScrolled ? "glass shadow-lg" : "bg-transparent"
        )}>
          <div className="flex items-center gap-8 px-4">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-slate-900/10 hover:bg-slate-800 transition-colors hidden md:block text-center"
            >
              Resume
            </a>
          </div>

          <button 
            className="md:hidden absolute right-8 p-2 text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 md:hidden bg-white pt-32 px-10"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold text-slate-900 hover:text-primary"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg mt-4 text-center block"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Featured Projects Section */}
        <section id="projects" className="section-padding">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                <Code2 className="w-3 h-3" /> Machine Learning + Full-Stack
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
            </div>
            <p className="text-slate-500 max-w-md text-right hidden md:block text-sm">
              Engineering intelligent systems from scratch—training models and shipping production-ready code.
            </p>
          </div>

          <div className="space-y-12">
            {PROJECTS.map((project, i) => {
              const CategoryIcon = ({ category }: { category: string }) => {
                switch(category) {
                  case 'ML': return <BrainCircuit className="w-8 h-8 text-emerald-500" />;
                  case 'Web': return <Globe className="w-8 h-8 text-orange-500" />;
                  case 'Ongoing': return <Activity className="w-8 h-8 text-slate-500" />;
                  case 'Integrated': default: return <Server className="w-8 h-8 text-primary" />;
                }
              };

              return (
              <div key={project.id} className="lg:grid lg:grid-cols-2 gap-12 glass rounded-[3rem] overflow-hidden group min-h-[450px] lg:min-h-[550px]">
                <div className={`relative w-full h-full min-h-[300px] flex items-center justify-center p-4 lg:p-8 ${i % 2 === 0 ? 'order-1 lg:order-2 lg:pr-12' : 'order-1 lg:order-1 lg:pl-12'}`}>
                  <img src={project.image} alt={project.title} className={`w-auto max-w-full h-auto max-h-[300px] lg:max-h-[400px] object-contain rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] transition-transform duration-700 mx-auto ${project.imageClassName || 'group-hover:scale-[1.05]'}`} referrerPolicy="no-referrer" />
                  <div className={`absolute top-8 ${i % 2 === 0 ? 'right-8' : 'left-8'} bg-slate-900 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest z-10`}>
                    {i === 0 ? 'Primary Project' : project.category}
                  </div>
                </div>
                <div className={`p-10 lg:p-16 flex flex-col justify-center ${i % 2 === 0 ? 'order-2 lg:order-1' : 'order-2 lg:order-2'}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white border border-slate-100 rounded-2xl hidden md:block shadow-sm">
                      <CategoryIcon category={project.category} />
                    </div>
                    <h3 className="text-3xl font-bold">{project.title}</h3>
                  </div>
                  <p className="text-slate-600 text-lg mb-8 leading-relaxed">{project.description}</p>
                  
                  {project.metrics && (
                    <div className="flex flex-wrap gap-12 mb-10 pb-8 border-b border-slate-100">
                      {project.metrics.map(m => (
                        <div key={m.label}>
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">{m.label}</p>
                          <p className="text-3xl font-display font-bold text-primary">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4 items-center">
                    <a href={project.github} target="_blank" rel="noreferrer" className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-800 transition-all">
                      <Github className="w-5 h-5" /> Source Code
                    </a>
                    <div className="flex flex-wrap gap-2">
                       {project.tags.map(tag => (
                         <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase">{tag}</span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </section>

        {/* Integrated Systems Placeholder - Highlighting the "Unified" approach */}
        <section className="section-padding">
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-[4rem] p-12 md:p-20 flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 italic">"Why choose between a Data Scientist and a Developer when you can have both?"</h2>
            <p className="text-slate-600 max-w-2xl text-lg mb-10 leading-relaxed">
              My core philosophy: Machine Learning shouldn't live in a Jupyter Notebook. I build systems where modeling, deployment, and UI design are developed concurrently to ensure optimal user experience and model reliability.
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              <div className="flex flex-col items-center">
                <p className="text-4xl font-bold font-display text-primary">05+</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-2">Deployed Apps</p>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-4xl font-bold font-display text-secondary">95%</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-2">Avg. Accuracy</p>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-4xl font-bold font-display text-accent">3</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-2">Hackathon Wins</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <div id="skills">
          <Skills />
        </div>

        {/* Achievements Section */}
        <div id="achievements">
          <Achievements />
        </div>

        {/* Contact Section */}
        <div id="contact">
          <Contact />
        </div>
      </main>
    </div>
  );
}
