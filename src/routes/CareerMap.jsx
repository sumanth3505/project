import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Map, ArrowRight, BookOpen, Target } from 'lucide-react'
import PillTabs from '../components/PillTabs'
import CardGrid from '../components/CardGrid'
import CareerCard from '../components/CareerCard'
import { careers } from '../data/careers'

export default function CareerMap() {
  const [activeStream, setActiveStream] = useState('Science')

  const streams = [
    { id: 'Science', label: 'Science' },
    { id: 'Commerce', label: 'Commerce' },
    { id: 'Arts', label: 'Arts' },
    { id: 'Vocational', label: 'Vocational' }
  ]

  const streamCareers = careers.filter(career => career.stream === activeStream)

  const streamColors = {
    Science: 'from-blue-500 to-cyan-500',
    Commerce: 'from-green-500 to-emerald-500',
    Arts: 'from-purple-500 to-pink-500',
    Vocational: 'from-orange-500 to-red-500'
  }

  const pathSteps = [
    {
      title: 'Choose Stream',
      description: 'Select your preferred stream based on interests and aptitude',
      icon: Target
    },
    {
      title: 'Select Degree',
      description: 'Pick the right undergraduate program for your career goals',
      icon: BookOpen
    },
    {
      title: 'Career Roles',
      description: 'Explore various job opportunities available after graduation',
      icon: Target
    },
    {
      title: 'Next Steps',
      description: 'Follow the roadmap to achieve your career objectives',
      icon: ArrowRight
    }
  ]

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
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white">
              <Map className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Career Roadmap
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Visualize your educational journey from courses to career opportunities. 
            Explore different streams and understand the pathways to your dream job.
          </p>
        </motion.div>

        {/* Career Path Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-800 dark:to-indigo-900/20 rounded-3xl p-8 mb-12 border border-slate-200/50 dark:border-slate-700/50"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Your Career Journey
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {pathSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="relative"
              >
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                      <step.icon className="h-6 w-6" />
                    </div>
                    
                    <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                {index < pathSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <div className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                      <ArrowRight className="h-3 w-3 text-white" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stream Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Explore Career Paths by Stream
          </h2>
          <PillTabs
            tabs={streams}
            activeTab={activeStream}
            onTabChange={setActiveStream}
            className="justify-center mb-8"
          />
        </motion.div>

        {/* Stream Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className={`bg-gradient-to-br ${streamColors[activeStream]} p-1 rounded-3xl`}>
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {activeStream} Stream Overview
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {activeStream === 'Science' && 
                  "Science stream opens doors to careers in technology, healthcare, research, and engineering. With subjects like Physics, Chemistry, Mathematics, and Biology, you'll develop analytical thinking and problem-solving skills essential for innovation-driven careers."
                }
                {activeStream === 'Commerce' && 
                  "Commerce stream prepares you for business, finance, and economic sectors. Through subjects like Accountancy, Economics, and Business Studies, you'll gain knowledge of financial markets, business operations, and economic principles."
                }
                {activeStream === 'Arts' && 
                  "Arts stream offers diverse opportunities in humanities, social sciences, and creative fields. With subjects like History, Political Science, Psychology, and Literature, you'll develop critical thinking, communication, and cultural understanding."
                }
                {activeStream === 'Vocational' && 
                  "Vocational courses focus on practical skills and hands-on training for specific industries. These programs combine theoretical knowledge with practical experience, preparing you for skilled professions and entrepreneurship opportunities."
                }
              </p>
            </div>
          </div>
        </motion.div>

        {/* Career Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStream}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.1 }}
          >
            {streamCareers.length > 0 ? (
              <CardGrid columns={3}>
                {streamCareers.map(career => (
                  <CareerCard key={career.id} career={career} />
                ))}
              </CardGrid>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  No Careers Available
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Career information for {activeStream} stream will be updated soon.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}