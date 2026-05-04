import { motion } from 'motion/react';
import { SKILLS } from '../constants';

export default function Skills() {
  return (
    <section className="section-padding">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Technical Skills</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          A focused overview of my core competencies in Machine Learning and Software Engineering.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center group"
          >
            <div className="text-slate-900 font-bold mb-2 group-hover:text-primary transition-colors">{skill.name}</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-4">{skill.category}</div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-full bg-primary"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
