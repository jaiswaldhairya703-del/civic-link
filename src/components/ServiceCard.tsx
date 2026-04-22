/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon, Bookmark, Star } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: (id: string) => void;
  colorClass: string;
  isBookmarked?: boolean;
  onBookmark?: (e: React.MouseEvent, id: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  id, 
  title, 
  description, 
  icon: Icon, 
  onClick, 
  colorClass,
  isBookmarked,
  onBookmark
}) => {
  // Extracting icon bg color from colorClass provided in App.tsx to fit high density design (light bg)
  const iconBg = colorClass.replace('bg-', 'bg-').replace('600', '50').replace('500', '50').replace('red', 'rose').replace('orange', 'amber');
  const iconText = colorClass.replace('bg-', 'text-');

  return (
    <motion.div
      whileHover={{ y: -2 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => onClick(id)}
      className="hd-card cursor-pointer group flex flex-col h-full relative"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg ${iconBg} ${iconText} flex items-center justify-center transition-transform group-hover:scale-105`}>
          <Icon className="w-5 h-5" />
        </div>
        {onBookmark && (
          <button 
            onClick={(e) => onBookmark(e, id)}
            className={`p-1.5 rounded-full transition-all ${isBookmarked ? 'bg-amber-50 text-amber-500 scale-110' : 'bg-slate-50 text-slate-300 hover:text-slate-500'}`}
          >
            {isBookmarked ? <Star className="w-3.5 h-3.5 fill-current" /> : <Bookmark className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
      
      <h3 className="font-bold text-sm mb-1 group-hover:text-[#2563EB] transition-colors">{title}</h3>
      <p className="text-xs text-slate-500 leading-relaxed flex-grow">{description}</p>
      
      <div className="mt-4 flex items-center justify-between">
        <span className="hd-badge bg-green-100 text-green-700">Available</span>
        <span className="text-[#2563EB] text-[10px] font-bold group-hover:translate-x-1 transition-transform uppercase">OPEN &rarr;</span>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
