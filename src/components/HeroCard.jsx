import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function HeroCard({ icon: Icon, title, description, buttonText, onClick, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white group-hover:from-indigo-600 group-hover:to-purple-700 transition-all duration-300">
          <Icon className="h-8 w-8" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            {description}
          </p>
        </div>

        <motion.button
          whileHover={{ x: 4 }}
          className="inline-flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors"
        >
          <span>{buttonText}</span>
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>

      {/* Gradient border effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
    </motion.div>
  )
}