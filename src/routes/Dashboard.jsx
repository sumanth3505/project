import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, 
  Edit, 
  Heart, 
  Bell, 
  X, 
  MapPin, 
  Calendar,
  School,
  Briefcase,
  BookOpen,
  Trophy,
  Target
} from 'lucide-react'
import CardGrid from '../components/CardGrid'
import CollegeCard from '../components/CollegeCard'
import CareerCard from '../components/CareerCard'
import MaterialCard from '../components/MaterialCard'
import EmptyState from '../components/EmptyState'
import { useStudent } from '../context/StudentContext'
import { colleges } from '../data/colleges'
import { careers } from '../data/careers'
import { materials } from '../data/materials'
import { getInitials } from '../utils/formatters'

export default function Dashboard() {
  const { state, dispatch } = useStudent()
  const [showEditModal, setShowEditModal] = useState(false)
  const [editProfile, setEditProfile] = useState({
    name: state.profile.name || '',
    age: state.profile.age || '',
    gender: state.profile.gender || '',
    classLevel: state.profile.classLevel || '10',
    location: state.profile.location || { state: '', city: '' }
  })

  const savedColleges = colleges.filter(college => 
    state.profile.saved.colleges.includes(college.id)
  )
  
  const savedCareers = careers.filter(career => 
    state.profile.saved.careers.includes(career.id)
  )
  
  const savedMaterials = materials.filter(material => 
    state.profile.saved.materials.includes(material.id)
  )

  const unreadNotifications = state.notifications.filter(n => !n.read)

  const states = ['Delhi', 'Maharashtra', 'Karnataka', 'West Bengal', 'Tamil Nadu', 'Punjab', 'Gujarat', 'Uttar Pradesh', 'Rajasthan', 'Telangana', 'Odisha']

  const handleSaveProfile = () => {
    dispatch({
      type: 'UPDATE_PROFILE',
      payload: editProfile
    })
    setShowEditModal(false)
  }

  const handleRemoveSaved = (type, id) => {
    dispatch({
      type: 'SAVE_ITEM',
      payload: { type, id }
    })
  }

  const streamColors = {
    Science: 'from-blue-500 to-cyan-500',
    Commerce: 'from-green-500 to-emerald-500',
    Arts: 'from-purple-500 to-pink-500',
    Vocational: 'from-orange-500 to-red-500'
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-900/20 dark:to-purple-900/20 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-indigo-200/50 dark:border-indigo-700/50"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                {state.profile.name ? getInitials(state.profile.name) : <User className="h-10 w-10" />}
              </div>
              
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {state.profile.name || 'Guest User'}
                </h1>
                
                <div className="space-y-1">
                  {state.profile.age && state.profile.classLevel && (
                    <div className="flex items-center space-x-4 text-slate-600 dark:text-slate-400">
                      <span>Age: {state.profile.age}</span>
                      <span>•</span>
                      <span>Class {state.profile.classLevel}</span>
                      {state.profile.gender && (
                        <>
                          <span>•</span>
                          <span>{state.profile.gender}</span>
                        </>
                      )}
                    </div>
                  )}
                  
                  {state.profile.location.state && (
                    <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-400">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {state.profile.location.city && `${state.profile.location.city}, `}
                        {state.profile.location.state}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-4 md:mt-0">
              <div className="relative">
                <div className="flex items-center space-x-2 px-4 py-2 bg-white/60 dark:bg-slate-800/40 rounded-xl">
                  <Bell className="h-4 w-4 text-slate-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {unreadNotifications.length} unread
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowEditModal(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
              >
                <Edit className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          {/* Quiz Results */}
          {state.profile.streamsRanked && state.profile.streamsRanked.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-center space-x-2 mb-3">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <span className="font-semibold text-slate-900 dark:text-white">
                  Recommended Streams (Based on Quiz)
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {state.profile.streamsRanked.map((stream, index) => (
                  <div
                    key={stream}
                    className={`px-3 py-1 bg-gradient-to-r ${streamColors[stream]} text-white rounded-full text-sm font-medium flex items-center space-x-2`}
                  >
                    <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                    <span>{stream}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <Link
            to="/quiz"
            className="group p-6 bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {state.profile.streamsRanked?.length ? 'Retake Quiz' : 'Take Career Quiz'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {state.profile.streamsRanked?.length ? 'Update your preferences' : 'Discover your ideal path'}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/timeline"
            className="group p-6 bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  View Timeline
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Track important deadlines
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/study-hub"
            className="group p-6 bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                  Study Materials
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Access learning resources
                </p>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Saved Colleges */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Heart className="h-5 w-5 text-red-500" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Saved Colleges ({savedColleges.length})
              </h2>
            </div>
            {savedColleges.length > 0 && (
              <Link
                to="/colleges"
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
              >
                Find More
              </Link>
            )}
          </div>

          {savedColleges.length > 0 ? (
            <CardGrid columns={3}>
              {savedColleges.map(college => (
                <CollegeCard key={college.id} college={college} />
              ))}
            </CardGrid>
          ) : (
            <EmptyState
              icon={School}
              title="No Saved Colleges"
              description="Start exploring colleges and save the ones you're interested in."
              action={
                <Link
                  to="/colleges"
                  className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                >
                  Explore Colleges
                </Link>
              }
            />
          )}
        </motion.section>

        {/* Saved Careers */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Heart className="h-5 w-5 text-red-500" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Saved Career Paths ({savedCareers.length})
              </h2>
            </div>
            {savedCareers.length > 0 && (
              <Link
                to="/career-map"
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
              >
                Explore More
              </Link>
            )}
          </div>

          {savedCareers.length > 0 ? (
            <CardGrid columns={3}>
              {savedCareers.map(career => (
                <CareerCard key={career.id} career={career} />
              ))}
            </CardGrid>
          ) : (
            <EmptyState
              icon={Briefcase}
              title="No Saved Career Paths"
              description="Discover career opportunities that match your interests and goals."
              action={
                <Link
                  to="/career-map"
                  className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                >
                  Explore Careers
                </Link>
              }
            />
          )}
        </motion.section>

        {/* Saved Study Materials */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Heart className="h-5 w-5 text-red-500" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Saved Study Materials ({savedMaterials.length})
              </h2>
            </div>
            {savedMaterials.length > 0 && (
              <Link
                to="/study-hub"
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
              >
                Browse More
              </Link>
            )}
          </div>

          {savedMaterials.length > 0 ? (
            <CardGrid columns={3}>
              {savedMaterials.map(material => (
                <MaterialCard key={material.id} material={material} />
              ))}
            </CardGrid>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="No Saved Study Materials"
              description="Save useful study materials, ebooks, and resources for quick access."
              action={
                <Link
                  to="/study-hub"
                  className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                >
                  Browse Materials
                </Link>
              }
            />
          )}
        </motion.section>

        {/* Edit Profile Modal */}
        <AnimatePresence>
          {showEditModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    Edit Profile
                  </h3>
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={editProfile.name}
                      onChange={(e) => setEditProfile({...editProfile, name: e.target.value})}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Age
                      </label>
                      <input
                        type="number"
                        min="14"
                        max="20"
                        value={editProfile.age}
                        onChange={(e) => setEditProfile({...editProfile, age: e.target.value})}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Gender
                      </label>
                      <select
                        value={editProfile.gender}
                        onChange={(e) => setEditProfile({...editProfile, gender: e.target.value})}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Class
                    </label>
                    <select
                      value={editProfile.classLevel}
                      onChange={(e) => setEditProfile({...editProfile, classLevel: e.target.value})}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="10">Class 10</option>
                      <option value="12">Class 12</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      State
                    </label>
                    <select
                      value={editProfile.location.state}
                      onChange={(e) => setEditProfile({
                        ...editProfile, 
                        location: { ...editProfile.location, state: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="">Select State</option>
                      {states.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={editProfile.location.city}
                      onChange={(e) => setEditProfile({
                        ...editProfile, 
                        location: { ...editProfile.location, city: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Enter your city"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveProfile}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                  >
                    Save Changes
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}