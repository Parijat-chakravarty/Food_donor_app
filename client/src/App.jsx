import { useEffect, useState } from 'react';
import './App.css';

const emptyForm = { food: '', quantity: '', type: 'Veg', deadline: '', location: '' };

const steps = [
  { icon: '📝', title: 'Post', text: 'The mess shares what food is left.' },
  { icon: '🤝', title: 'Claim', text: 'An NGO reserves it. (Coming soon)' },
  { icon: '🚚', title: 'Collect', text: 'A code confirms pickup. (Coming soon)' },
];

function loadPosts() {
  try {
    return JSON.parse(localStorage.getItem('foodPosts')) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [form, setForm] = useState(emptyForm);
  const [posts, setPosts] = useState(loadPosts);
  const [message, setMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('foodPosts', JSON.stringify(posts));
  }, [posts]);

  const available = posts.filter((p) => new Date(p.deadline) > new Date());
  const servings = available.reduce((total, p) => total + Number(p.quantity), 0);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.food.trim() || !form.location.trim()) {
      setMessage('Enter the food name and pickup location.');
      return;
    }
    if (new Date(form.deadline) <= new Date()) {
      setMessage('Choose a pickup time in the future.');
      return;
    }
    setPosts([...posts, { ...form, id: Date.now() }]);
    setForm(emptyForm);
    setMessage('Food posted.');
  }

  const field = (name, label, props) => (
    <label>
      {label}
      <input name={name} value={form[name]} onChange={handleChange} required {...props} />
    </label>
  );

  return (
    <>
      <header className="topbar">
        <nav className="wrap">
          <a className="logo" href="#home">🍲 FoodBridge</a>
          <div className="links">
            <a href="#how">How it works</a>
            <a href="#donate">Available food</a>
            <a className="cta" href="#donate">Donate food</a>
          </div>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Good food deserves a second plate.</h1>
            <p>Share untouched mess food with people who can use it.</p>
            <a className="cta big" href="#donate">Post food now</a>
            <div className="stats">
              <span><b>{available.length}</b>active posts</span>
              <span><b>{servings}</b>servings available</span>
            </div>
          </div>
          <div className="plate" aria-hidden="true">🍛</div>
        </div>
      </section>

      <section id="how" className="wrap block">
        <h2>How it works</h2>
        <div className="steps">
          {steps.map((s) => (
            <div key={s.title} className="step">
              <span>{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <main id="donate" className="wrap block donate">
        <form onSubmit={handleSubmit}>
          <h2>Post leftover food</h2>
          {field('food', 'Food name', { placeholder: 'Rice and dal' })}
          <div className="row">
            {field('quantity', 'Serves (people)', { type: 'number', min: 1, placeholder: '30' })}
            <label>
              Type
              <select name="type" value={form.type} onChange={handleChange}>
                <option>Veg</option>
                <option>Non-veg</option>
              </select>
            </label>
          </div>
          {field('deadline', 'Pickup before', { type: 'datetime-local' })}
          {field('location', 'Pickup location', { placeholder: 'Hostel mess, gate 2' })}
          <button>Post food</button>
          <p role="status">{message}</p>
        </form>

        <div>
          <h2>Available food</h2>
          {available.length === 0 && (
            <div className="empty">🥗<p>No food posted yet. Your first post will appear here.</p></div>
          )}
          {available.map((p) => (
            <article key={p.id} className={p.type === 'Non-veg' ? 'nonveg' : ''}>
              <span className="tag">{p.type}</span>
              <h3>{p.food}</h3>
              <p>👥 Serves {p.quantity}</p>
              <p>📍 {p.location}</p>
              <p>⏰ Pickup before {new Date(p.deadline).toLocaleString()}</p>
            </article>
          ))}
        </div>
      </main>

      <section className="safety">
        <div className="wrap">
          <h2>Share only safe food</h2>
          <p>Donate untouched, covered and properly stored food. Never donate plate waste.</p>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <b>🍲 FoodBridge</b>
          <p>A student prototype to reduce hostel food waste.</p>
          <small>© 2026 FoodBridge</small>
        </div>
      </footer>
    </>
  );
}