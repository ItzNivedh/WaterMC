/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Shield, Hammer, MessageSquare, Heart, Twitter, Globe } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

const team = [
  {
    name: 'NebulaKing',
    role: 'Owner',
    desc: 'Founder of WaterMC. Lead developer and systems architect.',
    avatar: 'https://picsum.photos/seed/t1/200/200',
    icon: Shield,
    color: 'text-nebula-aqua',
    bg: 'bg-nebula-aqua/10'
  },
  {
    name: 'AquaQueen',
    role: 'Admin',
    desc: 'Community manager and event coordinator. Keeping the peace.',
    avatar: 'https://picsum.photos/seed/t2/200/200',
    icon: Hammer,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10'
  },
  {
    name: 'CosmicKnight',
    role: 'Developer',
    desc: 'Custom plugin developer and technical support specialist.',
    avatar: 'https://picsum.photos/seed/t3/200/200',
    icon: Globe,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10'
  },
  {
    name: 'WaterWarrior',
    role: 'Moderator',
    desc: 'Ensuring a fair and friendly environment for all players.',
    avatar: 'https://picsum.photos/seed/t4/200/200',
    icon: MessageSquare,
    color: 'text-green-400',
    bg: 'bg-green-400/10'
  }
];

export default function Team() {
  return (
    <PageTransition>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Our <span className="text-nebula-aqua">Team</span></h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Meet the dedicated individuals who work behind the scenes to make 
          WaterMC the best SMP experience possible.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-8 rounded-[3rem] text-center group relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 w-full h-1 ${member.bg.replace('/10', '/30')}`} />
            
            <div className="relative mb-8">
               <div className="w-32 h-32 rounded-full mx-auto overflow-hidden border-4 border-white/5 group-hover:border-nebula-aqua/30 transition-all duration-500">
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               </div>
               <div className={`absolute -bottom-2 right-1/2 translate-x-12 w-10 h-10 rounded-xl ${member.bg} flex items-center justify-center border border-white/10 shadow-xl`}>
                  <member.icon className={`w-5 h-5 ${member.color}`} />
               </div>
            </div>

            <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
            <div className={`${member.color} text-xs font-black tracking-widest uppercase mb-4`}>{member.role}</div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              {member.desc}
            </p>

            <div className="flex justify-center gap-4">
               <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Twitter className="w-4 h-4" />
               </a>
               <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Globe className="w-4 h-4" />
               </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recruitment Section */}
      <div className="mt-32 glass p-12 rounded-[3.5rem] text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-nebula-aqua/5 blur-[120px] -z-10" />
        <Heart className="w-12 h-12 text-nebula-aqua mx-auto mb-8" />
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Want to Join the Team?</h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto mb-10">
          We're always looking for passionate players to help us grow. If you're 
          interested in becoming a moderator or developer, we'd love to hear from you.
        </p>
        <button className="bg-gradient-to-r from-nebula-aqua to-nebula-blue px-10 py-4 rounded-2xl font-bold shadow-2xl shadow-nebula-aqua/20 hover:scale-105 transition-all">
          APPLY NOW
        </button>
      </div>
    </PageTransition>
  );
}
