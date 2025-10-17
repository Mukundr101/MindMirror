import React from 'react';
import { Brain } from 'lucide-react';

export const AnalysisResults = ({ currentAnalysis, handleNewEntry, darkMode }) => {

 if (!currentAnalysis) return null;



 return (

  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 space-y-6 animate-in fade-in duration-500`}>

   <h3 className={`text-xl font-semibold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>

    <Brain className="w-6 h-6 text-purple-600" />

    Your Reflection

   </h3>

    

   <div className="space-y-4">

    <div>

     <h4 className={`font-medium mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Dominant Emotion</h4>

     <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} capitalize`}>{currentAnalysis.emotion}</p>

    </div>

     

    <div>

     <h4 className={`font-medium mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Trigger Analysis</h4>

     <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{currentAnalysis.trigger}</p>

    </div>

     

    <div>

     <h4 className={`font-medium mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Perspective & Advice</h4>

     <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{currentAnalysis.advice}</p>

    </div>

     

    <div>

     <h4 className={`font-medium mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Summary</h4>

     <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{currentAnalysis.summary}</p>

    </div>

     

    <div className={`p-4 rounded-xl ${darkMode ? 'bg-purple-900/30 border border-purple-700' : 'bg-purple-50 border border-purple-200'}`}>

     <h4 className={`font-medium mb-2 ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>Tomorrow's Reflection Prompt</h4>

     <p className={`italic ${darkMode ? 'text-purple-200' : 'text-purple-600'}`}>"{currentAnalysis.tomorrowPrompt}"</p>

    </div>

   </div>



   <button

    onClick={handleNewEntry}

    className={`w-full py-3 rounded-xl font-medium transition-colors ${

     darkMode 

      ? 'bg-gray-700 text-white hover:bg-gray-600' 

      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'

    }`}

   >

    Write Another Entry

   </button>

  </div>

 );

};

