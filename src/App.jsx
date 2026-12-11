import React, { useState, useEffect } from 'react';
import './index.css';

// --- Data ---
const PHONE = "0913922054";
const EMAIL = "hanamariam141@gmail.com";
const ADDRESS = "Burie Town, Kebele 04";

const stats = [
  { value: "320+", label: "Happy Students" },
  { value: "18", label: "Caring Teachers" },
  { value: "15+", label: "Years of Excellence" },
  { value: "98%", label: "Parent Trust" }
];

const programs = [
  { title: "Kindergarten", emoji: "🧸", desc: "Play-based learning, early literacy, and social skills in a warm, safe, and colorful environment." },
  { title: "Lower Primary", emoji: "📚", desc: "Grades 1-3. Strong foundations in reading, writing, mathematics, and science with creative activities." },
  { title: "Upper Primary", emoji: "🔬", desc: "Grades 4-6. Critical thinking, project-based learning, and preparation for national exams." },
  { title: "Arts & Sports", emoji: "⚽", desc: "We believe in holistic development. Students enjoy music, art, and physical education." }
];

const founderTimeline = [
  { year: "1999", text: "Began teaching in government schools, serving as a School Director." },
  { year: "2012", text: "Moved to Baguna Kebesa Primary School." },
  { year: "2016", text: "Joined Ras Bitwoded Mengesha Atikem as an English teacher and department head, offering volunteer tutorials." },
  { year: "2019 - 2021", text: "Worked at Bure Shikudad Preparatory School." },
  { year: "Present", text: "Returned to Ras Bitwoded Mengesha Atikem as a Grade 12 English teacher, celebrated for his intelligence and love for students." }
];

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand" onClick={() => setActivePage("Home")}>
          {/* Using your uploaded logo here */}
          <img src="/logo.png" alt="Hana Meriam Logo" className="nav-logo" />
          <div className="nav-brand-text">
            <span className="en">Hana Meriam</span>
            <span className="am">ሐና ማርያም</span>
          </div>
        </div>
        <button className="nav-menu-btn" onClick={() => setMenuOpen(true)}>Menu</button>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <h2 className="serif" style={{color: 'white'}}>Hana Meriam</h2>
          <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>
        </div>
        <ul className="mobile-nav-links">
          {["Home", "About", "Academics", "Contact"].map(item => (
            <li key={item}>
              <button 
                className={activePage === item ? "active" : ""}
                onClick={() => { setActivePage(item); setMenuOpen(false); }}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        {activePage === "Home" && <HomePage setActivePage={setActivePage} />}
        {activePage === "About" && <AboutPage />}
        {activePage === "Academics" && <AcademicsPage />}
        {activePage === "Contact" && <ContactPage />}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Hana Meriam Kindergarten & Primary School (ሐና ማርያም).</p>
        <p style={{ marginTop: '0.5rem', opacity: 0.7 }}>
          {ADDRESS} | {PHONE} | {EMAIL}
        </p>
      </footer>

      {showTopBtn && (
        <button className="top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          ↑
        </button>
      )}
    </div>
  );
}

// --- Pages ---

function HomePage({ setActivePage }) {
  return (
    <>
      <section className="hero" style={{ backgroundImage: 'linear-gradient(rgba(15, 46, 27, 0.75), rgba(15, 46, 27, 0.85)), url("https://images.unsplash.com/photo-1587691592099-24045742c181?q=80&w=1200&auto=format&fit=crop")' }}>
        <div className="hero-subtitle">Welcome to Hana Meriam</div>
        <h1>Nurturing Hearts,<br/>Building Futures</h1>
        <p>Where every child from Kindergarten to Grade 6 learns, grows, and shines in a safe, loving, and vibrant environment.</p>
        <button className="btn-primary" onClick={() => setActivePage("Academics")}>
          Explore Programs
        </button>
      </section>

      <div className="flag-divider">
        <div className="green"></div>
        <div className="yellow"></div>
        <div className="red"></div>
      </div>

      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div className="stat-item" key={idx}>
              <h3 className="serif">{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-container">
        <h2 className="section-title">Why Choose Hana Meriam?</h2>
        <p className="section-subtitle">We provide a joyful learning experience that balances academics with character building.</p>
        <div className="card-grid">
          {programs.map((prog, idx) => (
            <div className="info-card" key={idx}>
              <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '1rem' }}>{prog.emoji}</div>
              <h3>{prog.title}</h3>
              <p>{prog.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="hero" style={{ minHeight: '40vh', backgroundImage: 'linear-gradient(rgba(15, 46, 27, 0.8), rgba(15, 46, 27, 0.9)), url("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop")' }}>
        <h1>About Our School</h1>
        <p>Building a strong educational foundation in Burie Town since our founding.</p>
      </section>

      <div className="flag-divider">
        <div className="green"></div>
        <div className="yellow"></div>
        <div className="red"></div>
      </div>

      {/* Founder Section */}
      <section className="founder-section">
        <div className="founder-container">
          <div className="founder-image-wrapper">
            {/* Using your uploaded founder image here */}
            <img src="/founder.png" alt="Melkie Mekuriaw" />
          </div>
          <div className="founder-text">
            <h2 className="serif">Melkie Mekuriaw</h2>
            <h4>Founder & Visionary Educator</h4>
            <p>
              Melkie Mekuriaw is a highly respected educator whose career spans over two decades. Known for his dedication, intelligence, and deep love for his students, he founded Hana Meriam to bring exceptional quality education to the children of Burie Town.
            </p>
            <br/>
            <p><strong>Professional Journey:</strong></p>
            <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '10px', color: '#d1e0d7' }}>
              {founderTimeline.map((item, idx) => (
                <li key={idx} style={{ marginBottom: '10px' }}>
                  <strong>{item.year}:</strong> {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function AcademicsPage() {
  return (
    <>
      <section className="hero" style={{ minHeight: '40vh', backgroundImage: 'linear-gradient(rgba(15, 46, 27, 0.8), rgba(15, 46, 27, 0.9)), url("https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop")' }}>
        <h1>Academics & Programs</h1>
        <p>A well-rounded curriculum designed to inspire curiosity and a love for learning.</p>
      </section>

      <div className="flag-divider">
        <div className="green"></div>
        <div className="yellow"></div>
        <div className="red"></div>
      </div>

      <section className="section-container">
        <div className="card-grid">
          {programs.map((prog, idx) => (
            <div className="info-card" key={idx}>
              <h3>{prog.title}</h3>
              <p>{prog.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <>
      <section className="hero" style={{ minHeight: '40vh', backgroundImage: 'linear-gradient(rgba(15, 46, 27, 0.8), rgba(15, 46, 27, 0.9)), url("https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop")' }}>
        <h1>Contact Us</h1>
        <p>We would love to hear from you. Reach out to us in Burie Town.</p>
      </section>

      <div className="flag-divider">
        <div className="green"></div>
        <div className="yellow"></div>
        <div className="red"></div>
      </div>

      <section className="section-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          
          {/* Contact Info */}
          <div>
            <h2 className="serif" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>School Office</h2>
            <div className="contact-info-box">
              <div className="contact-row">
                <div className="contact-icon">📍</div>
                <div>
                  <strong>Address</strong>
                  <span>{ADDRESS}</span>
                </div>
              </div>
              <div className="contact-row">
                <div className="contact-icon">📞</div>
                <div>
                  <strong>Phone</strong>
                  <span><a href={`tel:${PHONE}`} style={{color: 'var(--primary-dark)', fontWeight: 600}}>{PHONE}</a></span>
                </div>
              </div>
              <div className="contact-row">
                <div className="contact-icon">✉️</div>
                <div>
                  <strong>Email</strong>
                  <span><a href={`mailto:${EMAIL}`} style={{color: 'var(--primary-dark)', fontWeight: 600}}>{EMAIL}</a></span>
                </div>
              </div>
              <div className="contact-row">
                <div className="contact-icon">🕒</div>
                <div>
                  <strong>Office Hours</strong>
                  <span>Mon – Fri: 8:00 AM – 5:00 PM<br/>Sat: 8:00 AM – 12:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="serif" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Send a Message</h2>
            <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '20px', boxShadow: '0 8px 24px rgba(0,0,0,0.05)' }}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" required placeholder="Full name" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" required placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="4" required placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', borderRadius: '12px' }}>Send Message</button>
              {submitted && (
                <div className="success-message">
                  ✅ Thank you! Your message has been sent successfully.
                </div>
              )}
            </form>
          </div>

        </div>
      </section>
    </>
  );
}

export default App;
