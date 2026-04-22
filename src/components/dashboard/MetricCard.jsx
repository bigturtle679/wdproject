import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const MetricCard = ({ title, value, icon: Icon, trend, trendValue, color = "maroon" }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-[2rem] shadow-xl relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-maroon-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex justify-between items-start">
        <div>
          <p className="text-maroon-400 text-sm font-medium uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
          
          {trend && (
            <div className="flex items-center mt-2">
              <span className={cn(
                "text-xs font-bold px-2 py-0.5 rounded-full",
                trend === 'up' ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
              )}>
                {trend === 'up' ? '+' : '-'}{trendValue}%
              </span>
              <span className="text-[10px] text-maroon-500 ml-2 font-medium">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg",
          color === 'maroon' ? "bg-maroon-900/30 text-maroon-400 group-hover:bg-maroon-800" : "bg-gold-900/30 text-gold-400 group-hover:bg-gold-800"
        )}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
};

export default MetricCard;
