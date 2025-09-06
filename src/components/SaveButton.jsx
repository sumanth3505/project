import React from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useStudent } from '../context/StudentContext'

export default function SaveButton({ type, id, className = '' }) {
  const { state, dispatch } = useStudent()
  
  const isSaved = state.profile.saved[type]?.includes(id)

  const handleSave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    dispatch({
      type: 'SAVE_ITEM',
      payload: { type, id }
    })
  }

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleSave}
      className={`p-2 rounded-lg transition-all duration-200 ${
        isSaved
          ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/30'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300'
      } ${className}`}
      aria-label={isSaved ? 'Remove from saved' : 'Save item'}
    >
      <Heart 
        className={`h-4 w-4 transition-all duration-200 ${
          isSaved ? 'fill-current' : ''
        }`} 
      />
    </motion.button>
  )
}