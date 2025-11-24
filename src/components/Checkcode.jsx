import { useState } from "react";
import axios from "axios";

export default function Checkcode() {
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generateFeedback() {
    if (!code.trim()) return;

    setLoading(true);
    setFeedback(null);

    try {
      const { data } = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions?key=${API_KEY}`,
        {
          model: "gemini-2.0-flash",
          messages: [{ role: "user", content: code }],
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`,
          },
        }
      );

      const content = data?.choices?.[0]?.message?.content || "No feedback received.";
      setFeedback(content);
    } catch (err) {
      setFeedback("❌ Error: " + err.message);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex items-center justify-center p-6">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-3xl">
        
        <h1 className="text-4xl font-extrabold text-center text-white tracking-wider mb-6">
          🚀 AI Code Reviewer
        </h1>

        {/* Text Input */}
        <label className="text-white/90 font-medium mb-2 block">
          Paste JavaScript / React Code:
        </label>

        <textarea
          className="w-full h-60 p-4 bg-black/20 border border-white/30 rounded-xl text-white font-mono shadow-inner focus:ring-4 focus:ring-blue-400 outline-none transition"
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        ></textarea>

        {/* Button */}
        <button
          onClick={generateFeedback}
          disabled={loading}
          className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg text-white text-lg font-semibold hover:scale-105 transition disabled:opacity-50"
        >
          {loading ? "⏳ Analyzing..." : "✨ Generate Feedback"}
        </button>

        {/* Feedback output */}
        {feedback && (
          <div className="mt-8 bg-white/20 p-6 rounded-xl shadow-md text-white whitespace-pre-wrap text-sm leading-relaxed border border-white/30">
            <h2 className="text-2xl font-bold mb-3 text-yellow-300 underline">
              📌 Feedback
            </h2>
            {feedback}
          </div>
        )}
      </div>
    </div>
  );
}
