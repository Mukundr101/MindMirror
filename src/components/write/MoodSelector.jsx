
import React from 'react';

export const MoodSelector = ({ selectedMood, setSelectedMood, darkMode }) => {

 return (

  <div className="mb-6">

   <label className={`block text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>

    Current Mood (1-10)

   </label>

   <input

    type="range"

    min="1"

    max="10"

    value={selectedMood}

    onChange={(e) => setSelectedMood(Number(e.target.value))}

    className="w-full h-2 rounded-lg appearance-none cursor-pointer"

    style={{

     background: `linear-gradient(to right, #ef4444 0%, #f59e0b ${(selectedMood - 1) * 11.11}%, #10b981 100%)`

    }}

   />

   <div className="flex justify-between mt-2">

    <span className="text-2xl">😢</span>

    <span className={`text-lg font-semibold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>{selectedMood}</span>

    <span className="text-2xl">😊</span>

   </div>

  </div>

 );

};