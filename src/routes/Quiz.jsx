import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useStudent } from '../context/StudentContext';
import ProgressSteps from '../components/ProgressSteps';

export default function Quiz() {
  const navigate = useNavigate();
  const { state, dispatch } = useStudent();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [streamQuestions, setStreamQuestions] = useState([]);
  const [departmentQuestions, setDepartmentQuestions] = useState([]);
  const [personaQuestions, setPersonaQuestions] = useState([]);

  const [quizData, setQuizData] = useState({
    profile: {
      name: state.profile.name || '',
      age: state.profile.age || '',
      gender: state.profile.gender || '',
      classLevel: state.profile.classLevel || '10',
      location: state.profile.location || { state: '', city: '' }
    },
    aptitude: {},
    interests: {},
    persona: {}
  });

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/quiz/questions');
        setStreamQuestions(response.data.streamQuestions || []);
        setDepartmentQuestions(response.data.departmentQuestions || []);
        setPersonaQuestions(response.data.personaQuestions || []);
      } catch (error) {
        console.error("Failed to fetch quiz questions:", error);
        alert("Could not load quiz questions. Please ensure the backend is running and try again.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const steps = [
    { id: 'profile', label: 'Basic Info' },
    { id: 'aptitude', label: 'Aptitude' },
    { id: 'interests', label: 'Interests' },
    { id: 'persona', label: 'Work Style' },
    { id: 'review', label: 'Review' }
  ];
  const states = ['Delhi', 'Maharashtra', 'Karnataka', 'West Bengal', 'Tamil Nadu', 'Punjab', 'Gujarat', 'Uttar Pradesh', 'Rajasthan', 'Telangana', 'Odisha'];

  const handleNext = () => (currentStep < steps.length - 1) ? setCurrentStep(currentStep + 1) : handleSubmit();
  const handlePrevious = () => (currentStep > 0) && setCurrentStep(currentStep - 1);

  const handleSubmit = async () => {
    setIsLoading(true);
    const payload = {
      aptitudeAnswers: quizData.aptitude,
      interestAnswers: quizData.interests,
      personaAnswers: quizData.persona
    };
    try {
      const response = await axios.post('http://localhost:8080/api/quiz/evaluate', payload);
      const resultsData = response.data;

      // Update the central context
      dispatch({ type: 'UPDATE_PROFILE', payload: { ...quizData.profile, careerPath: resultsData } });
      
      // ⭐️ THE DEFINITIVE FIX - PART 1 ⭐️
      // Save the result to session storage to guarantee it's available on the next page.
      sessionStorage.setItem('careerPathResult', JSON.stringify(resultsData));

      navigate('/results');
    } catch (error) {
      console.error("Error submitting quiz:", error);
      alert("There was an error submitting your answers. Please check the console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuizData = (section, data) => setQuizData(prev => ({ ...prev, [section]: data }));
  const updateAnswer = (section, qId, category) => setQuizData(prev => ({...prev, [section]: { ...prev[section], [qId]: category }}));

  const canProceed = () => {
    if (isLoading && currentStep > 0) return false;
    switch (currentStep) {
      case 0: return quizData.profile.name && quizData.profile.age && quizData.profile.gender && quizData.profile.location.state;
      case 1: return Object.keys(quizData.aptitude).length === streamQuestions.length && streamQuestions.length > 0;
      case 2: return Object.keys(quizData.interests).length === departmentQuestions.length && departmentQuestions.length > 0;
      case 3: return Object.keys(quizData.persona).length === personaQuestions.length && personaQuestions.length > 0;
      case 4: return true;
      default: return false;
    }
  };

  const renderStep = () => {
    const QuestionList = ({ title, questions, answers, onSelect }) => (
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">{title}</h2>
        {isLoading && questions.length === 0 && <div className="text-center py-10"><Loader2 className="h-8 w-8 animate-spin inline-block text-indigo-500"/></div>}
        {questions.map((q, qIndex) => (
          <div key={q.id} className="bg-white/50 dark:bg-slate-800/50 rounded-2xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">{qIndex + 1}. {q.text}</h3>
            <div className="space-y-3">
              {q.options.map((opt, oIndex) => {
                const isSelected = answers[q.id] === opt.category;
                return (
                  <button key={oIndex} onClick={() => onSelect(q.id, opt.category)} className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 ${isSelected ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300'}`}>
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${isSelected ? 'border-indigo-500 bg-indigo-500' : 'border-slate-400'}`}></div>
                      <span className={`${isSelected ? 'text-indigo-700 dark:text-indigo-300 font-semibold' : 'text-slate-700 dark:text-slate-300'}`}>{opt.text}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
    switch (currentStep) {
        case 0: return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Tell us about yourself</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name *</label><input type="text" value={quizData.profile.name} onChange={(e) => updateQuizData('profile', { ...quizData.profile, name: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl" placeholder="Enter your full name"/></div>
                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Age *</label><input type="number" min="14" max="20" value={quizData.profile.age} onChange={(e) => updateQuizData('profile', { ...quizData.profile, age: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl"/></div>
                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gender *</label><select value={quizData.profile.gender} onChange={(e) => updateQuizData('profile', { ...quizData.profile, gender: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl"><option value="">Select Gender</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option></select></div>
                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Class *</label><select value={quizData.profile.classLevel} onChange={(e) => updateQuizData('profile', { ...quizData.profile, classLevel: e.target.value })} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl"><option value="10">Class 10</option><option value="12">Class 12</option></select></div>
                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">State *</label><select value={quizData.profile.location.state} onChange={(e) => updateQuizData('profile', { ...quizData.profile, location: { ...quizData.profile.location, state: e.target.value }})} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl"><option value="">Select State</option>{states.map(state => (<option key={state} value={state}>{state}</option>))}</select></div>
                <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">City</label><input type="text" value={quizData.profile.location.city} onChange={(e) => updateQuizData('profile', { ...quizData.profile, location: { ...quizData.profile.location, city: e.target.value }})} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl" placeholder="Enter your city"/></div>
              </div>
            </div>
        );
      case 1: return <QuestionList title="Aptitude Assessment" questions={streamQuestions} answers={quizData.aptitude} onSelect={(qId, cat) => updateAnswer('aptitude', qId, cat)} />;
      case 2: return <QuestionList title="Interest Assessment" questions={departmentQuestions} answers={quizData.interests} onSelect={(qId, cat) => updateAnswer('interests', qId, cat)} />;
      case 3: return <QuestionList title="Work Style Assessment" questions={personaQuestions} answers={quizData.persona} onSelect={(qId, cat) => updateAnswer('persona', qId, cat)} />;
      case 4: return (
            <div className="space-y-6 text-center">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Review Your Answers</h2>
              <div className="p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl">
                <p className="text-slate-700 dark:text-slate-300">You're all set! Click submit to see your personalized career path.</p>
              </div>
            </div>
        );
      default: return null;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProgressSteps steps={steps} currentStep={currentStep} className="mb-12" />
        <div className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-slate-200/50 dark:border-slate-700/50">
          {renderStep()}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
            <button onClick={handlePrevious} disabled={currentStep === 0 || isLoading} className="flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
              <ArrowLeft className="h-5 w-5" />
              <span>Previous</span>
            </button>
            <button onClick={handleNext} disabled={!canProceed() || isLoading} className="flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
              {isLoading ? (<><Loader2 className="h-5 w-5 animate-spin" /><span>Processing...</span></>) : (<><span>{currentStep === steps.length - 1 ? 'Submit & See Results' : 'Next'}</span><ArrowRight className="h-5 w-5" /></>)}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}