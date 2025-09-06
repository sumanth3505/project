import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, Star, Users, BookOpen } from 'lucide-react'
import SaveButton from './SaveButton'

export default function CollegeCard({ college }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {college.rating}
            </span>
          </div>
        </div>
        <SaveButton type="colleges" id={college.id} />
      </div>

      <Link to={`/colleges/${college.id}`} className="block">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          {college.name}
        </h3>
        
        <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-400 mb-4">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">{college.city}, {college.state}</span>
        </div>
      </Link>

      <div className="space-y-3">
        {/* Facilities */}
        <div className="flex flex-wrap gap-2">
          {college.facilities.hostel && (
            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs rounded-full">
              Hostel
            </span>
          )}
          {college.facilities.labs && (
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-xs rounded-full">
              Labs
            </span>
          )}
          {college.facilities.library && (
            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 text-xs rounded-full">
              Library
            </span>
          )}
          {college.facilities.sports && (
            <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 text-xs rounded-full">
              Sports
            </span>
          )}
        </div>

        {/* Top Programs */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Top Programs:
            </span>
          </div>
          <div className="space-y-1">
            {college.programs.slice(0, 2).map((program, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">
                  {program.name}
                </span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full">
                  {program.cutoff}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Link
        to={`/colleges/${college.id}`}
        className="block w-full mt-4 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-center rounded-xl font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
      >
        View Details
      </Link>
    </motion.div>
  )
}