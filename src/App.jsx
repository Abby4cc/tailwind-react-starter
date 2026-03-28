
import { useState } from "react";

function App() {
  const quotes = [
    "Believe in yourself ",
    "You are stronger than you think ",
    "Every day is a fresh start ",
    "Small steps lead to big results ",
    "Stay positive, work hard, make it happen "
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const getNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-400 to-red-400">
      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md">
        <h1 className="text-3xl font-bold text-purple-600">
          Daily Motivation 
        </h1>

        <p className="mt-6 text-lg text-gray-700 italic">
          "{quote}"
        </p>

        <button
          onClick={getNewQuote}
          className="mt-6 px-6 py-3 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition"
        >
          New Quote ✨
        </button>
      </div>
    </div>
  );
}

export default App;