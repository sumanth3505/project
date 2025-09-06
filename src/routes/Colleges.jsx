import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { School, Filter } from 'lucide-react'
import SearchInput from '../components/SearchInput'
import FilterBar from '../components/FilterBar'
import CardGrid from '../components/CardGrid'
import CollegeCard from '../components/CollegeCard'
import EmptyState from '../components/EmptyState'
import { colleges } from '../data/colleges'

export default function Colleges() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    stream: '',
    state: '',
    minCutoff: 0,
    sortBy: 'name'
  })

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const clearFilters = () => {
    setFilters({
      stream: '',
      state: '',
      minCutoff: 0,
      sortBy: 'name'
    })
    setSearchTerm('')
  }

  const filteredColleges = useMemo(() => {
    let result = colleges.filter(college => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        const matchesSearch = 
          college.name.toLowerCase().includes(searchLower) ||
          college.city.toLowerCase().includes(searchLower) ||
          college.state.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      // Stream filter
      if (filters.stream) {
        const hasStream = college.programs.some(program => 
          program.stream === filters.stream
        )
        if (!hasStream) return false
      }

      // State filter
      if (filters.state && college.state !== filters.state) {
        return false
      }

      // Cutoff filter
      if (filters.minCutoff > 0) {
        const hasMatchingCutoff = college.programs.some(program => 
          program.cutoff >= filters.minCutoff
        )
        if (!hasMatchingCutoff) return false
      }

      return true
    })

    // Sort results
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'rating':
          return b.rating - a.rating
        case 'cutoff':
          const aMaxCutoff = Math.max(...a.programs.map(p => p.cutoff))
          const bMaxCutoff = Math.max(...b.programs.map(p => p.cutoff))
          return bMaxCutoff - aMaxCutoff
        default:
          return 0
      }
    })

    return result
  }, [searchTerm, filters])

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
              <School className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Government Colleges
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Discover the best government colleges with detailed information about programs, facilities, and admission requirements.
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
            placeholder="Search colleges by name, city, or state..."
            className="max-w-2xl mx-auto"
          />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
          />
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <p className="text-slate-600 dark:text-slate-400">
            Found {filteredColleges.length} colleges
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {filteredColleges.length > 0 ? (
            <CardGrid columns={3}>
              {filteredColleges.map(college => (
                <CollegeCard key={college.id} college={college} />
              ))}
            </CardGrid>
          ) : (
            <EmptyState
              icon={School}
              title="No Colleges Found"
              description={
                searchTerm || Object.values(filters).some(v => v !== '' && v !== 0)
                  ? "Try adjusting your search criteria or filters to find more colleges."
                  : "There are no colleges available at the moment."
              }
              action={
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                >
                  Clear Filters
                </button>
              }
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}