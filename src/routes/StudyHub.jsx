import React, { useState, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Filter } from 'lucide-react'
import SearchInput from '../components/SearchInput'
import CardGrid from '../components/CardGrid'
import MaterialCard from '../components/MaterialCard'
import EmptyState from '../components/EmptyState'
import { materials } from '../data/materials'

export default function StudyHub() {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    subject: searchParams.get('subject') || '',
    level: '',
    type: searchParams.get('type') || ''
  })

  const subjects = [...new Set(materials.map(m => m.subject))].sort()
  const types = ['ebook', 'video', 'guide']

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const clearFilters = () => {
    setFilters({
      subject: '',
      level: '',
      type: ''
    })
    setSearchTerm('')
  }

  const filteredMaterials = useMemo(() => {
    return materials.filter(material => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        const matchesSearch = 
          material.title.toLowerCase().includes(searchLower) ||
          material.subject.toLowerCase().includes(searchLower) ||
          material.description.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      // Subject filter
      if (filters.subject && material.subject !== filters.subject) {
        return false
      }

      // Level filter
      if (filters.level && material.level !== filters.level) {
        return false
      }

      // Type filter
      if (filters.type && material.type !== filters.type) {
        return false
      }

      return true
    })
  }, [searchTerm, filters])

  const hasActiveFilters = Object.values(filters).some(value => value !== '') || searchTerm !== ''

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white">
              <BookOpen className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Study Material Hub
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl mx-auto">
            Access curated study materials, ebooks, video lectures, and guides for Class 10 and 12.
            Everything you need to excel in your studies, organized by subject and difficulty level.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <SearchInput
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClear={() => setSearchTerm('')}
            placeholder="Search study materials by title, subject, or description..."
            className="max-w-2xl mx-auto"
          />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Filters
              </h3>
            </div>
            
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Subject Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Subject
              </label>
              <select
                value={filters.subject}
                onChange={(e) => handleFilterChange('subject', e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Subjects</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Class Level
              </label>
              <select
                value={filters.level}
                onChange={(e) => handleFilterChange('level', e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Levels</option>
                <option value="10">Class 10</option>
                <option value="12">Class 12</option>
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Type
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                <option value="ebook">E-books</option>
                <option value="video">Videos</option>
                <option value="guide">Guides</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <p className="text-slate-600 dark:text-slate-400">
            Found {filteredMaterials.length} study materials
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </motion.div>

        {/* Materials Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {filteredMaterials.length > 0 ? (
            <CardGrid columns={3}>
              {filteredMaterials.map(material => (
                <MaterialCard key={material.id} material={material} />
              ))}
            </CardGrid>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="No Study Materials Found"
              description={
                hasActiveFilters
                  ? "Try adjusting your search criteria or filters to find more materials."
                  : "There are no study materials available at the moment."
              }
              action={
                hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                  >
                    Clear Filters
                  </button>
                )
              }
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}