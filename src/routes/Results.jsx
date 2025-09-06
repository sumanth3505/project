import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, MapPin, Award, BookOpen, Calendar, ExternalLink } from 'lucide-react'
import CardGrid from '../components/CardGrid'
import CollegeCard from '../components/CollegeCard'
import CareerCard from '../components/CareerCard'
import { useStudent } from '../context/StudentContext'
import { colleges } from '../data/colleges'
import { careers } from '../data/careers'

export default function Results() {
  const { state } = useStudent()
  const profile = state.profile

  // Filter recommendations based on profile
  const recommendedColleges = colleges
    .filter(college => 
      !profile.location.state || college.state === profile.location.state ||
      college.programs.some(program => 
        profile.streamsRanked && profile.streamsRanked.includes(program.stream)
      )
    )
    .slice(0, 6)

  const recommendedCareers = careers
    .filter(career => 
      !profile.streamsRanked || 
      profile.streamsRanked.includes(career.stream)
    )
    .slice(0, 6)

  const streamColors = {
    Science: 'from-blue-500 to-cyan-500',
    Commerce: 'from-green-500 to-emerald-500',
    Arts: 'from-purple-500 to-pink-500',
    Vocational: 'from-orange-500 to-red-500'
  }

  if (!profile.name || !profile.streamsRanked) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            No Quiz Results Found
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Please complete the quiz first to see your personalized recommendations.
          </p>
          <Link
            to="/quiz"
            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
          >
            Take Quiz Now
          </Link>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-900/20 dark:to-purple-900/20 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-indigo-200/50 dark:border-indigo-700/50"
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                Welcome, {profile.name}!
              </h1>
              <div className="flex items-center space-x-4 text-slate-600 dark:text-slate-400 mt-1">
                <span>Class {profile.classLevel}</span>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{profile.location.city ? `${profile.location.city}, ` : ''}{profile.location.state}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Streams */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3 flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Recommended Streams (Ranked by Aptitude)
            </h3>
            <div className="flex flex-wrap gap-3">
              {profile.streamsRanked.map((stream, index) => (
                <div
                  key={stream}
                  className={`px-4 py-2 bg-gradient-to-r ${streamColors[stream]} text-white rounded-full font-medium flex items-center space-x-2`}
                >
                  <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </span>
                  <span>{stream}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/timeline"
              className="flex items-center space-x-3 p-4 bg-white/60 dark:bg-slate-800/40 rounded-xl hover:bg-white/80 dark:hover:bg-slate-800/60 transition-all duration-200 group"
            >
              <Calendar className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <span className="text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                View Timeline
              </span>
              <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-indigo-500" />
            </Link>

            <Link
              to="/study-hub"
              className="flex items-center space-x-3 p-4 bg-white/60 dark:bg-slate-800/40 rounded-xl hover:bg-white/80 dark:hover:bg-slate-800/60 transition-all duration-200 group"
            >
              <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                Browse Study Hub
              </span>
              <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-emerald-500" />
            </Link>

            <Link
              to="/quiz"
              className="flex items-center space-x-3 p-4 bg-white/60 dark:bg-slate-800/40 rounded-xl hover:bg-white/80 dark:hover:bg-slate-800/60 transition-all duration-200 group"
            >
              <Award className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <span className="text-slate-700 dark:text-slate-300 group-hover:text-purple-600 dark:group-hover:text-purple-400">
                Refine Quiz
              </span>
              <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-purple-500" />
            </Link>
          </div>
        </motion.div>

        {/* Recommended Careers */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Recommended Career Paths
            </h2>
            <Link
              to="/career-map"
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
          
          {recommendedCareers.length > 0 ? (
            <CardGrid columns={3}>
              {recommendedCareers.map(career => (
                <CareerCard key={career.id} career={career} />
              ))}
            </CardGrid>
          ) : (
            <div className="text-center py-8 text-slate-600 dark:text-slate-400">
              No career recommendations available. Complete your profile for better suggestions.
            </div>
          )}
        </motion.section>

        {/* Nearby Colleges */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {profile.location.state ? `Colleges in ${profile.location.state}` : 'Top Colleges'}
            </h2>
            <Link
              to="/colleges"
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
          
          {recommendedColleges.length > 0 ? (
            <CardGrid columns={3}>
              {recommendedColleges.map(college => (
                <CollegeCard key={college.id} college={college} />
              ))}
            </CardGrid>
          ) : (
            <div className="text-center py-8 text-slate-600 dark:text-slate-400">
              No college recommendations available for your location.
            </div>
          )}
        </motion.section>
      </div>
    </motion.div>
  )
}