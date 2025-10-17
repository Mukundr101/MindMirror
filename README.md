# 🧠 MindMirror - AI Self-Reflection Journal

<div align="center">

![MindMirror Logo](https://img.shields.io/badge/MindMirror-AI%20Journal-8b5cf6?style=for-the-badge&logo=brain&logoColor=white)

**A beautiful, privacy-first journaling app that helps you understand yourself through AI-powered insights.**

[![React](https://img.shields.io/badge/React-18.x-61dafb?style=flat&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646cff?style=flat&logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat)](LICENSE)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [API Setup](#-api-setup) • [Contributing](#-contributing)

</div>

---

## 📖 About

MindMirror is not just another note-taking app. It's your personal reflection companion that uses AI to help you:
- 🎯 Identify emotional patterns
- 💡 Gain perspective on your thoughts
- 📊 Track your mood over time
- 🌱 Build a consistent journaling habit

**Privacy First:** All your entries are stored locally in your browser. No servers, no tracking, no data collection.

---

## ✨ Features

### 📝 Core Features
- **Daily Journal Input** - Beautiful, calming UI with mood tracking (1-10 scale)
- **AI Reflection Engine** - Get insights on emotions, triggers, and coping strategies
- **Mood Visualization** - Interactive charts showing your emotional trends
- **Personalized Prompts** - AI-generated reflection questions for tomorrow
- **Smart Search** - Find past entries quickly and easily

### 🎨 User Experience
- **🌓 Dark Mode** - Easy on the eyes, day or night
- **🔥 Streak Tracking** - Stay motivated with your journaling streak
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **⚡ Fast & Lightweight** - Built with modern React and Vite
- **🔒 100% Private** - No backend, no analytics, just you and your thoughts

---

## 🎬 Demo

### Screenshots

**Write View - Light Mode**
```
┌─────────────────────────────────────────────┐
│  🧠 MindMirror    Write | Insights | ⚙️     │
├─────────────────────────────────────────────┤
│  🔥 5 day streak! Keep it up!               │
├─────────────────────────────────────────────┤
│                                             │
│  How are you feeling today?                 │
│                                             │
│  Current Mood (1-10): [========] 7 😊       │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │ Write about your day, thoughts, or    │ │
│  │ feelings...                           │ │
│  │                                       │ │
│  └───────────────────────────────────────┘ │
│                              245 / 1000     │
│                                             │
│  [✨ Analyze My Entry]                      │
│                                             │
└─────────────────────────────────────────────┘
```

**Insights View - Mood Chart**
```
┌─────────────────────────────────────────────┐
│  Mood Trends (Last 7 Days)                  │
│                                             │
│  10 ┤                          ●            │
│   9 ┤                    ●                  │
│   8 ┤              ●                        │
│   7 ┤        ●                              │
│   6 ┤  ●                                    │
│     └─────────────────────────────────────  │
│      Mon  Tue  Wed  Thu  Fri  Sat  Sun     │
└─────────────────────────────────────────────┘
```

---




## 📁 Project Structure

```
mindmirror/
├── public/                      # Static assets
├── src/
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   ├── index.css               # Global styles (Tailwind)
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js  # Custom localStorage hook
│   │
│   ├── services/
│   │   └── aiService.js        # AI API integration
│   │
│   ├── utils/
│   │   └── helpers.js          # Helper functions
│   │
│   └── components/
│       ├── layout/
│       │   ├── Header.jsx      # Navigation header
│       │   └── StreakBanner.jsx # Streak counter
│       │
│       ├── write/
│       │   ├── WriteView.jsx        # Main write view
│       │   ├── MoodSelector.jsx     # Mood slider
│       │   ├── JournalTextarea.jsx  # Text input
│       │   └── AnalysisResults.jsx  # AI insights display
│       │
│       ├── insights/
│       │   ├── InsightsView.jsx     # Main insights view
│       │   ├── MoodChart.jsx        # Mood visualization
│       │   └── EntryList.jsx        # Past entries
│       │
│       └── settings/
│           └── SettingsView.jsx     # Settings page
│
├── package.json                # Dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
└── README.md                  # You are here!
```

---







⚠️ **IMPORTANT:** Never commit your API key to GitHub!

**For Development:**
Create a `.env` file:
```env
VITE_OPENAI_API_KEY=sk-your-api-key-here
```

Update `aiService.js`:
```javascript
'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
```

Add to `.gitignore`:
```
.env
.env.local
```

**For Production:**
Use environment variables in your hosting platform (Vercel, Netlify, etc.)

---

## 🎮 Usage

### Writing Your First Entry

1. **Select Your Mood** - Use the slider (1-10)
2. **Write Your Thoughts** - Type up to 1000 characters
3. **Click "Analyze My Entry"** - Get AI insights
4. **Review Your Reflection** - See emotions, triggers, and advice

### Tracking Your Progress

1. Go to **Insights** tab
2. View your mood chart (last 7 days)
3. Search through past entries
4. Identify patterns and trends

### Customizing Settings

1. Go to **Settings** tab
2. Toggle dark mode
3. View your stats (total entries, streak)
4. Check privacy information

---

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Adding New Features

#### Example: Adding a Tag System

1. **Create Component**
```bash
touch src/components/write/TagSelector.jsx
```

2. **Implement Component**
```javascript
export const TagSelector = ({ tags, setTags }) => {
  // Your tag logic here
};
```

3. **Import in WriteView**
```javascript
import { TagSelector } from './TagSelector';
```

4. **Use in WriteView**
```jsx
<TagSelector tags={tags} setTags={setTags} />
```

---

## 🧪 Testing

```bash
# Run tests (when implemented)
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

---


## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Reporting Bugs

1. Check if the bug is already reported in [Issues](https://github.com/yourusername/mindmirror/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots (if applicable)

### Suggesting Features

1. Open an issue with the `enhancement` label
2. Describe the feature and why it would be useful
3. Include mockups or examples if possible

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit (`git commit -m 'Add amazing feature'`)
5. Push (`git push origin feature/amazing-feature`)
6. Open a Pull Request

---


---

## 🙏 Acknowledgments

- **React Team** - For the amazing framework
- **Tailwind CSS** - For the beautiful styling system
- **Recharts** - For the elegant charting library
- **Lucide** - For the gorgeous icons
- **OpenRouter** - For the powerful AI capabilities

---

## 📧 Contact & Support

- **GitHub Issues:** [Report a bug](https://github.com/yourusername/mindmirror/issues)
- **Email:** your.email@example.com
- **Twitter:** [@yourusername](https://twitter.com/yourusername)

---
---

## 💖 Support This Project

If MindMirror helps you on your self-reflection journey, consider:

- ⭐ Starring this repository
- 🐛 Reporting bugs or suggesting features
- 🔄 Sharing with friends who might benefit


---

<div align="center">

**Made with 💜 for mental wellness and self-reflection**

[⬆ Back to Top](#-mindmirror---ai-self-reflection-journal)

</div>