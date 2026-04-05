import React, { useState } from 'react'

const quotes = [
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Silence is the ultimate weapon.", author: "Unknown" },
  { text: "Your soul is a mirror of your world.", author: "Philosophical" },
  { text: "Expect nothing, appreciate everything.", author: "Mood" },
  { text: "Energy never lies.", author: "Aesthetic" }
];

const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
  'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
];

function App() {
  const [quote, setQuote] = useState(quotes[0]);
  const [bg, setBg] = useState(gradients[0]);

  const generate = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    setBg(gradients[Math.floor(Math.random() * gradients.length)]);
  };

  return (
    <div style={{ background: bg, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.5s', fontFamily: 'serif' }}>
      <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '40px', borderRadius: '20px', textAlign: 'center', width: '80%', maxWidth: '500px', border: '1px solid rgba(255,255,255,0.2)' }}>
        <p style={{ fontSize: '24px', color: 'white', fontStyle: 'italic', marginBottom: '20px' }}>"{quote.text}"</p>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '30px' }}>— {quote.author}</p>
        <button onClick={generate} style={{ padding: '10px 25px', borderRadius: '30px', border: 'none', cursor: 'pointer', backgroundColor: 'white', color: '#333', fontWeight: 'bold' }}>
          New Mood
        </button>
      </div>
    </div>
  )
}
export default App