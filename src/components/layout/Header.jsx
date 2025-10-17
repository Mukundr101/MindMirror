import React from "react";
import { Brain, Edit3, TrendingUp, Settings } from "lucide-react";
export const Header = ({ currentView, setCurrentView, darkMode }) => {
  const NavButton = ({ view, icon: Icon, label }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        currentView === view
          ? darkMode
            ? "bg-purple-600 text-white"
            : "bg-purple-600 text-white"
          : darkMode
          ? "text-gray-300 hover:bg-gray-700"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      <Icon className="w-4 h-4" />

      {label}
    </button>
  );

  return (
    <header
      className={`${
        darkMode
          ? "bg-gray-800 border-gray-700"
          : "bg-white/80 backdrop-blur-sm"
      } border-b sticky top-0 z-10`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain
            className={`w-8 h-8 ${
              darkMode ? "text-purple-400" : "text-purple-600"
            }`}
          />

          <h1
            className={`text-2xl font-bold ${
              darkMode ? "text-white" : "text-gray-800"
            }`}
          >
            MindMirror
          </h1>
        </div>

        <nav className="flex items-center gap-4">
          <NavButton view="write" icon={Edit3} label="Write" />

          <NavButton view="insights" icon={TrendingUp} label="Insights" />

          <NavButton view="settings" icon={Settings} />
        </nav>
      </div>
    </header>
  );
};
