import React from 'react';
import { Moon, Sun } from 'lucide-react';

export const SettingsView = ({ darkMode, toggleDarkMode, entries, streak }) => {

 return (

  <div className="max-w-2xl mx-auto">

   <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8`}>

    <h2 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>

     Settings

    </h2>

     

    <div className="space-y-6">

     <div className="flex items-center justify-between">

      <div className="flex items-center gap-3">

       {darkMode ? <Moon className="w-5 h-5 text-purple-400" /> : <Sun className="w-5 h-5 text-yellow-500" />}

       <div>

        <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>Dark Mode</h3>

        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>

         Switch between light and dark themes

        </p>

       </div>

      </div>

      <button

       onClick={toggleDarkMode}

       className={`relative w-14 h-8 rounded-full transition-colors ${

        darkMode ? 'bg-purple-600' : 'bg-gray-300'

       }`}

      >

       <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${

        darkMode ? 'transform translate-x-6' : ''

       }`} />

      </button>

     </div>



     <div className={`pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>

      <h3 className={`font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Your Stats</h3>

      <div className="grid grid-cols-2 gap-4">

       <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>

        <p className={`text-2xl font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>{entries.length}</p>

        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Entries</p>

       </div>

       <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>

        <p className={`text-2xl font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>{streak}</p>

        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Day Streak</p>

       </div>

      </div>

     </div>



     <div className={`p-4 rounded-xl ${darkMode ? 'bg-green-900/20 border border-green-700' : 'bg-green-50 border border-green-200'}`}>

      <h4 className={`font-medium mb-2 ${darkMode ? 'text-green-300' : 'text-green-700'}`}>🔒 Your Privacy</h4>

      <p className={`text-sm ${darkMode ? 'text-green-200' : 'text-green-600'}`}>

       All entries are stored locally in your browser. No data is sent to any server.

      </p>

     </div>

    </div>

   </div>

  </div>

 );

};