/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Terminal, Download, Globe, ShieldCheck } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

export default function Play() {
  const [copied, setCopied] = useState(false);
  const ip = 'play.watermc.com';

  const copyIP = () => {
    navigator.clipboard.writeText(ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto text-center py-12">
        <motion.h1 
          className="text-4xl md:text-6xl font-bold mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          Join the <span className="text-nebula-aqua">Adventure</span>
        </motion.h1>
        <p className="text-white/60 text-lg mb-12">
          Ready to start your journey? Follow the steps below to join our community.
        </p>

        {/* IP Box */}
        <motion.div 
          className="glass p-8 md:p-12 rounded-[3rem] mb-16 relative overflow-hidden"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-nebula-aqua to-transparent opacity-50" />
          
          <h2 className="text-white/40 uppercase tracking-widest font-bold text-sm mb-6">SERVER ADDRESS</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="text-3xl md:text-5xl font-mono font-bold tracking-tight text-glow">
              {ip}
            </div>
            <button
              onClick={copyIP}
              className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl transition-all group flex items-center gap-3"
            >
              {copied ? (
                <>
                  <Check className="text-green-400" />
                  <span className="font-bold text-green-400">COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="text-nebula-aqua group-hover:scale-110 transition-transform" />
                  <span className="font-bold">COPY IP</span>
                </>
              )}
            </button>
          </div>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <span className="px-4 py-1 rounded-full bg-nebula-aqua/10 border border-nebula-aqua/20 text-nebula-aqua text-xs font-bold">VERSION 1.20.x - 1.21.x</span>
            <span className="px-4 py-1 rounded-full bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-bold">JAVA & BEDROCK</span>
            <span className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-bold">NO LAG GUARANTEED</span>
          </div>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {[
            { 
              step: '01', 
              title: 'Launch Minecraft', 
              desc: 'Open your Minecraft launcher and select version 1.20.1 or higher.',
              icon: Download
            },
            { 
              step: '02', 
              title: 'Multiplayer', 
              desc: 'Go to Multiplayer, click "Add Server" and enter our IP address.',
              icon: Globe
            },
            { 
              step: '03', 
              title: 'Start Playing', 
              desc: 'Double click the server and begin your adventure in WaterMC!',
              icon: Play
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass p-8 rounded-3xl relative group"
            >
              <div className="text-nebula-aqua font-display font-black text-5xl opacity-10 absolute top-4 right-6 group-hover:opacity-20 transition-opacity">
                {item.step}
              </div>
              <item.icon className="w-10 h-10 text-nebula-aqua mb-6" />
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Troubleshooting */}
        <div className="mt-20 glass p-8 rounded-3xl border-white/5 flex flex-col md:flex-row items-center gap-8 text-left">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-8 h-8 text-nebula-aqua" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Having trouble joining?</h3>
            <p className="text-white/50 text-sm">
              Make sure you are using a legitimate Minecraft account. If you still can't join, 
              try restarting your game or joining our Discord for 24/7 support.
            </p>
          </div>
          <a 
            href="https://discord.gg/watermc" 
            target="_blank" 
            rel="noreferrer"
            className="whitespace-nowrap bg-white/5 hover:bg-white/10 px-6 py-3 rounded-xl font-bold transition-all"
          >
            GET HELP
          </a>
        </div>
      </div>
    </PageTransition>
  );
}
