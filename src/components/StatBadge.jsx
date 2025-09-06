import React from 'react'
import { motion } from 'framer-motion'

export default function StatBadge({ icon: Icon, label, value, trend, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white/60 dark:bg-slate-900/40 backdrop-blur-lg rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50 ${className}`}
    >
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg ${
          trend === 'up' 
            ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400' 
            : trend === 'down'
            ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
            : 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
        }`}>
          <Icon className="h-5 w-5" />
        </div>
        
        <div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {value}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  )
}