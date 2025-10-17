// src/services/aiService.js

export const analyzeEntry = async (text) => {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Make sure to use your environment variable here
        'Authorization': `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`
      },
      body: JSON.stringify({
        model: 'tngtech/deepseek-r1t-chimera:free',
        messages: [
          {
            role: 'system',
            content: `You are an emotional insight assistant. Analyze the user's journal entry and respond ONLY with valid JSON in this exact format:
{
  "emotion": "string (e.g., happy, anxious, sad)",
  "moodScore": number (1-10),
  "trigger": "string describing what caused the emotions",
  "advice": "string with helpful perspective or advice",
  "summary": "string summarizing the entry",
  "tomorrowPrompt": "string with a question for tomorrow"
}`
          },
          {
            role: 'user',
            content: text
          }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const rawContent = data.choices[0].message.content;

    // --- START OF FIX ---
    // Find the first '{' and the last '}' to isolate the JSON object
    const jsonStart = rawContent.indexOf('{');
    const jsonEnd = rawContent.lastIndexOf('}');

    if (jsonStart !== -1 && jsonEnd !== -1) {
      const jsonString = rawContent.substring(jsonStart, jsonEnd + 1);
      return JSON.parse(jsonString); // Parse only the extracted JSON string
    } else {
      // If we can't find a JSON object, throw an error to trigger the catch block
      throw new Error("No valid JSON object found in the AI's response.");
    }
    // --- END OF FIX ---
    
  } catch (error) {
    console.error('AI Analysis failed:', error);
    // Fallback to mock analysis
    return {
      emotion: 'neutral',
      moodScore: 5,
      trigger: 'Unable to analyze at this time',
      advice: 'Keep journaling - your reflections are valuable!',
      summary: 'Entry recorded successfully.',
      tomorrowPrompt: 'How are you feeling today?'
    };
  }
};