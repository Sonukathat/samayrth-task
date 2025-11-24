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
          model: "gemini-2.0-flash", // correct model
          messages: [{ role: "user", content: code }],
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`, // FIXED
          },
        }
      );

      const content = data?.choices?.[0]?.message?.content || "No feedback received.";
      setFeedback(content);
    } catch (err) {
      setFeedback("Error: " + err.message);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">AI Code Reviewer</h1>

        {/* Code Input Box */}
        <div>
          <label className="text-lg font-semibold mb-2 block">
            Paste JavaScript / React Code:
          </label>
          <textarea
            className="w-full h-64 p-4 border rounded-lg shadow-sm focus:ring-2 
            focus:ring-blue-500 font-mono text-sm"
            placeholder="Paste your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            onClick={generateFeedback}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-md shadow 
            hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Feedback"}
          </button>
        </div>

        {/* Output Section */}
        {feedback && (
          <div className="bg-white p-6 rounded-lg shadow-md whitespace-pre-wrap leading-relaxed">
            <h2 className="text-2xl font-bold mb-4">Feedback</h2>
            <div className="text-sm">{feedback}</div>
          </div>
        )}
      </div>
    </div>
  );
}
