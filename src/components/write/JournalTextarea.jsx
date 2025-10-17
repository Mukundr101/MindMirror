
import React from 'react';
export const JournalTextarea = ({ journalText, setJournalText, maxChars, analyzing, darkMode }) => {

 return (

  <div className="mb-4">

   <textarea

    value={journalText}

    onChange={(e) => setJournalText(e.target.value.slice(0, maxChars))}

    placeholder="Write about your day, thoughts, or feelings..."

    className={`w-full h-64 p-4 rounded-xl border-2 transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 ${

     darkMode 

      ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500' 

      : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'

    }`}

    disabled={analyzing}

   />

   <div className={`text-sm mt-2 text-right ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>

    {journalText.length} / {maxChars}

   </div>

  </div>

 );

};

