import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BookOpen, Users, TrendingUp, Target } from 'lucide-react'
import SaveButton from './SaveButton'

export default function CareerCard({ career }) {
  const streamColors = {
    Science: 'from-blue-500 to-cyan-500',
    Commerce: 'from-green-500 to-emerald-500',
    Arts: 'from-purple-500 to-pink-500',
    Vocational: 'from-orange-500 to-red-500'
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`px-3 py-1 bg-gradient-to-r ${streamColors[career.stream]} text-white text-sm rounded-full font-medium`}>
          {career.stream}
        </div>
        <SaveButton type="careers" id={career.id} />
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            {career.degree}
          </h3>
        </div>

        {/* Roles */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Career Roles:
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {career.roles.slice(0, 3).map((role, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-full"
              >
                {role}
              </span>
            ))}
            {career.roles.length > 3 && (
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-full">
                +{career.roles.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Key Exams */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Key Exams:
            </span>
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {career.exams.slice(0, 2).join(', ')}
            {career.exams.length > 2 && ` +${career.exams.length - 2} more`}
          </div>
        </div>

        {/* Skills Required */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Target className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Key Skills:
            </span>
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {career.skills.slice(0, 3).join(', ')}
          </div>
        </div>
      </div>

      <div className="flex space-x-2 mt-4">
        <Link
          to={`/study-hub?subject=${career.stream}`}
          className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-center rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          Study Materials
        </Link>
        <button className="flex-1 px-3 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-center rounded-lg text-sm font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200">
          Learn More
        </button>
      </div>
    </motion.div>
  )
}