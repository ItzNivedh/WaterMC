/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { TrendingUp, ShoppingBag, Briefcase, Landmark, ArrowRight, Wallet, BarChart3, Scale } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

export default function Economy() {
  return (
    <PageTransition>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Server <span className="text-nebula-aqua">Economy</span></h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          WaterMC features a robust, player-driven economy designed to be fair, 
          engaging, and completely non-pay-to-win.
        </p>
      </div>

      {/* Economy Pillars */}
      <div className="grid md:grid-cols-2 gap-8 mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-10 rounded-[3rem] relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp className="w-32 h-32" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-nebula-aqua/10 flex items-center justify-center mb-8">
            <ShoppingBag className="w-7 h-7 text-nebula-aqua" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Player Shops</h3>
          <p className="text-white/50 leading-relaxed mb-6">
            Rent a stall at the spawn market or create your own shop at your base. 
            Set your own prices and compete with other players to become the richest on the server.
          </p>
          <ul className="space-y-3">
            {['Custom Shop Chests', 'Offline Sales Tracking', 'Marketplace Teleports'].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/40">
                <div className="w-1.5 h-1.5 rounded-full bg-nebula-aqua" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-10 rounded-[3rem] relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Briefcase className="w-32 h-32" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-purple-400/10 flex items-center justify-center mb-8">
            <Briefcase className="w-7 h-7 text-purple-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Job System</h3>
          <p className="text-white/50 leading-relaxed mb-6">
            Choose from various professions like Miner, Woodcutter, or Hunter. 
            Level up your skills to earn more money and unlock exclusive job rewards.
          </p>
          <ul className="space-y-3">
            {['12+ Unique Professions', 'Skill Progression Trees', 'Daily Job Quests'].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/40">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Fair Play Section */}
      <div className="glass p-12 rounded-[3rem] border-nebula-aqua/10 relative overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-nebula-aqua/10 blur-[100px] rounded-full" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-green-400/10 text-green-400 text-xs font-bold mb-6">
              <Scale className="w-4 h-4" />
              FAIR PLAY GUARANTEE
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Non-Pay-to-Win <br /> Philosophy</h2>
            <p className="text-white/50 leading-relaxed mb-8">
              We believe that skill and dedication should be the only way to get ahead. 
              Our store only offers cosmetics, convenience features, and community-wide 
              boosters. You can't buy items, money, or power.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-nebula-aqua" />
                </div>
                <span className="text-sm font-bold">No Paid Currency</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-nebula-aqua" />
                </div>
                <span className="text-sm font-bold">Stable Inflation</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
             <div className="glass p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold mb-1">$1.2M</div>
                <div className="text-white/30 text-xs uppercase font-bold tracking-widest">Total Circulation</div>
             </div>
             <div className="glass p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold mb-1">4.2k</div>
                <div className="text-white/30 text-xs uppercase font-bold tracking-widest">Active Shops</div>
             </div>
             <div className="glass p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold mb-1">15k</div>
                <div className="text-white/30 text-xs uppercase font-bold tracking-widest">Daily Trades</div>
             </div>
             <div className="glass p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold mb-1">$500</div>
                <div className="text-white/30 text-xs uppercase font-bold tracking-widest">Avg. Daily Wage</div>
             </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
