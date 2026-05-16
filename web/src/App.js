import React from 'react';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-cyan-900">
      <header className="text-white text-center py-10">
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600">
          🧠 Mastermind.ai
        </h1>
        <p className="text-xl text-gray-300 mt-2">The Ultimate Futuristic Game Platform</p>
      </header>
      
      <main className="container mx-auto px-4 py-10">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {['Logic Puzzle', 'Memory Game', 'Brain Teaser', 'Pattern Recognition', 'Word Games'].map((game, i) => (
            <div key={i} className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-lg shadow-lg hover:shadow-2xl transform hover:scale-105 transition cursor-pointer">
              <h3 className="text-white text-lg font-bold">{game}</h3>
              <p className="text-gray-200 text-sm mt-2">Play now</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
