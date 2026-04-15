/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function NebulaBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden nebula-gradient">
      {/* Nebula Glow */}
      <div className="absolute -top-[100px] -left-[100px] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(6,182,212,0.1)_0%,transparent_70%)] blur-[80px] z-0" />
      
      {/* Animated Nebula Blobs (Subtle) */}
      <motion.div
        animate={{
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-[20%] left-[10%] h-[60%] w-[60%] rounded-full bg-nebula-aqua/5 blur-[120px]"
      />
    </div>
  );
}
