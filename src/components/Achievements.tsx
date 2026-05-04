import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../constants';
import { Trophy, Award, Zap } from 'lucide-react';

export default function Achievements() {
  return (
    <section className="section-padding">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Moments & Achievements</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Highlighting the milestones and recognitions from my journey.
        </p>
      </div>

      <div className="space-y-12">
        {ACHIEVEMENTS.map((achievement, i) => (
          <div
            key={i}
            className="lg:grid lg:grid-cols-2 gap-12 glass rounded-[3rem] overflow-hidden group min-h-[450px] lg:min-h-[550px]"
          >
            <div className={`relative w-full h-full min-h-[300px] flex items-center justify-center p-4 lg:p-8 ${i % 2 === 0 ? 'order-1 lg:order-2 lg:pr-12' : 'order-1 lg:order-1 lg:pl-12'}`}>
              {achievement.image ? (
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-auto h-auto max-w-full max-h-[300px] lg:max-h-[400px] object-contain rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-[1.05] mx-auto"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full min-h-[300px] bg-slate-100 rounded-2xl flex items-center justify-center shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]">
                  <Trophy className="w-20 h-20 text-slate-300" />
                </div>
              )}
              <div className={`absolute top-8 ${i % 2 === 0 ? 'right-8' : 'left-8'} bg-slate-900 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest z-10`}>
                Achievement
              </div>
            </div>
            
            <div className={`p-10 lg:p-16 flex flex-col justify-center ${i % 2 === 0 ? 'order-2 lg:order-1' : 'order-2 lg:order-2'}`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-primary/10 rounded-2xl text-primary hidden md:block">
                  <Trophy className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">{achievement.title}</h3>
                  <p className="text-emerald-500 font-bold text-sm tracking-widest uppercase mt-1">{achievement.outcome}</p>
                </div>
              </div>
              
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                {achievement.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                {achievement.tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
