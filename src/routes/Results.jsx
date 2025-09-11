import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { User, MapPin, Award, TrendingUp, Sparkles, BrainCircuit, Loader2, BookCopy, Briefcase, GraduationCap, Star } from 'lucide-react';
import { useStudent } from '../context/StudentContext';

// This is a new component for each animated step in our journey
const RoadmapMilestone = ({ step, index }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    const cardVariants = {
        hidden: { opacity: 0, x: index % 2 === 0 ? -100 : 100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const cardStyles = {
        academics: 'from-blue-500 to-sky-400',
        persona: 'from-purple-500 to-indigo-500',
        career: 'from-amber-500 to-orange-500',
    };
    
    // A map to get the correct icon component from the string name sent by the backend
    const iconMap = {
        BookCopy: <BookCopy className="w-8 h-8 text-white/90" />,
        GraduationCap: <GraduationCap className="w-8 h-8 text-white/90" />,
        Star: <Star className="w-8 h-8 text-white/90" />,
        Briefcase: <Briefcase className="w-8 h-8 text-white/90" />,
    };

    const style = cardStyles[step.type] || cardStyles.academics;
    const icon = iconMap[step.icon] || <BookCopy className="w-8 h-8 text-white/90" />;

    return (
        <motion.div
            ref={ref}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex items-center w-full z-10"
        >
            {/* Alternating layout for cards on left/right of timeline */}
            {index % 2 === 1 && <div className="flex-1"></div>}
            <div className="flex-shrink-0 w-24 flex justify-center">
                <div className={`w-4 h-4 rounded-full ${isInView ? 'bg-indigo-400 ring-4 ring-indigo-400/30' : 'bg-slate-300 dark:bg-slate-600'} transition-all duration-500`}></div>
            </div>

            <div className={`p-6 rounded-2xl shadow-2xl text-white bg-gradient-to-br w-[400px] ${style}`}>
                <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/20 rounded-lg">
                        {icon}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-white">{step.title}</h3>
                        <p className="text-white/80">{step.subtitle}</p>
                    </div>
                </div>
            </div>

            {index % 2 === 0 && <div className="flex-1"></div>}
        </motion.div>
    );
};


export default function Results() {
  const { state } = useStudent();
  const { profile } = state;
  const [careerPath, setCareerPath] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedProfile = JSON.parse(localStorage.getItem('studentProfile'));
      if (storedProfile && storedProfile.careerPath) {
        setCareerPath(storedProfile.careerPath);
      }
    } catch (e) { console.error("Could not parse profile from localStorage", e); }
    setIsLoading(false);
  }, []);

  const personaDescriptions = {
    Builder: "You are a hands-on creator who thrives on building tangible solutions and bringing ideas to life.",
    Analyst: "You are a data-driven thinker who excels at finding the root cause of problems and making logical decisions.",
    Leader: "You are a natural organizer who inspires and motivates teams to work together towards a common goal.",
    Communicator: "You are a persuasive storyteller who excels at marketing ideas and getting buy-in from others."
  };

  if (isLoading) {
    return (<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-indigo-500" /></div>);
  }
  
  if (!careerPath || !careerPath.roadmap) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Quiz Results Not Found</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">Please complete the quiz to generate your path.</p>
          <Link to="/quiz" className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl">Take Quiz</Link>
        </div>
      </div>
    );
  }
  
  // ⭐️ THIS IS THE CORRECT, COMPLETE COMPONENT THAT WAS BROKEN BEFORE ⭐️
  const StatCard = ({ icon, title, value, confidence, gradient }) => (
    <div className={`p-6 rounded-2xl shadow-lg bg-white/70 dark:bg-slate-800/50`}>
      <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-200 flex items-center mb-2">{icon}{title}</h3>
      <p className={`text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${gradient}`}>{value}</p>
      {confidence && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Confidence: <strong>{(confidence * 100).toFixed(0)}%</strong></p>}
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-slate-900/20 dark:to-purple-900/20 p-8 rounded-3xl mb-8">
            <div className="flex items-center space-x-4">
                <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white"><User className="h-8 w-8" /></div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Your Personalized Path, {profile.name}</h1>
                    <div className="flex items-center space-x-4 text-slate-600 dark:text-slate-400 mt-1"><MapPin className="h-4 w-4" /><span>{profile.location?.city}, {profile.location?.state}</span></div>
                </div>
            </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <StatCard icon={<Award className="h-5 w-5 mr-2 text-indigo-500"/>} title="Predicted Stream" value={careerPath.stream} confidence={careerPath.streamConfidence} gradient="from-indigo-500 to-purple-600"/>
          <StatCard icon={<TrendingUp className="h-5 w-5 mr-2 text-emerald-500"/>} title="Predicted Department" value={careerPath.department} confidence={careerPath.departmentConfidence} gradient="from-emerald-500 to-green-500"/>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/50 p-6 rounded-2xl shadow-lg border-slate-200/50 mb-12 text-center">
            <h3 className="font-semibold text-lg flex items-center justify-center mb-2"><BrainCircuit className="h-6 w-6 mr-2 text-amber-500"/> Your AI-Generated Persona</h3>
            <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-red-500 mb-2">{careerPath.persona}</p>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{personaDescriptions[careerPath.persona]}</p>
        </div>

        <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10 text-center">Your Animated Career Journey</h2>
            <div className="relative flex flex-col items-center space-y-8 py-4">
                <div className="absolute top-0 left-1/2 w-1 h-full bg-slate-200 dark:bg-slate-700 -translate-x-1/2"></div>
                {careerPath.roadmap && careerPath.roadmap.map((step, index) => (
                    <RoadmapMilestone key={index} step={step} index={index} />
                ))}
            </div>
        </div>

        <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center"><Sparkles className="h-6 w-6 mr-3 text-rose-500"/>Top Career Role Matches</h2>
            <div className="space-y-4">
                {careerPath.roles && careerPath.roles.map((role, index) => (
                    <motion.div key={index} whileHover={{ scale: 1.03 }} className="bg-white/70 dark:bg-slate-800/50 p-5 rounded-xl shadow-md flex justify-between items-center">
                        <span className="font-semibold text-lg text-slate-800 dark:text-slate-200">{role.roleName}</span>
                        <span className="text-sm font-bold text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">{(role.confidence * 100).toFixed(0)}% Match</span>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </motion.div>
  );
}