/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingCart, Star, Zap, Shield, Crown, ArrowRight, Timer } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

const ranks = [
  {
    name: 'AQUA',
    price: '$4.99',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
    features: ['Aqua Prefix', '2x Home Limit', 'Basic Kits', 'Join Full Server']
  },
  {
    name: 'NEBULA',
    price: '$14.99',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20',
    features: ['Nebula Prefix', '5x Home Limit', 'Advanced Kits', 'Priority Queue', 'Custom Nickname'],
    popular: true
  },
  {
    name: 'COSMIC',
    price: '$29.99',
    color: 'text-nebula-aqua',
    bg: 'bg-nebula-aqua/10',
    border: 'border-nebula-aqua/20',
    features: ['Cosmic Prefix', 'Unlimited Homes', 'Elite Kits', 'Fly in Lobby', 'Exclusive Cosmetics', 'Monthly Rewards']
  }
];

export default function Store() {
  return (
    <PageTransition>
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nebula-aqua/10 border border-nebula-aqua/20 text-nebula-aqua text-xs font-bold mb-6"
        >
          <Timer className="w-4 h-4" />
          <span>SPRING SALE: 25% OFF ALL RANKS</span>
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Server <span className="text-nebula-aqua">Store</span></h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Support the server and unlock exclusive perks, ranks, and cosmetics. 
          All purchases go directly towards server hosting and development.
        </p>
      </div>

      {/* Ranks Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {ranks.map((rank, i) => (
          <motion.div
            key={rank.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass p-8 rounded-[3rem] relative flex flex-col ${rank.popular ? 'border-nebula-aqua/30 ring-1 ring-nebula-aqua/20' : ''}`}
          >
            {rank.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-nebula-aqua text-nebula-deep px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase">
                MOST POPULAR
              </div>
            )}
            
            <div className={`w-16 h-16 rounded-2xl ${rank.bg} flex items-center justify-center mb-6`}>
              {i === 0 && <Shield className={rank.color} />}
              {i === 1 && <Zap className={rank.color} />}
              {i === 2 && <Crown className={rank.color} />}
            </div>

            <h3 className={`text-2xl font-black mb-2 ${rank.color}`}>{rank.name} RANK</h3>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-bold">{rank.price}</span>
              <span className="text-white/30 text-sm">/ one-time</span>
            </div>

            <ul className="space-y-4 mb-12 flex-grow">
              {rank.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-white/60">
                  <Star className={`w-4 h-4 fill-current ${rank.color}`} />
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${rank.popular ? 'bg-nebula-aqua text-nebula-deep hover:scale-105' : 'glass glass-hover'}`}>
              <ShoppingCart className="w-5 h-5" />
              BUY NOW
            </button>
          </motion.div>
        ))}
      </div>

      {/* Other Categories */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-10 rounded-[3rem] flex items-center justify-between group cursor-pointer">
          <div>
            <h3 className="text-2xl font-bold mb-2">Crates & Keys</h3>
            <p className="text-white/40 text-sm">Try your luck with our custom reward crates.</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-nebula-aqua group-hover:text-nebula-deep transition-all">
            <ArrowRight />
          </div>
        </div>
        <div className="glass p-10 rounded-[3rem] flex items-center justify-between group cursor-pointer">
          <div>
            <h3 className="text-2xl font-bold mb-2">Cosmetics</h3>
            <p className="text-white/40 text-sm">Stand out with particles, trails, and pets.</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-nebula-aqua group-hover:text-nebula-deep transition-all">
            <ArrowRight />
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="mt-24 flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
        <div className="flex items-center gap-2 font-bold text-xl">TEBEX</div>
        <div className="flex items-center gap-2 font-bold text-xl">PAYPAL</div>
        <div className="flex items-center gap-2 font-bold text-xl">STRIPE</div>
        <div className="flex items-center gap-2 font-bold text-xl">VISA</div>
      </div>
    </PageTransition>
  );
}
