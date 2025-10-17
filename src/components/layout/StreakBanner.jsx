import React from 'react';
import { Calendar } from 'lucide-react';

export const StreakBanner = ({ streak, darkMode }) => {

 if (streak === 0) return null;

  

 return (

  <div className={`${darkMode ? 'bg-gradient-to-r from-purple-900 to-pink-900' : 'bg-gradient-to-r from-purple-500 to-pink-500'} text-white py-2`}>

   <div className="max-w-6xl mx-auto px-4 flex items-center justify-center gap-2">

    <Calendar className="w-4 h-4" />

    <span className="text-sm font-medium">🔥 {streak} day streak! Keep it up!</span>

   </div>

  </div>

 );

};