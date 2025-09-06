import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import ProgressSteps from '../components/ProgressSteps'
import { useStudent } from '../context/StudentContext'
import { calculateQuizScore } from '../utils/formatters'

export default function Quiz() {
  const navigate = useNavigate()
  const { state, dispatch } = useStudent()
  const [currentStep, setCurrentStep] = useState(0)
  const [quizData, setQuizData] = useState({
    profile: {
      name: state.profile.name || '',
      age: state.profile.age || '',
      gender: state.profile.gender || '',
      classLevel: state.profile.classLevel || '10',
      location: state.profile.location || { state: '', city: '' }
    },
    aptitude: [],
    interests: []
  })

  const steps = [
    { id: 'profile', label: 'Basic Info', description: 'Personal details' },
    { id: 'aptitude', label: 'Aptitude', description: 'Skills assessment' },
    { id: 'interests', label: 'Interests', description: 'What excites you' },
    { id: 'review', label: 'Review', description: 'Confirm answers' }
  ]

  const aptitudeQuestions = [
    {
      id: 1,
      question: "Which subject do you find most interesting?",
      options: [
        { text: "Mathematics & Physics", category: "Science", weight: 2 },
        { text: "Economics & Business", category: "Commerce", weight: 2 },
        { text: "History & Literature", category: "Arts", weight: 2 },
        { text: "Practical Skills & Crafts", category: "Vocational", weight: 2 }
      ]
    },
    {
      id: 2,
      question: "What type of problems do you enjoy solving?",
      options: [
        { text: "Logical & Mathematical", category: "Science", weight: 2 },
        { text: "Financial & Analytical", category: "Commerce", weight: 2 },
        { text: "Creative & Conceptual", category: "Arts", weight: 2 },
        { text: "Hands-on & Practical", category: "Vocational", weight: 2 }
      ]
    },
    {
      id: 3,
      question: "In group projects, you prefer to:",
      options: [
        { text: "Research & analyze data", category: "Science", weight: 1 },
        { text: "Manage budget & planning", category: "Commerce", weight: 1 },
        { text: "Lead discussions & present", category: "Arts", weight: 1 },
        { text: "Build & create solutions", category: "Vocational", weight: 1 }
      ]
    }
  ]

  const interestOptions = [
    { id: 'technology', label: 'Technology & Innovation', category: 'Science' },
    { id: 'healthcare', label: 'Healthcare & Medicine', category: 'Science' },
    { id: 'finance', label: 'Finance & Banking', category: 'Commerce' },
    { id: 'business', label: 'Business & Entrepreneurship', category: 'Commerce' },
    { id: 'arts', label: 'Arts & Design', category: 'Arts' },
    { id: 'social', label: 'Social Work & NGOs', category: 'Arts' },
    { id: 'sports', label: 'Sports & Fitness', category: 'Vocational' },
    { id: 'cooking', label: 'Culinary Arts', category: 'Vocational' }
  ]

  const states = ['Delhi', 'Maharashtra', 'Karnataka', 'West Bengal', 'Tamil Nadu', 'Punjab', 'Gujarat', 'Uttar Pradesh', 'Rajasthan', 'Telangana', 'Odisha']

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleSubmit()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // Calculate quiz results
    const allAnswers = [...quizData.aptitude, ...quizData.interests.map(interest => {
      const option = interestOptions.find(opt => opt.id === interest)
      return { category: option?.category, weight: 1 }
    })]

    const results = calculateQuizScore(allAnswers)
    
    // Update profile
    const updatedProfile = {
      ...quizData.profile,
      streamsRanked: results.streamsRanked,
      quizScore: {
        aptitude: results.aptitude,
        interests: quizData.interests
      }
    }

    dispatch({
      type: 'UPDATE_PROFILE',
      payload: updatedProfile
    })

    // Add notification about quiz completion
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now(),
        title: 'Quiz Completed Successfully!',
        message: 'Your personalized recommendations are ready. Check your results.',
        type: 'general',
        date: new Date().toISOString(),
        read: false,
        link: '/results'
      }
    })

    navigate('/results')
  }

  const updateQuizData = (section, data) => {
    setQuizData(prev => ({
      ...prev,
      [section]: data
    }))
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return quizData.profile.name && quizData.profile.age && quizData.profile.gender && quizData.profile.location.state
      case 1:
        return quizData.aptitude.length === aptitudeQuestions.length
      case 2:
        return quizData.interests.length > 0
      case 3:
        return true
      default:
        return false
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Tell us about yourself
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={quizData.profile.name}
                  onChange={(e) => updateQuizData('profile', { ...quizData.profile, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Age *
                </label>
                <input
                  type="number"
                  min="14"
                  max="20"
                  value={quizData.profile.age}
                  onChange={(e) => updateQuizData('profile', { ...quizData.profile, age: e.target.value })}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Gender *
                </label>
                <select
                  value={quizData.profile.gender}
                  onChange={(e) => updateQuizData('profile', { ...quizData.profile, gender: e.target.value })}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Class *
                </label>
                <select
                  value={quizData.profile.classLevel}
                  onChange={(e) => updateQuizData('profile', { ...quizData.profile, classLevel: e.target.value })}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="10">Class 10</option>
                  <option value="12">Class 12</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  State *
                </label>
                <select
                  value={quizData.profile.location.state}
                  onChange={(e) => updateQuizData('profile', { 
                    ...quizData.profile, 
                    location: { ...quizData.profile.location, state: e.target.value }
                  })}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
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
                  value={quizData.profile.location.city}
                  onChange={(e) => updateQuizData('profile', { 
                    ...quizData.profile, 
                    location: { ...quizData.profile.location, city: e.target.value }
                  })}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter your city"
                />
              </div>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Aptitude Assessment
            </h2>
            
            {aptitudeQuestions.map((question, qIndex) => (
              <div key={question.id} className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  {qIndex + 1}. {question.question}
                </h3>
                
                <div className="space-y-3">
                  {question.options.map((option, oIndex) => {
                    const isSelected = quizData.aptitude.find(a => 
                      a.questionId === question.id && a.selectedOption === oIndex
                    )
                    
                    return (
                      <button
                        key={oIndex}
                        onClick={() => {
                          const newAptitude = quizData.aptitude.filter(a => a.questionId !== question.id)
                          newAptitude.push({
                            questionId: question.id,
                            selectedOption: oIndex,
                            category: option.category,
                            weight: option.weight
                          })
                          updateQuizData('aptitude', newAptitude)
                        }}
                        className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full border-2 ${
                            isSelected
                              ? 'border-indigo-500 bg-indigo-500'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}>
                            {isSelected && <Check className="h-2 w-2 text-white mx-auto" />}
                          </div>
                          <span>{option.text}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              What interests you?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Select all areas that interest you (choose at least one):
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {interestOptions.map((interest) => {
                const isSelected = quizData.interests.includes(interest.id)
                
                return (
                  <button
                    key={interest.id}
                    onClick={() => {
                      const newInterests = isSelected
                        ? quizData.interests.filter(i => i !== interest.id)
                        : [...quizData.interests, interest.id]
                      updateQuizData('interests', newInterests)
                    }}
                    className={`p-4 text-left rounded-xl border-2 transition-all duration-200 ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded border-2 ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-500'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}>
                        {isSelected && <Check className="h-3 w-3 text-white" />}
                      </div>
                      <div>
                        <div className="font-medium">{interest.label}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-500">
                          {interest.category} stream
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Review Your Answers
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Personal Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="font-medium">Name:</span> {quizData.profile.name}</div>
                  <div><span className="font-medium">Age:</span> {quizData.profile.age}</div>
                  <div><span className="font-medium">Gender:</span> {quizData.profile.gender}</div>
                  <div><span className="font-medium">Class:</span> {quizData.profile.classLevel}</div>
                  <div><span className="font-medium">State:</span> {quizData.profile.location.state}</div>
                  <div><span className="font-medium">City:</span> {quizData.profile.location.city || 'Not specified'}</div>
                </div>
              </div>

              <div className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Aptitude Responses
                </h3>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {quizData.aptitude.length} questions answered
                </div>
              </div>

              <div className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Selected Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {quizData.interests.map(interestId => {
                    const interest = interestOptions.find(opt => opt.id === interestId)
                    return (
                      <span key={interestId} className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-full text-sm">
                        {interest?.label}
                      </span>
                    )
                  })}
                </div>
              </div>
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <ProgressSteps
          steps={steps}
          currentStep={currentStep}
          className="mb-12"
        />

        {/* Quiz Content */}
        <div className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-slate-200/50 dark:border-slate-700/50">
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                currentStep === 0
                  ? 'text-slate-400 cursor-not-allowed'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                canProceed()
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>{currentStep === steps.length - 1 ? 'Submit Quiz' : 'Next'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}