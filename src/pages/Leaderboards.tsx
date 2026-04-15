/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Trophy, Medal, Star, Search, ArrowUpRight } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

const leaders = [
  { rank: 1, name: 'NebulaKing', value: '$1,240,500', category: 'Balance', avatar: 'https://picsum.photos/seed/p1/100/100' },
  { rank: 2, name: 'AquaQueen', value: '$980,200', category: 'Balance', avatar: 'https://picsum.photos/seed/p2/100/100' },
  { rank: 3, name: 'CosmicKnight', value: '$750,000', category: 'Balance', avatar: 'https://picsum.photos/seed/p3/100/100' },
  { rank: 4, name: 'WaterWarrior', value: '$520,000', category: 'Balance', avatar: 'https://picsum.photos/seed/p4/100/100' },
  { rank: 5, name: 'DeepSeaDiver', value: '$410,000', category: 'Balance', avatar: 'https://picsum.photos/seed/p5/100/100' },
];

export default function Leaderboards() {
  return (
    <PageTransition>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Server <span className="text-nebula-aqua">Leaderboards</span></h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          The best of the best. Compete with other players to reach the top of the 
          rankings and earn exclusive rewards.
        </p>
      </div>

      {/* Category Selector */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {['Balance', 'Playtime', 'Kills', 'Votes', 'Levels'].map((cat, i) => (
          <button 
            key={cat}
            className={`px-8 py-3 rounded-2xl font-bold transition-all ${i === 0 ? 'bg-nebula-aqua text-nebula-deep shadow-lg shadow-nebula-aqua/20' : 'glass glass-hover text-white/60'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      <div className="grid md:grid-cols-3 gap-8 mb-16 items-end">
        {/* Rank 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-8 rounded-[3rem] text-center relative order-2 md:order-1 h-[320px] flex flex-col justify-center"
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-slate-400 flex items-center justify-center font-black text-xl border-4 border-nebula-deep">2</div>
          <img src={leaders[1].avatar} className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white/10" alt="" />
          <h3 className="text-xl font-bold mb-1">{leaders[1].name}</h3>
          <div className="text-nebula-aqua font-bold text-2xl">{leaders[1].value}</div>
          <div className="text-white/30 text-xs mt-2 uppercase tracking-widest font-bold">TOP EARNER</div>
        </motion.div>

        {/* Rank 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-10 rounded-[3.5rem] text-center relative order-1 md:order-2 h-[400px] flex flex-col justify-center border-nebula-aqua/30 ring-2 ring-nebula-aqua/10"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center font-black text-2xl border-4 border-nebula-deep text-nebula-deep shadow-2xl shadow-yellow-400/40">
            <Trophy className="w-8 h-8" />
          </div>
          <img src={leaders[0].avatar} className="w-28 h-28 rounded-full mx-auto mb-6 border-4 border-nebula-aqua/30 shadow-2xl shadow-nebula-aqua/20" alt="" />
          <h3 className="text-2xl font-black mb-1">{leaders[0].name}</h3>
          <div className="text-nebula-aqua font-black text-4xl text-glow">{leaders[0].value}</div>
          <div className="text-white/30 text-xs mt-4 uppercase tracking-widest font-bold">SERVER KING</div>
        </motion.div>

        {/* Rank 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-8 rounded-[3rem] text-center relative order-3 h-[280px] flex flex-col justify-center"
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center font-black text-xl border-4 border-nebula-deep">3</div>
          <img src={leaders[2].avatar} className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white/10" alt="" />
          <h3 className="text-xl font-bold mb-1">{leaders[2].name}</h3>
          <div className="text-nebula-aqua font-bold text-2xl">{leaders[2].value}</div>
          <div className="text-white/30 text-xs mt-2 uppercase tracking-widest font-bold">ELITE PLAYER</div>
        </motion.div>
      </div>

      {/* Table */}
      <div className="glass rounded-[3rem] overflow-hidden">
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-xl font-bold">Full Rankings</h3>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input 
              type="text" 
              placeholder="Search player..." 
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-sm focus:outline-none focus:border-nebula-aqua transition-colors"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-white/30 text-xs uppercase tracking-widest font-bold">
                <th className="px-8 py-6">Rank</th>
                <th className="px-8 py-6">Player</th>
                <th className="px-8 py-6">Category</th>
                <th className="px-8 py-6 text-right">Value</th>
                <th className="px-8 py-6"></th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((player, i) => (
                <tr key={player.name} className="group hover:bg-white/5 transition-colors border-t border-white/5">
                  <td className="px-8 py-6 font-display font-bold text-white/40">#{player.rank}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <img src={player.avatar} className="w-10 h-10 rounded-lg" alt="" />
                      <span className="font-bold group-hover:text-nebula-aqua transition-colors">{player.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-white/60">{player.category}</td>
                  <td className="px-8 py-6 text-right font-bold text-nebula-aqua">{player.value}</td>
                  <td className="px-8 py-6 text-right">
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg bg-white/5 hover:bg-white/10">
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageTransition>
  );
}
