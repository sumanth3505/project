import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Video, Book, ExternalLink } from 'lucide-react'
import SaveButton from './SaveButton'

export default function MaterialCard({ material }) {
  const typeIcons = {
    ebook: FileText,
    video: Video,
    guide: Book
  }

  const typeColors = {
    ebook: 'from-blue-500 to-cyan-500',
    video: 'from-red-500 to-pink-500',
    guide: 'from-green-500 to-emerald-500'
  }

  const Icon = typeIcons[material.type]

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 bg-gradient-to-br ${typeColors[material.type]} rounded-lg text-white`}>
          <Icon className="h-5 w-5" />
        </div>
        <SaveButton type="materials" id={material.id} />
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 line-clamp-2">
            {material.title}
          </h3>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-full">
              Class {material.level}
            </span>
            <span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 text-xs rounded-full">
              {material.subject}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
          {material.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wide">
            {material.type}
          </span>
        </div>
      </div>

      <a
        href={material.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full mt-4 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-center rounded-xl font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 group"
      >
        <span className="flex items-center justify-center space-x-2">
          <span>Open Resource</span>
          <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </a>
    </motion.div>
  )
}