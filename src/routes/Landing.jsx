import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Brain, 
  School, 
  Map, 
  Calendar, 
  BookOpen, 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Target
} from 'lucide-react'
import HeroCard from '../components/HeroCard'
import StatBadge from '../components/StatBadge'
import CardGrid from '../components/CardGrid'
import { useStudent } from '../context/StudentContext'

export default function Landing() {
  const navigate = useNavigate()
  const { dispatch } = useStudent()

  useEffect(() => {
    // Add some sample notifications on first load
    const existingNotifications = localStorage.getItem('notifications')
    if (!existingNotifications) {
      const sampleNotifications = [
        {
          id: Date.now() + 1,
          title: 'NEET Registration Opens Soon',
          message: 'NEET UG 2025 registration will open on Jan 30th. Prepare your documents.',
          type: 'exam',
          date: new Date().toISOString(),
          read: false,
          link: '/timeline'
        },
        {
          id: Date.now() + 2,
          title: 'New Study Materials Added',
          message: 'Check out the latest Physics and Chemistry resources in Study Hub.',
          type: 'general',
          date: new Date().toISOString(),
          read: false,
          link: '/study-hub'
        }
      ]

      sampleNotifications.forEach(notification => {
        dispatch({ type: 'ADD_NOTIFICATION', payload: notification })
      })
    }
  }, [dispatch])

  const heroCards = [
    {
      icon: Brain,
      title: 'AI Quiz & Profiling',
      description: 'Discover your aptitudes and interests with our intelligent assessment system.',
      buttonText: 'Start Quiz',
      onClick: () => navigate('/quiz')
    },
    {
      icon: School,
      title: 'Nearby Govt Colleges',
      description: 'Find the best government colleges in your area with detailed information.',
      buttonText: 'Explore Colleges',
      onClick: () => navigate('/colleges')
    },
    {
      icon: Map,
      title: 'Course → Career Map',
      description: 'Visualize your path from courses to career opportunities.',
      buttonText: 'View Career Map',
      onClick: () => navigate('/career-map')
    },
    {
      icon: Calendar,
      title: 'Timeline & Notifications',
      description: 'Stay updated with important deadlines and notifications.',
      buttonText: 'View Timeline',
      onClick: () => navigate('/timeline')
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Digital Guidance Platform
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Empowering Class 10 & 12 students with personalized career guidance, college recommendations, 
            and comprehensive resources for informed decision-making.
          </p>
          
          {/* Impact Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <StatBadge
              icon={TrendingUp}
              label="Enrollment Success"
              value="95%"
              trend="up"
            />
            <StatBadge
              icon={TrendingDown}
              label="Dropout Rate"
              value="-40%"
              trend="down"
            />
            <StatBadge
              icon={Users}
              label="Students Guided"
              value="10K+"
              trend="up"
            />
          </div>
        </motion.div>

        {/* Main Feature Cards */}
        <CardGrid columns={2} className="mb-16">
          {heroCards.map((card, index) => (
            <HeroCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              buttonText={card.buttonText}
              onClick={card.onClick}
            />
          ))}
        </CardGrid>

        {/* Secondary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/50 dark:bg-slate-900/30 backdrop-blur-lg rounded-3xl p-8 border border-slate-200/50 dark:border-slate-700/50"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Additional Resources
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Explore more tools to support your educational journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/study-hub')}
              className="group p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl text-white">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    Study Material Hub
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Access curated study materials and resources
                  </p>
                </div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard')}
              className="group p-6 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-2xl border border-violet-200 dark:border-violet-800 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    My Dashboard
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Track your progress and manage saved items
                  </p>
                </div>
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to Shape Your Future?
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Take the first step towards informed career decisions
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/quiz')}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300"
          >
            Get Started with AI Quiz
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}