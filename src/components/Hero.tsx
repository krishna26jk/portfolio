import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { cn } from '../lib/utils';


export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="section-padding grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/50 border border-slate-300 text-sm font-medium text-slate-700 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Final Year CS Student
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Machine Learning Engineer & <span className="text-gradient">Full-Stack Architect</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-xl">
            I build intelligent systems using machine learning and deploy them as real-world applications. Bridging the gap between data science and production-ready software.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-900 text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 shadow-lg shadow-slate-900/20"
            >
              View Projects <ArrowRight className="w-5 h-5" />
            </motion.button>
            <div className="flex gap-4 items-center">
              {[
                { icon: Github, href: 'https://github.com/krishna26jk' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/jaya-krishna-m-77747b297' },
                { icon: Mail, href: 'mailto:mjkrish26@gmail.com' }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -3, color: '#0ea5e9' }}
                  className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 shadow-sm"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 w-full aspect-square max-w-lg mx-auto rounded-3xl overflow-hidden shadow-2xl rotate-4 transition-transform hover:rotate-0 duration-500">
            <img
              src="/assets/images/jk.png"
              alt="Candidate Profile"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-2 border-dashed border-primary/30 rounded-full animate-[spin_20s_linear_infinite]" />
        </motion.div>
      </div>
    </section>
  );
}
