import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


export const MoodChart = ({ entries, darkMode }) => {

 const moodData = entries.slice(-7).map((entry) => ({

  day: new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' }),

  mood: entry.analysis?.moodScore || entry.mood,

 }));



 return (

  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>

   <h2 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>

    Mood Trends (Last 7 Days)

   </h2>

    

   {moodData.length > 0 ? (

    <ResponsiveContainer width="100%" height={300}>

     <LineChart data={moodData}>

      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />

      <XAxis dataKey="day" stroke={darkMode ? '#9ca3af' : '#6b7280'} />

      <YAxis domain={[0, 10]} stroke={darkMode ? '#9ca3af' : '#6b7280'} />

      <Tooltip 

       contentStyle={{ 

        backgroundColor: darkMode ? '#1f2937' : '#ffffff',

        border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,

        borderRadius: '8px',

        color: darkMode ? '#fff' : '#000'

       }}

      />

      <Line type="monotone" dataKey="mood" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', r: 6 }} />

     </LineChart>

    </ResponsiveContainer>

   ) : (

    <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>

     Start journaling to see your mood trends!

    </p>

   )}

  </div>

 );

};