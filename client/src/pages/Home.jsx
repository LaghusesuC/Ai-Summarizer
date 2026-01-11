import { useState } from "react";
import axios from "axios";
import InputBox from "../components/InputBox";
import SummaryOptions from "../components/SummaryOptions";
import OutputBox from "../components/OutputBox";


export default function Home() {
  const [text, setText] = useState("");
  const [style, setStyle] = useState("bullet");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setSummary("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/summarize",
        { text, style }
      );
      setSummary(res.data.summary);
    } catch {
      setSummary("❌ Failed to generate summary.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-4 py-6 flex justify-center">
      <div className="w-full max-w-3xl">

        <h1 className="text-2xl sm:text-3xl font-bold text-center">
          AI Summarizer
        </h1>
        <p className="text-center text-gray-400 mt-2 text-sm sm:text-base">
          Short, smart summaries in seconds
        </p>

        <div className="mt-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 shadow-lg">
          <InputBox text={text} setText={setText} />

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <SummaryOptions style={style} setStyle={setStyle} />

            <button
              onClick={handleSummarize}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl py-2 text-sm sm:text-base font-semibold hover:opacity-90 transition"
            >
              {loading ? "Summarizing..." : "Summarize"}
            </button>
          </div>
        </div>

        <OutputBox summary={summary} />

        <p className="text-center text-gray-500 text-xs mt-6">
          Built with MERN + AI
        </p>
      </div>
    </div>
  );
}
