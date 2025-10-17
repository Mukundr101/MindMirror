

import React from 'react';
import { Trash2 } from 'lucide-react'; 


export const EntryList = ({ entries, searchQuery, darkMode, onDeleteEntry }) => {
 const filteredEntries = entries.filter(entry => 
  entry.text.toLowerCase().includes(searchQuery.toLowerCase())
 );

 return (
  <div className="space-y-4">
   {filteredEntries.length > 0 ? (
 // --- REMOVED .reverse() as App.jsx now sorts entries on creation ---
    filteredEntries.map(entry => (
     <div key={entry.id} className={`p-4 rounded-xl border transition-colors ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
     }`}>
      <div className="flex justify-between items-start mb-2">
       <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        {new Date(entry.date).toLocaleDateString('en-US', { 
         weekday: 'long', 
         year: 'numeric', 
         month: 'long', 
         day: 'numeric' 
        })}
       </span>
       <div className="flex items-center gap-4"> 
        <span className="text-lg">
         {entry.mood <= 3 ? '😢' : entry.mood <= 6 ? '😐' : '😊'}
        </span>
        
        <button
          onClick={() => onDeleteEntry(entry.id)}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          aria-label="Delete entry"
        >
          <Trash2 size={16} />
        </button>
       </div>
      </div>
      <p className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
       {entry.text.substring(0, 150)}{entry.text.length > 150 ? '...' : ''}
      </p>
      {entry.analysis && (
       <div className={`text-sm italic ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
        Emotion: {entry.analysis.emotion}
       </div>
      )}
     </div>
    ))
   ) : (
    <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
     {searchQuery ? 'No entries match your search.' : 'No entries yet. Start writing!'}
    </p>
   )}
  </div>
 );
};