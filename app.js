import React, { useEffect, useState } from "react";

// AI Quote Generator - single-file React component
// Usage: Replace your App.js contents with this component (or import it).
// Features:
// - Local array of 100 inspirational quotes
// - "Get New Quote" button
// - Copy-to-clipboard
// - Optional fetch-from-API (Quotable) with fallback to local array
// - Simple responsive styling (no external CSS required)

const QUOTES = [
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
  { text: "Challenges are what make life interesting and overcoming them is what makes life meaningful.", author: "Joshua J. Marine" },
  { text: "Perseverance is failing 19 times and succeeding the 20th.", author: "Julie Andrews" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { text: "To live is the rarest thing in the world. Most people exist, that is all.", author: "Oscar Wilde" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "Keep going. Be all in.", author: "Bryan Hutchinson" },
  { text: "Small progress is still progress.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Don’t wait. The time will never be just right.", author: "Napoleon Hill" },
  { text: "You don’t have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "A comfort zone is a beautiful place, but nothing ever grows there.", author: "Unknown" },
  { text: "If you are going through hell, keep going.", author: "Winston Churchill" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Doubt kills more dreams than failure ever will.", author: "Suzy Kassem" },
  { text: "Don’t count the days, make the days count.", author: "Muhammad Ali" },
  { text: "If opportunity doesn’t knock, build a door.", author: "Milton Berle" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Your passion is waiting for your courage to catch up.", author: "Isabelle Lafleche" },
  { text: "Magic is believing in yourself. If you can do that, you can make anything happen.", author: "Johann Wolfgang von Goethe" },
  { text: "Stay foolish to stay sane.", author: "Maxime Lagacé" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "Failure is the condiment that gives success its flavor.", author: "Truman Capote" },
  { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" },
  { text: "Don’t stop when you’re tired. Stop when you’re done.", author: "Marilyn Monroe" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "The mind is everything. What you think you become.", author: "Buddha" },
  { text: "Wherever you go, go with all your heart.", author: "Confucius" },
  { text: "Opportunities don’t happen. You create them.", author: "Chris Grosser" },
  { text: "Believe in yourself and all that you are.", author: "Christian D. Larson" },
  { text: "You must do the things you think you cannot do.", author: "Eleanor Roosevelt" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra" },
  { text: "Work until you no longer have to introduce yourself.", author: "Harvey Specter" },
  { text: "Don’t wish it were easier. Wish you were better.", author: "Jim Rohn" },
  { text: "Everything has beauty, but not everyone sees it.", author: "Confucius" },
  { text: "The more I want to get something done, the less I call it work.", author: "Richard Bach" },
  { text: "Either write something worth reading or do something worth writing.", author: "Benjamin Franklin" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },
  { text: "The real opportunity for success lies within the person and not in the job.", author: "Zig Ziglar" },
  { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
  { text: "If you can dream it, you can do it.", author: "Walt Disney" },
  { text: "Make each day your masterpiece.", author: "John Wooden" },
  { text: "The difference between ordinary and extraordinary is that little extra.", author: "Jimmy Johnson" },
  { text: "No one can make you feel inferior without your consent.", author: "Eleanor Roosevelt" },
  { text: "If you want to shine like a sun, first burn like a sun.", author: "APJ Abdul Kalam" },
  { text: "Start by doing what’s necessary; then do what’s possible; and suddenly you are doing the impossible.", author: "Francis of Assisi" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { text: "A year from now you may wish you had started today.", author: "Karen Lamb" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "People who are crazy enough to think they can change the world are the ones who do.", author: "Steve Jobs" },
  { text: "If you don’t build your dream, someone else will hire you to help build theirs.", author: "Tony Gaskins" },
  { text: "The secret to getting ahead is getting started.", author: "Mark Twain" },
  { text: "The best time to plant a tree was 20 years ago. The next best time is now.", author: "Chinese Proverb" },
  { text: "You can never cross the ocean until you have the courage to lose sight of the shore.", author: "Christopher Columbus" },
  { text: "Life is 10% what happens to us and 90% how we react to it.", author: "Charles R. Swindoll" },
  { text: "To be the best, you must be able to handle the worst.", author: "Wilson Kanadi" },
  { text: "To handle yourself, use your head; to handle others, use your heart.", author: "Eleanor Roosevelt" },
  { text: "The more you praise and celebrate your life, the more there is in life to celebrate.", author: "Oprah Winfrey" },
  { text: "Aim for the moon. If you miss, you may hit a star.", author: "W. Clement Stone" },
  { text: "Take the risk or lose the chance.", author: "Unknown" },
  { text: "Everything you’ve ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Twenty years from now you will be more disappointed by the things you didn’t do than by the ones you did do.", author: "Mark Twain" },
  { text: "If you want to be happy, be.", author: "Leo Tolstoy" },
  { text: "Success is liking yourself, liking what you do, and liking how you do it.", author: "Maya Angelou" },
  { text: "Life isn’t about finding yourself. Life is about creating yourself.", author: "George Bernard Shaw" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "If you want to fly give up everything that weighs you down.", author: "Buddha" },
  { text: "Be not afraid of going slowly, be afraid only of standing still.", author: "Chinese Proverb" },
  { text: "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" },
  { text: "Your limitation—it’s only your imagination.", author: "Unknown" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Great things take time. Be patient.", author: "Unknown" },
  { text: "If you’re going through hell, keep going.", author: "Winston Churchill" },
  { text: "Don’t limit your challenges. Challenge your limits.", author: "Jerry Dunn" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "The best preparation for tomorrow is doing your best today.", author: "H. Jackson Brown Jr." },
  { text: "The only person you should try to be better than is the person you were yesterday.", author: "Matty Mullins" },
  { text: "If you win, you get to keep your life. If you lose, you get to keep your lessons.", author: "Unknown" },
  { text: "When you have a dream, you’ve got to grab it and never let go.", author: "Carol Burnett" },
  { text: "Keep your eyes on the stars, and your feet on the ground.", author: "Theodore Roosevelt" },
  { text: "A goal without a plan is just a wish.", author: "Antoine de Saint-Exupéry" },
  { text: "The harder the conflict, the more glorious the triumph.", author: "Thomas Paine" },
  { text: "If you are not willing to risk the usual, you will have to settle for the ordinary.", author: "Jim Rohn" }
];

export default function AIQuoteGenerator() {
  const [quote, setQuote] = useState(QUOTES[0]);
  const [useApi, setUseApi] = useState(false);
  const [isCopying, setIsCopying] = useState(false);

  useEffect(() => {
    pickRandom();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pickRandom() {
    if (useApi) return fetchQuoteFromAPI();
    const idx = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[idx]);
  }

  async function fetchQuoteFromAPI() {
    try {
      const res = await fetch("https://api.quotable.io/random");
      if (!res.ok) throw new Error("API failed");
      const data = await res.json();
      setQuote({ text: data.content, author: data.author || "Unknown" });
    } catch (e) {
      // fallback to local quotes
      const idx = Math.floor(Math.random() * QUOTES.length);
      setQuote(QUOTES[idx]);
    }
  }

  async function copyToClipboard() {
    const full = `${quote.text} — ${quote.author}`;
    setIsCopying(true);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(full);
      } else {
        // fallback
        const el = document.createElement("textarea");
        el.value = full;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
    } catch (e) {
      console.error("Copy failed", e);
    }
    setTimeout(() => setIsCopying(false), 700);
  }

  const css = `
    .quote-card{max-width:720px;margin:40px auto;padding:28px;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,0.08);background:linear-gradient(135deg, #ffffff 0%, #f7f9fc 100%);font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,'Helvetica Neue',Arial}
    .quote-text{font-size:20px;line-height:1.45;margin-bottom:18px}
    .quote-author{font-size:14px;color:#374151;margin-bottom:20px;text-align:right}
    .controls{display:flex;gap:10px;flex-wrap:wrap}
    .btn{padding:10px 14px;border-radius:10px;border:none;cursor:pointer;font-weight:600}
    .btn-primary{background:#0f172a;color:white}
    .btn-ghost{background:transparent;border:1px solid #e6e9ef}
    .small{font-size:13px;padding:8px 10px}
    @media (max-width:520px){.quote-text{font-size:18px;padding:8px}.quote-card{margin:20px}}
  `;

  return (
    <div style={{ padding: 12 }}>
      <style>{css}</style>
      <div className="quote-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <h2 style={{ margin: 0 }}>AI Quote Generator</h2>
          <label style={{ fontSize: 13 }}>
            <input type="checkbox" checked={useApi} onChange={(e) => setUseApi(e.target.checked)} />{' '}
            Use API
          </label>
        </div>

        <div className="quote-text">“{quote.text}”</div>
        <div className="quote-author">— {quote.author}</div>

        <div className="controls">
          <button className="btn btn-primary" onClick={pickRandom}>Get New Quote</button>
          <button className="btn btn-ghost" onClick={copyToClipboard}>{isCopying ? 'Copied' : 'Copy'}</button>
          <button
            className="btn small"
            onClick={() => {
              const tweet = encodeURIComponent(`"${quote.text}" — ${quote.author}`);
              window.open(`https://twitter.com/intent/tweet?text=${tweet}`, "_blank");
            }}
          >
            Tweet
          </button>

          <div style={{ marginLeft: "auto", alignSelf: "center" }}>
            <small style={{ color: "#6b7280" }}>Quotes: {QUOTES.length} • Local</small>
          </div>
        </div>

      </div>

      <div style={{ maxWidth: 720, margin: "8px auto", textAlign: "center", color: "#6b7280" }}>
        Tip: Press "Get New Quote" or toggle "Use API" to fetch live quotes.
      </div>
    </div>
  );
}
