/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldAlert, MessageSquare, Hammer, UserX, Info } from 'lucide-react';
import PageTransition from '@/src/components/PageTransition';

const ruleCategories = [
  {
    title: 'General Conduct',
    icon: MessageSquare,
    rules: [
      'Be respectful to all players and staff members.',
      'No harassment, hate speech, or discrimination of any kind.',
      'No excessive swearing or spamming in public chat.',
      'English only in public chat to ensure moderation.'
    ]
  },
  {
    title: 'Gameplay Rules',
    icon: Hammer,
    rules: [
      'No griefing or stealing in claimed areas.',
      'No hacking, cheating, or using unauthorized clients.',
      'No exploiting bugs or glitches. Report them instead.',
      'No AFK machines that bypass the auto-kick system.'
    ]
  },
  {
    title: 'Account & Safety',
    icon: ShieldAlert,
    rules: [
      'You are responsible for your own account security.',
      'No advertising other servers or websites.',
      'No real-money trading (RMT) for in-game items.',
      'One account per player unless authorized by staff.'
    ]
  }
];

export default function Rules() {
  return (
    <PageTransition>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Server <span className="text-nebula-aqua">Rules</span></h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          To ensure a fun and fair experience for everyone, we ask that you follow 
          these simple rules while playing on WaterMC.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {ruleCategories.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-8 rounded-[3rem] flex flex-col"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8">
              <category.icon className="w-7 h-7 text-nebula-aqua" />
            </div>
            <h3 className="text-2xl font-bold mb-6">{category.title}</h3>
            <ul className="space-y-4 flex-grow">
              {category.rules.map((rule, j) => (
                <li key={j} className="flex gap-3 text-sm text-white/50 leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-nebula-aqua shrink-0 mt-1.5" />
                  {rule}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Enforcement Section */}
      <div className="glass p-10 rounded-[3rem] border-red-500/10 flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center shrink-0">
          <UserX className="w-10 h-10 text-red-500" />
        </div>
        <div className="flex-grow">
          <h3 className="text-2xl font-bold mb-2">Zero Tolerance Policy</h3>
          <p className="text-white/40 leading-relaxed">
            Breaking any of the rules above may result in a warning, temporary ban, or permanent 
            removal from the server. Our staff team has the final say in all moderation matters.
          </p>
        </div>
        <div className="flex flex-col gap-3 w-full md:w-auto">
           <button className="glass glass-hover px-8 py-3 rounded-xl font-bold text-sm whitespace-nowrap">
              APPEAL A BAN
           </button>
           <button className="bg-white/5 hover:bg-white/10 px-8 py-3 rounded-xl font-bold text-sm whitespace-nowrap">
              REPORT A PLAYER
           </button>
        </div>
      </div>
    </PageTransition>
  );
}
