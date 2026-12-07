import { useCallback, useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/quotes';

export default function App() {
  const [currentQuote, setCurrentQuote] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/history`);
      if (!response.ok) throw new Error('Could not load quote history.');
      setHistory(await response.json());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const getRandomQuote = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/random`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not get a quote.');
      setCurrentQuote(data);
      await loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadHistory(); }, [loadHistory]);

  return (
    <main className="page">
      <header className="header">
        <div className="logo">✦ Daily Quotes</div>
        <p>Small words. Big inspiration.</p>
      </header>

      <section className="quote-card">
        <span className="eyebrow">YOUR DAILY INSPIRATION</span>
        {currentQuote ? (
          <>
            <div className="quote-mark">“</div>
            <h1>{currentQuote.quote}</h1>
            <p className="author">— {currentQuote.author}</p>
          </>
        ) : (
          <>
            <div className="quote-mark">“</div>
            <h1>Words have the power to inspire your day.</h1>
            <p className="author">Click below to discover a quote.</p>
          </>
        )}
        <button className="new-quote" onClick={getRandomQuote} disabled={loading}>
          {loading ? 'Getting quote...' : 'Get a New Quote'} <span>↗</span>
        </button>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="history-section">
        <div className="section-heading">
          <div><span className="eyebrow">YOUR COLLECTION</span><h2>Quote History</h2></div>
          <span className="count">{history.length} saved</span>
        </div>
        {history.length === 0 ? (
          <div className="empty">Your saved quotes will appear here.</div>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <article className="history-item" key={item.id}>
                <p>“{item.quote}”</p>
                <div className="history-meta"><span>— {item.author}</span><time>{new Date(item.created_at).toLocaleString()}</time></div>
              </article>
            ))}
          </div>
        )}
      </section>
      <footer>Made with React, Express and MySQL</footer>
    </main>
  );
}
