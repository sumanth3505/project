import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Calendar, 
  Plus, 
  Check, 
  Clock, 
  AlertCircle, 
  BookOpen, 
  Award, 
  School,
  X,
  ExternalLink
} from 'lucide-react'
import { useStudent } from '../context/StudentContext'
import { scholarships } from '../data/scholarships'
import { formatDate, formatDateRelative } from '../utils/formatters'

export default function Timeline() {
  const { state, dispatch } = useStudent()
  const [showAddModal, setShowAddModal] = useState(false)
  const [newReminder, setNewReminder] = useState({
    title: '',
    dateISO: '',
    description: '',
    type: 'general'
  })

  // Combine scholarships with user timeline items
  const allItems = [
    ...scholarships.map(item => ({ ...item, source: 'system' })),
    ...state.timeline.map(item => ({ ...item, source: 'user' }))
  ].sort((a, b) => new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime())

  const typeIcons = {
    exam: BookOpen,
    scholarship: Award,
    admission: School,
    general: Calendar
  }

  const typeColors = {
    exam: 'from-blue-500 to-cyan-500',
    scholarship: 'from-green-500 to-emerald-500',
    admission: 'from-purple-500 to-pink-500',
    general: 'from-slate-500 to-slate-600'
  }

  const handleAddReminder = () => {
    if (newReminder.title && newReminder.dateISO) {
      dispatch({
        type: 'ADD_TIMELINE_ITEM',
        payload: {
          ...newReminder,
          type: newReminder.type || 'general'
        }
      })

      setNewReminder({ title: '', dateISO: '', description: '', type: 'general' })
      setShowAddModal(false)

      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          id: Date.now(),
          title: 'Reminder Added',
          message: `Added reminder: ${newReminder.title}`,
          type: 'general',
          date: new Date().toISOString(),
          read: false,
          link: '/timeline'
        }
      })
    }
  }

  const handleToggleDone = (item) => {
    if (item.source === 'user') {
      dispatch({
        type: 'UPDATE_TIMELINE_ITEM',
        payload: {
          id: item.id,
          updates: { done: !item.done }
        }
      })
    }
  }

  const isPastDue = (dateISO) => {
    return new Date(dateISO).getTime() < Date.now()
  }

  const isUpcoming = (dateISO) => {
    const date = new Date(dateISO)
    const now = new Date()
    const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diffDays <= 7 && diffDays >= 0
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white">
              <Calendar className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Timeline & Notifications
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Stay on top of important deadlines, exam dates, and scholarship applications.
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
          >
            <Plus className="h-5 w-5" />
            <span>Add Reminder</span>
          </button>

          <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200">
            <ExternalLink className="h-5 w-5" />
            <span>Sync to Calendar</span>
          </button>
        </motion.div>

        {/* Timeline Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {allItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                No Items in Timeline
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Add your first reminder to get started with timeline tracking.
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
              >
                Add First Reminder
              </button>
            </div>
          ) : (
            allItems.map((item) => {
              const IconComponent = typeIcons[item.type] || Calendar
              const isOverdue = isPastDue(item.dateISO)
              const isUrgent = isUpcoming(item.dateISO)

              return (
                <motion.div
                  key={`${item.source}-${item.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`relative pl-8 ${item.done ? 'opacity-60' : ''}`}
                >
                  {/* Timeline line */}
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700" />
                  
                  {/* Timeline dot */}
                  <div className={`absolute left-0 top-6 w-4 h-4 -ml-2 rounded-full border-2 ${
                    item.done
                      ? 'bg-green-500 border-green-500'
                      : isOverdue
                      ? 'bg-red-500 border-red-500'
                      : isUrgent
                      ? 'bg-orange-500 border-orange-500'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                  }`} />

                  {/* Content */}
                  <div className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className={`p-2 bg-gradient-to-br ${typeColors[item.type]} rounded-lg text-white`}>
                            <IconComponent className="h-4 w-4" />
                          </div>
                          
                          <div className="flex-1">
                            <h3 className={`font-semibold ${item.done ? 'line-through text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                              {item.title}
                            </h3>
                            
                            <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mt-1">
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{formatDate(item.dateISO)}</span>
                              </div>
                              
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                isOverdue 
                                  ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300'
                                  : isUrgent
                                  ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              }`}>
                                {isOverdue ? 'Overdue' : formatDateRelative(item.dateISO)}
                              </span>

                              <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                                item.type === 'exam' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300' :
                                item.type === 'scholarship' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300' :
                                item.type === 'admission' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300' :
                                'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              }`}>
                                {item.type}
                              </span>
                            </div>
                          </div>
                        </div>

                        {(item.description || item.eligibility) && (
                          <div className="ml-12 mt-3">
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                              {item.description}
                            </p>
                            
                            {item.eligibility && (
                              <div>
                                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Eligibility: </span>
                                <span className="text-xs text-slate-600 dark:text-slate-400">
                                  {Array.isArray(item.eligibility) ? item.eligibility.join(', ') : item.eligibility}
                                </span>
                              </div>
                            )}

                            {item.amount && (
                              <div className="mt-1">
                                <span className="text-xs font-medium text-green-700 dark:text-green-300">Amount: </span>
                                <span className="text-xs text-green-600 dark:text-green-400">{item.amount}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center space-x-2 ml-4">
                        {item.source === 'user' && (
                          <button
                            onClick={() => handleToggleDone(item)}
                            className={`p-2 rounded-lg transition-colors ${
                              item.done
                                ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-green-600 dark:hover:text-green-400'
                            }`}
                            title={item.done ? 'Mark as pending' : 'Mark as done'}
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}

                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            title="Open link"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })
          )}
        </motion.div>

        {/* Add Reminder Modal */}
        <AnimatePresence>
          {showAddModal && (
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
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Add New Reminder
                  </h3>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={newReminder.title}
                      onChange={(e) => setNewReminder({...newReminder, title: e.target.value})}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Enter reminder title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      value={newReminder.dateISO.split('T')[0]}
                      onChange={(e) => setNewReminder({...newReminder, dateISO: e.target.value + 'T00:00:00.000Z'})}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Type
                    </label>
                    <select
                      value={newReminder.type}
                      onChange={(e) => setNewReminder({...newReminder, type: e.target.value})}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="general">General</option>
                      <option value="exam">Exam</option>
                      <option value="scholarship">Scholarship</option>
                      <option value="admission">Admission</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={newReminder.description}
                      onChange={(e) => setNewReminder({...newReminder, description: e.target.value})}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Optional description"
                      rows={3}
                    />
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddReminder}
                    disabled={!newReminder.title || !newReminder.dateISO}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add Reminder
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