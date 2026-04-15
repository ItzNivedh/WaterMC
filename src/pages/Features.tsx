/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Shield, Coins, Map, Zap, Users, Trophy, Heart, Sparkles, Play } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

const features = [
  {
    title: 'Land Protection',
    desc: 'Our advanced claiming system ensures your builds are safe from griefers. Easy to use, powerful protection.',
    icon: Shield,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10'
  },
  {
    title: 'Balanced Economy',
    desc: 'A player-driven economy with shops, auctions, and jobs. No pay-to-win, just pure survival fun.',
    icon: Coins,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10'
  },
  {
    title: 'Custom World',
    desc: 'Explore a beautifully generated world with custom biomes, structures, and hidden secrets.',
    icon: Map,
    color: 'text-green-400',
    bg: 'bg-green-400/10'
  },
  {
    title: 'Instant Support',
    desc: 'Our staff team is active 24/7 to help you with any issues. We pride ourselves on our community.',
    icon: Zap,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10'
  },
  {
    title: 'Community Events',
    desc: 'Weekly events including boss raids, build competitions, and seasonal celebrations.',
    icon: Users,
    color: 'text-nebula-aqua',
    bg: 'bg-nebula-aqua/10'
  },
  {
    title: 'Rank System',
    desc: 'Earn ranks through playtime and achievements. Unlock new abilities and cosmetics as you grow.',
    icon: Trophy,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10'
  },
  {
    title: 'Marriage & Teams',
    desc: 'Team up with friends or find your soulmate. Shared homes, private chats, and team bonuses.',
    icon: Heart,
    color: 'text-red-400',
    bg: 'bg-red-400/10'
  },
  {
    title: 'Custom Items',
    desc: 'Discover unique enchantments, tools, and cosmetics that you won\'t find anywhere else.',
    icon: Sparkles,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10'
  }
];

export default function Features() {
  return (
    <PageTransition>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Server <span className="text-nebula-aqua">Features</span></h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          We've packed WaterMC with unique features to enhance your survival experience 
          while keeping the classic Minecraft feel.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -5 }}
            className="glass p-8 rounded-[2.5rem] flex flex-col items-center text-center group"
          >
            <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
              <feature.icon className={`w-8 h-8 ${feature.color}`} />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Comparison Section */}
      <div className="mt-32 glass p-12 rounded-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-nebula-aqua/5 blur-3xl rounded-full" />
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">The WaterMC Difference</h2>
            <ul className="space-y-4">
              {[
                'No Pay-to-Win Mechanics',
                'Lag-Free 20 TPS Performance',
                'Active & Friendly Staff',
                'Regular Content Updates',
                'Strong Community Values'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/70">
                  <div className="w-5 h-5 rounded-full bg-nebula-aqua/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-nebula-aqua" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-video rounded-2xl overflow-hidden glass border-white/5 relative group">
             <img 
               src="https://picsum.photos/seed/minecraft/800/450" 
               alt="Minecraft Gameplay" 
               className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-16 h-16 rounded-full bg-nebula-aqua flex items-center justify-center shadow-2xl shadow-nebula-aqua/40">
                 <Play className="w-6 h-6 fill-white ml-1" />
               </div>
             </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
