/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { Twitter, Disc as Discord, Youtube, Instagram, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/[0.05] bg-black/20 backdrop-blur-[10px] py-4 px-[60px]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex gap-5 opacity-60 text-sm font-medium">
          <a href="#" className="hover:text-nebula-aqua transition-colors">Discord</a>
          <a href="#" className="hover:text-nebula-aqua transition-colors">Twitter</a>
          <a href="#" className="hover:text-nebula-aqua transition-colors">Wiki</a>
        </div>

        <div className="opacity-40 text-[12px] font-medium">
          &copy; 2024 WaterMC Network. Not affiliated with Mojang AB.
        </div>
      </div>
    </footer>
  );
}
