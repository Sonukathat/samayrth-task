import React, { useState } from "react";

export default function Checkcode() {
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const generatePrompt = (inputCode) => {
    return `
You are an expert JavaScript/React code reviewer.
Analyze the following code and return structured feedback:

- Code Review Summary (bullet points)
- Readability & Naming suggestions
- Best Practices
- Performance / Optimization tips
- Provide an Optimized Version of the code
- Explain WHY the optimized version is better

CODE:
${inputCode}
`;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setFeedback(null);

    const prompt = generatePrompt(code);

    // 🔹 Local mock AI response (because real API keys are not used here)
    setTimeout(() => {
      setFeedback({
        summary: [
          "Avoid using var, prefer let/const.",
          "Function can be written more concisely.",
        ],
        readability: ["Add consistent spacing.", "Use meaningful variable names."],
        bestPractices: ["Use arrow functions.", "Avoid console.log in production."],
        performance: ["Avoid unnecessary computations."],
        optimizedCode: "const sum = (a, b) => a + b;",
        explanation: "Arrow functions are shorter and const prevents reassignment.",
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Code Review Tool (Simple JSX)</h2>

      <textarea
        rows={10}
        cols={90}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Paste JavaScript / React code here..."
      ></textarea>

      <br />
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Analyzing..." : "Generate Feedback"}
      </button>

      {feedback && (
        <div style={{ marginTop: "20px" }}>
          <h3>Feedback Summary:</h3>
          <ul>
            {feedback.summary.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Readability & Naming:</h3>
          <ul>
            {feedback.readability.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Best Practices:</h3>
          <ul>
            {feedback.bestPractices.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Performance:</h3>
          <ul>
            {feedback.performance.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Optimized Version:</h3>
          <pre>{feedback.optimizedCode}</pre>

          <h3>Explanation:</h3>
          <p>{feedback.explanation}</p>
        </div>
      )}
    </div>
  );
}
