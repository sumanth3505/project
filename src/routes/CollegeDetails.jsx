import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink,
  BookOpen,
  Building,
  Users,
  Calendar
} from 'lucide-react'
import SaveButton from '../components/SaveButton'
import PillTabs from '../components/PillTabs'
import { useStudent } from '../context/StudentContext'
import { colleges } from '../data/colleges'

export default function CollegeDetails() {
  const { id } = useParams()
  const { dispatch } = useStudent()
  const [activeTab, setActiveTab] = useState('programs')
  
  const college = colleges.find(c => c.id === id)

  const tabs = [
    { id: 'programs', label: 'Programs' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'contact', label: 'Contact' },
    { id: 'map', label: 'Location' }
  ]

  if (!college) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            College Not Found
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            The college you're looking for doesn't exist.
          </p>
          <Link
            to="/colleges"
            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
          >
            Back to Colleges
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToTimeline = () => {
    dispatch({
      type: 'ADD_TIMELINE_ITEM',
      payload: {
        title: `Apply to ${college.name}`,
        type: 'admission',
        dateISO: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
        description: `Application deadline reminder for ${college.name}`,
        source: 'user'
      }
    })

    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now(),
        title: 'Timeline Updated',
        message: `Added reminder for ${college.name} application`,
        type: 'general',
        date: new Date().toISOString(),
        read: false,
        link: '/timeline'
      }
    })
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'programs':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Available Programs
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full bg-white dark:bg-slate-800 rounded-xl overflow-hidden">
                <thead className="bg-slate-50 dark:bg-slate-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-900 dark:text-white">
                      Program
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-900 dark:text-white">
                      Stream
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-900 dark:text-white">
                      Eligibility
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-900 dark:text-white">
                      Cutoff %
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {college.programs.map((program, index) => (
                    <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                      <td className="px-6 py-4 text-slate-900 dark:text-white font-medium">
                        {program.name}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          program.stream === 'Science' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300' :
                          program.stream === 'Commerce' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300' :
                          program.stream === 'Arts' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300' :
                          'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300'
                        }`}>
                          {program.stream}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400 text-sm">
                        {program.eligibility}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
                          {program.cutoff}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'facilities':
        const facilities = [
          { key: 'hostel', label: 'Hostel Accommodation', icon: Building },
          { key: 'labs', label: 'Laboratory Facilities', icon: BookOpen },
          { key: 'library', label: 'Library', icon: BookOpen },
          { key: 'sports', label: 'Sports Complex', icon: Users }
        ]

        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Campus Facilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {facilities.map(facility => (
                <div
                  key={facility.key}
                  className={`p-4 rounded-xl border-2 ${
                    college.facilities[facility.key]
                      ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                      : 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <facility.icon className={`h-5 w-5 ${
                      college.facilities[facility.key]
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`} />
                    <span className={`font-medium ${
                      college.facilities[facility.key]
                        ? 'text-green-800 dark:text-green-200'
                        : 'text-red-800 dark:text-red-200'
                    }`}>
                      {facility.label}
                    </span>
                    <span className={`text-sm px-2 py-1 rounded ${
                      college.facilities[facility.key]
                        ? 'bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-300'
                    }`}>
                      {college.facilities[facility.key] ? 'Available' : 'Not Available'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'contact':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-white dark:bg-slate-800 rounded-xl">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Phone</div>
                  <div className="font-medium text-slate-900 dark:text-white">
                    {college.contact.phone}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-white dark:bg-slate-800 rounded-xl">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <Mail className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Email</div>
                  <div className="font-medium text-slate-900 dark:text-white">
                    {college.contact.email}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'map':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Location & Directions
            </h3>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="h-5 w-5 text-red-500" />
                <span className="font-medium text-slate-900 dark:text-white">
                  {college.city}, {college.state}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Interactive map and directions would be displayed here in a real application.
              </p>
              <a
                href={college.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30 transition-colors"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link
            to="/colleges"
            className="inline-flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Colleges</span>
          </Link>
        </motion.div>

        {/* College Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-900/20 dark:to-purple-900/20 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-indigo-200/50 dark:border-indigo-700/50"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {college.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-400">
                    {college.city}, {college.state}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {college.rating} / 5.0
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-4 md:mt-0">
              <SaveButton type="colleges" id={college.id} />
              <button
                onClick={handleAddToTimeline}
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
              >
                <Calendar className="h-4 w-4" />
                <span>Add to Timeline</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <PillTabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="justify-center"
          />
        </motion.div>

        {/* Tab Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-slate-200/50 dark:border-slate-700/50"
        >
          {renderTabContent()}
        </motion.div>
      </div>
    </motion.div>
  )
}