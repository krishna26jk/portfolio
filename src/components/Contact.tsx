import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, FileText } from 'lucide-react';

export default function Contact() {
  const email = "mjkrish26@gmail.com";
  const github = "https://github.com/krishna26jk";
  const linkedin = "https://www.linkedin.com/in/jaya-krishna-m-77747b297";

  return (
    <footer id="contact" className="bg-slate-900 border-t border-white/5 py-20 px-6 mt-20 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
        <div className="flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's build something <span className="text-primary italic">intelligent</span>.</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl">
            I'm currently looking for ML Engineer and Full-Stack roles. Reach out to discuss research, projects, or opportunities.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 mb-12 w-full max-w-3xl">
            {[
              { icon: Mail, label: 'Email', value: email, href: `mailto:${email}` },
              { icon: Linkedin, label: 'LinkedIn', value: 'Jaya Krishna M', href: linkedin },
              { icon: Github, label: 'GitHub', value: 'krishna26jk', href: github }
            ].map(item => (
              <a 
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-4 group p-6 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-primary/10 hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.label}</p>
                  <p className="text-white group-hover:text-primary transition-colors text-sm truncate max-w-[150px]">{item.value}</p>
                </div>
              </a>
            ))}
          </div>

          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-4 rounded-full font-bold shadow-xl hover:bg-slate-100 transition-colors"
          >
            <FileText className="w-5 h-5" /> Download Resume (PDF)
          </motion.a>
        </div>

      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-slate-500 text-sm">
          © 2026 Jaya Krishna M. Portions designed with AI optimization.
        </div>
        <div className="flex gap-8 text-slate-500 text-sm">
          <a href={github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
