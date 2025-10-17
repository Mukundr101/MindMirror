// src/components/insights/InsightsView.jsx

import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { MoodChart } from './MoodChart';
import { EntryList } from './EntryList';


export const InsightsView = ({ entries, darkMode, onDeleteEntry }) => {
 const [searchQuery, setSearchQuery] = useState('');

 return (
  <div className="space-y-6">
   <MoodChart entries={entries} darkMode={darkMode} />
    
   <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
    <div className="flex gap-4 mb-6">
     <div className="flex-1 relative">
      <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
      <input
       type="text"
       placeholder="Search entries..."
       value={searchQuery}
       onChange={(e) => setSearchQuery(e.target.value)}
       className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors ${
        darkMode 
         ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500' 
         : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
       }`}
      />
     </div>
     <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
      darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
     }`}>
      <Filter className="w-4 h-4" />
      Filter
     </button>
    </div>

    
    <EntryList 
      entries={entries} 
      searchQuery={searchQuery} 
      darkMode={darkMode}
      onDeleteEntry={onDeleteEntry}
    />
   </div>
  </div>
 );
};