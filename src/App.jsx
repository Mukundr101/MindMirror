// src/App.jsx

import React, { useState, useEffect } from "react";
import { Header } from "./components/layout/Header";
import { StreakBanner } from "./components/layout/StreakBanner";
import { WriteView } from "./components/write/WriteView";
import { InsightsView } from "./components/insights/InsightsView";
import { SettingsView } from "./components/settings/SettingsView";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { analyzeEntry } from "./services/aiService";
import { calculateStreak } from "./utils/helpers";

const App = () => {
  const [currentView, setCurrentView] = useState("write");
  const [entries, setEntries] = useLocalStorage("mindmirror-entries", []);
  const [settings, setSettings] = useLocalStorage("mindmirror-settings", {
    darkMode: false,
  });
  const [journalText, setJournalText] = useState("");
  const [selectedMood, setSelectedMood] = useState(5);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const darkMode = settings.darkMode;
  const streak = calculateStreak(entries);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleAnalyze = async () => {
    if (!journalText.trim()) return;
    setAnalyzing(true);
    try {
      const analysis = await analyzeEntry(journalText);
      setCurrentAnalysis(analysis);
      const newEntry = {
        id: Date.now(),
        date: new Date().toISOString(),
        text: journalText,
        mood: selectedMood,
        analysis,
        tags: [],
      };
      
      setEntries([newEntry, ...entries]);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setAnalyzing(false);
    }
  };

 
  const handleDeleteEntry = (idToDelete) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      setEntries(entries.filter((entry) => entry.id !== idToDelete));
    }
  };

  const handleNewEntry = () => {
    setJournalText("");
    setSelectedMood(5);
    setCurrentAnalysis(null);
  };

  const toggleDarkMode = () => {
    setSettings({ ...settings, darkMode: !darkMode });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "dark bg-gray-900"
          : "bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50"
      }`}
    >
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        darkMode={darkMode}
      />
      <StreakBanner streak={streak} darkMode={darkMode} />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentView === "write" && (
          <WriteView
            journalText={journalText}
            setJournalText={setJournalText}
            selectedMood={selectedMood}
            setSelectedMood={setSelectedMood}
            analyzing={analyzing}
            handleAnalyze={handleAnalyze}
            currentAnalysis={currentAnalysis}
            handleNewEntry={handleNewEntry}
            darkMode={darkMode}
          />
        )}
        {currentView === "insights" && (
          // --- PASS THE NEW FUNCTION AS A PROP ---
          <InsightsView
            entries={entries}
            darkMode={darkMode}
            onDeleteEntry={handleDeleteEntry}
          />
        )}
        {currentView === "settings" && (
          <SettingsView
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            entries={entries}
            streak={streak}
          />
        )}
      </main>
    </div>
  );
};

export default App;