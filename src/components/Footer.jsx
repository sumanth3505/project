import React from 'react'
import { Link } from 'react-router-dom'
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">EduGuide</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Empowering Class 10/12 students with personalized guidance for their academic and career journey.
            </p>
            <div className="flex space-x-2">
              <div className="flex items-center text-slate-400 text-sm">
                <Mail className="h-4 w-4 mr-2" />
                contact@eduguide.in
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/quiz" className="block text-slate-400 hover:text-white transition-colors">
                Career Quiz
              </Link>
              <Link to="/colleges" className="block text-slate-400 hover:text-white transition-colors">
                Find Colleges
              </Link>
              <Link to="/career-map" className="block text-slate-400 hover:text-white transition-colors">
                Career Mapping
              </Link>
              <Link to="/timeline" className="block text-slate-400 hover:text-white transition-colors">
                Important Dates
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <div className="space-y-2">
              <Link to="/study-hub" className="block text-slate-400 hover:text-white transition-colors">
                Study Materials
              </Link>
              <a href="#" className="block text-slate-400 hover:text-white transition-colors">
                Exam Preparation
              </a>
              <a href="#" className="block text-slate-400 hover:text-white transition-colors">
                Scholarships
              </a>
              <a href="#" className="block text-slate-400 hover:text-white transition-colors">
                Guidance Videos
              </a>
            </div>
          </div>

          {/* Support */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <div className="space-y-2">
              <a href="#" className="block text-slate-400 hover:text-white transition-colors">
                Help Center
              </a>
              <a href="#" className="block text-slate-400 hover:text-white transition-colors">
                Contact Us
              </a>
              <a href="#" className="block text-slate-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-slate-400 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2025 EduGuide Platform. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm mt-2 sm:mt-0">
            Made with ❤️ for students across India
          </p>
        </div>
      </div>
    </footer>
  )
}