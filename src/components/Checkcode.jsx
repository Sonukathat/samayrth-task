import { useEffect, useState } from "react"
import axios from 'axios'

function Checkcode() {
    
     const API_KEY = import.meta.env.VITE_GEMINI_KEY;

    const [input, setInput] = useState("");
    const [feedback, setFeedback] = useState("");


    const handleGenerate = async () => {
        try {
            const res = await axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
                contents: [
                    {
                        parts: [{ text: input }]
                    }
                ]
            });
            console.log(res.data);
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div>
                <input type="textarea" value={input} onChange={(e) => setInput(e.target.value)} />
                <button onClick={handleGenerate}>Generate feedback</button>

            </div>
            <div>
                <section>
                    <h2>Feedback Summary:</h2>
                    <p></p>
                </section>
                <section>
                    <h2>Improved Version:</h2>
                    <p></p>
                </section>
                <section>
                    <h2>Explanation:</h2>
                    <p></p>
                </section>
            </div>
        </>
    )
}

export default Checkcode
