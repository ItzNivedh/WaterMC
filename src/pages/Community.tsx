/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Disc as Discord, Twitter, Youtube, Instagram, MessageSquare, Users, Heart, Share2 } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

export default function Community() {
  return (
    <PageTransition>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Join the <span className="text-nebula-aqua">Community</span></h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          WaterMC is more than just a server—it's a family. Connect with us across 
          all platforms and stay updated on the latest news.
        </p>
      </div>

      {/* Discord Section */}
      <div className="glass p-1 rounded-[3rem] mb-12 overflow-hidden">
        <div className="bg-[#5865F2]/10 p-12 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-[#5865F2] flex items-center justify-center mb-8 shadow-2xl shadow-[#5865F2]/40">
              <Discord className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Discord Server</h2>
            <p className="text-white/60 leading-relaxed mb-8">
              Join 15,000+ members on our official Discord. Get support, participate in 
              giveaways, and chat with other players 24/7.
            </p>
            <div className="flex items-center gap-6 mb-8">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-bold">2,481 ONLINE</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="text-sm font-bold">15,204 MEMBERS</span>
               </div>
            </div>
            <a 
              href="https://discord.gg/watermc" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-[#5865F2] hover:bg-[#4752c4] px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-[#5865F2]/20"
            >
              JOIN DISCORD
              <Share2 className="w-5 h-5" />
            </a>
          </div>
          <div className="w-full md:w-1/2 aspect-video glass rounded-3xl border-white/5 overflow-hidden relative group">
             <img 
               src="https://picsum.photos/seed/discord/800/450" 
               alt="Discord Community" 
               className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass p-6 rounded-2xl flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-white/10" />
                   <div>
                      <div className="w-24 h-2 bg-white/20 rounded-full mb-2" />
                      <div className="w-16 h-2 bg-white/10 rounded-full" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Social Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { name: 'Twitter', icon: Twitter, color: 'text-blue-400', handle: '@WaterMC_SMP', desc: 'Latest updates & announcements.' },
          { name: 'YouTube', icon: Youtube, iconColor: 'text-red-500', handle: 'WaterMC Official', desc: 'Server trailers & event highlights.' },
          { name: 'Instagram', icon: Instagram, iconColor: 'text-pink-500', handle: '@watermc.smp', desc: 'Behind the scenes & community art.' },
        ].map((social) => (
          <motion.a
            key={social.name}
            href="#"
            whileHover={{ y: -5 }}
            className="glass p-8 rounded-[2.5rem] flex flex-col items-center text-center group"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
              <social.icon className={`w-7 h-7 ${social.iconColor || 'text-white'}`} />
            </div>
            <h3 className="text-xl font-bold mb-1">{social.name}</h3>
            <div className="text-nebula-aqua text-sm font-bold mb-4">{social.handle}</div>
            <p className="text-white/40 text-sm">{social.desc}</p>
          </motion.a>
        ))}
      </div>

      {/* Community Highlights */}
      <div className="mt-32">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold">Community Highlights</h2>
          <button className="text-nebula-aqua font-bold flex items-center gap-2 hover:underline">
            SUBMIT YOUR WORK <Share2 className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-3xl overflow-hidden glass border-white/5 group relative"
            >
              <img 
                src={`https://picsum.photos/seed/mc-${i}/400/400`} 
                alt="Community Build" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nebula-deep/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                  <span>BY PLAYER_{i}00</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
