/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Users, Zap, Shield, Trophy, ArrowRight, Play, Star, Copy } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative h-[480px] flex flex-col items-center justify-center text-center">
        <motion.h1 
          className="text-[72px] font-bold mb-0 leading-[1.1] tracking-[-2px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          The Purest SMP<br />
          Experience.
        </motion.h1>

        <motion.p 
          className="text-white/60 text-[18px] max-w-[600px] mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Join a community-driven survival universe where performance meets beauty. 
          Lag-free, non-P2W, and built for builders.
        </motion.p>

        <motion.div 
          className="flex items-center gap-5 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link 
            to="/play"
            className="btn-gradient px-10 py-4 rounded-full text-[16px] font-bold transition-all hover:scale-105"
          >
            PLAY NOW
          </Link>
          <div className="bg-white/5 backdrop-blur-[12px] border border-white/10 px-6 py-3.5 rounded-full flex items-center gap-3">
            <span className="text-[11px] uppercase opacity-50 font-bold">Server IP</span>
            <span className="font-mono text-nebula-aqua font-bold">play.watermc.gg</span>
            <Copy className="w-4 h-4 text-nebula-aqua cursor-pointer" />
          </div>
        </motion.div>
      </section>

      {/* Stats Cards */}
      <div className="flex justify-center gap-6 -mt-5 px-[60px] w-full max-w-7xl mx-auto">
        {[
          { label: 'Players Online', value: '429', icon: '👥' },
          { label: 'Uptime Status', value: '100%', icon: '🛡️' },
          { label: 'Game Mode', value: 'SMP', icon: '🌎' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="glass p-6 rounded-[24px] flex-1 max-w-[280px] flex items-center gap-5"
          >
            <div className="w-12 h-12 rounded-[16px] bg-nebula-aqua/10 border border-nebula-aqua/20 flex items-center justify-center text-xl">
              {stat.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold leading-none mb-1">{stat.value}</span>
              <span className="text-[12px] opacity-50 uppercase tracking-[0.5px] font-bold">{stat.label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Features Preview */}
      <section className="py-20">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why WaterMC?</h2>
            <p className="text-white/50 max-w-md">We've spent years perfecting the survival experience. Here's what makes us different.</p>
          </div>
          <Link to="/features" className="text-nebula-aqua font-bold flex items-center gap-2 hover:underline">
            VIEW ALL FEATURES <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Balanced Economy', desc: 'A player-driven market with no pay-to-win mechanics. Fair for everyone.', icon: '💰' },
            { title: 'Unique Events', desc: 'Weekly custom events, from boss raids to parkour challenges.', icon: '🎭' },
            { title: 'Grief Protection', desc: 'Advanced land claiming systems to keep your builds safe forever.', icon: '🛡️' },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-[2rem] relative overflow-hidden group"
            >
              <div className="text-4xl mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed">{feature.desc}</p>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-nebula-aqua/5 rounded-full blur-3xl group-hover:bg-nebula-aqua/20 transition-colors" />
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
