import React from 'react';
import { Sparkles } from 'lucide-react';
import { MoodSelector } from './MoodSelector';
import { JournalTextarea } from './JournalTextarea';
import { AnalysisResults } from './AnalysisResults';

export const WriteView = ({
  journalText,

  setJournalText,

  selectedMood,

  setSelectedMood,

  analyzing,

  handleAnalyze,

  currentAnalysis,

  handleNewEntry,

  darkMode,
}) => {
  const maxChars = 1000;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div
        className={`${
          darkMode ? "bg-gray-800" : "bg-white"
        } rounded-2xl shadow-xl p-8 transition-all`}
      >
        <h2
          className={`text-2xl font-semibold mb-6 ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          How are you feeling today?
        </h2>

        <MoodSelector
          selectedMood={selectedMood}
          setSelectedMood={setSelectedMood}
          darkMode={darkMode}
        />

        <JournalTextarea
          journalText={journalText}
          setJournalText={setJournalText}
          maxChars={maxChars}
          analyzing={analyzing}
          darkMode={darkMode}
        />

        <button
          onClick={handleAnalyze}
          disabled={!journalText.trim() || analyzing}
          className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
            analyzing || !journalText.trim()
              ? darkMode
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl"
          }`}
        >
          <Sparkles className="w-5 h-5" />

          {analyzing ? "Analyzing..." : "Analyze My Entry"}
        </button>
      </div>

      <AnalysisResults
        currentAnalysis={currentAnalysis}
        handleNewEntry={handleNewEntry}
        darkMode={darkMode}
      />
    </div>
  );
};
