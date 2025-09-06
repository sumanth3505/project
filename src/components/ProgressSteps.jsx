import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function ProgressSteps({ steps, currentStep, className = '' }) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep
        const isUpcoming = index > currentStep

        return (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="relative">
              <motion.div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-500 text-white'
                    : isCurrent
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 border-indigo-500 text-white'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400'
                }`}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                }}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </motion.div>

              {/* Step Label */}
              <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-center min-w-max">
                <div className={`text-sm font-medium ${
                  isCompleted || isCurrent
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}>
                  {step.label}
                </div>
                {step.description && (
                  <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                    {step.description}
                  </div>
                )}
              </div>
            </div>

            {/* Connection Line */}
            {index < steps.length - 1 && (
              <div className="flex-1 px-4">
                <div className={`h-0.5 transition-colors duration-300 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : 'bg-slate-300 dark:bg-slate-600'
                }`} />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}