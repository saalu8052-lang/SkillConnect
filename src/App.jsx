import { useState } from "react";
import "./App.css";
import Register from "./Register";

const freelancers = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Frontend Developer",
    skills: ["React", "JavaScript", "CSS"],
    price: "₹800",
    rating: "4.9",
    reviews: 128,
    category: "Development",
    image: "https://i.pravatar.cc/150?img=12",
    about: "I build modern, responsive and user-friendly websites using React and JavaScript."
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "UI/UX Designer",
    skills: ["Figma", "UI Design", "Canva"],
    price: "₹600",
    rating: "4.9",
    reviews: 96,
    category: "Design",
    image: "https://i.pravatar.cc/150?img=47",
    about: "I create beautiful digital experiences and clean user interfaces."
  },
  {
    id: 3,
    name: "Rahul Mehta",
    role: "Content Writer",
    skills: ["SEO", "Blog Writing", "Copywriting"],
    price: "₹500",
    rating: "4.8",
    reviews: 84,
    category: "Writing",
    image: "https://i.pravatar.cc/150?img=11",
    about: "I write engaging blogs, website content and SEO-friendly articles."
  },
  {
    id: 4,
    name: "Sneha Gupta",
    role: "Graphic Designer",
    skills: ["Photoshop", "Branding", "Canva"],
    price: "₹700",
    rating: "5.0",
    reviews: 112,
    category: "Design",
    image: "https://i.pravatar.cc/150?img=44",
    about: "I design creative graphics, brand identities and social media posts."
  },
  {
    id: 5,
    name: "Aditya Verma",
    role: "Web Developer",
    skills: ["HTML", "CSS", "JavaScript"],
    price: "₹750",
    rating: "4.8",
    reviews: 75,
    category: "Development",
    image: "https://i.pravatar.cc/150?img=13",
    about: "I develop responsive websites with clean code and modern layouts."
  },
  {
    id: 6,
    name: "Neha Kapoor",
    role: "Digital Marketer",
    skills: ["SEO", "Social Media", "Ads"],
    price: "₹650",
    rating: "4.9",
    reviews: 91,
    category: "Marketing",
    image: "https://i.pravatar.cc/150?img=45",
    about: "I help businesses grow through digital marketing and social media strategies."
  }
];

const categories = [
  { name: "Development", icon: "💻", count: "120+ freelancers" },
  { name: "Design", icon: "🎨", count: "85+ freelancers" },
  { name: "Writing", icon: "✍️", count: "60+ freelancers" },
  { name: "Marketing", icon: "📈", count: "45+ freelancers" }
];

const testimonials = [
  {
    name: "Riya Sharma",
    role: "Small Business Owner",
    image: "https://i.pravatar.cc/100?img=32",
    review: "SkillConnect helped me find the perfect designer for my business. The experience was smooth and easy!"
  },
  {
    name: "Karan Malhotra",
    role: "Startup Founder",
    image: "https://i.pravatar.cc/100?img=14",
    review: "A great platform to connect with talented freelancers. I found skilled professionals within minutes."
  },
  {
    name: "Ananya Singh",
    role: "Freelance Designer",
    image: "https://i.pravatar.cc/100?img=49",
    review: "I love how simple it is to showcase my work and connect with new clients on SkillConnect."
  }
];

function App() {
  const [search, setSearch] = useState("");
  const [authMode, setAuthMode] = useState(null);
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);

  const filteredFreelancers = freelancers.filter((person) => {
    const searchText = search.toLowerCase();

    return (
      person.name.toLowerCase().includes(searchText) ||
      person.role.toLowerCase().includes(searchText) ||
      person.category.toLowerCase().includes(searchText) ||
      person.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      )
    );
  });

  const showCategory = (category) => {
    setSearch(category);
    document.getElementById("freelancers")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <div className="app" id="home">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">S</span>
          Skill<span>Connect</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#freelancers">Find Talent</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        <div className="nav-buttons">
          <button
            className="login-btn"
            onClick={() => setAuthMode("login")}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => setAuthMode("register")}
          >
            Get Started <span>↗</span>
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-tag">
            <span>✦</span> YOUR WORK. YOUR PEOPLE. YOUR SUCCESS.
          </div>

          <h1>
            Find the right talent.
            <br />
            <span>Make great things</span>
            <br />
            happen.
          </h1>

          <p className="hero-description">
            Connect with talented freelancers, discover new opportunities
            and bring your best ideas to life with SkillConnect.
          </p>

          <div className="hero-actions">
            <a href="#freelancers" className="primary-btn">
              Explore Freelancers <span>↗</span>
            </a>

            <button
              className="secondary-btn"
              onClick={() => setAuthMode("register")}
            >
              Join as Freelancer
            </button>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <img src="https://i.pravatar.cc/80?img=12" alt="Member" />
              <img src="https://i.pravatar.cc/80?img=47" alt="Member" />
              <img src="https://i.pravatar.cc/80?img=11" alt="Member" />
              <img src="https://i.pravatar.cc/80?img=44" alt="Member" />
            </div>

            <div>
              <div className="trust-stars">★★★★★</div>
              <p>Trusted by talented people</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="hero-image-card">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
              alt="People collaborating"
            />

            <div className="image-caption">
              <span className="online-dot"></span>
              <div>
                <strong>Great work starts here</strong>
                <small>Connect. Create. Grow.</small>
              </div>
            </div>
          </div>

          <div className="floating-card floating-top">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Top Talent</strong>
              <small>Discover skilled people</small>
            </div>
          </div>

          <div className="floating-card floating-bottom">
            <span className="floating-icon">⭐</span>
            <div>
              <strong>4.9/5 Rating</strong>
              <small>Loved by our community</small>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-strip">
        <div>
          <h2>10K<span>+</span></h2>
          <p>Talented Freelancers</p>
        </div>
        <div>
          <h2>5K<span>+</span></h2>
          <p>Projects Completed</p>
        </div>
        <div>
          <h2>98<span>%</span></h2>
          <p>Happy Clients</p>
        </div>
        <div>
          <h2>50<span>+</span></h2>
          <p>Creative Skills</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE OPPORTUNITIES</span>
            <h2>Browse by <span>category</span></h2>
            <p>Find the right professional for every kind of project.</p>
          </div>

          <a href="#freelancers" className="text-link">
            Explore all <span>→</span>
          </a>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              className="category-card"
              key={category.name}
              onClick={() => showCategory(category.name)}
            >
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.count}</p>
              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      {/* FREELANCERS */}
      <section className="section freelancers-section" id="freelancers">
        <div className="section-heading">
          <div>
            <span className="section-label">MEET OUR COMMUNITY</span>
            <h2>Discover talented <span>freelancers</span></h2>
            <p>Work with creative minds who make things happen.</p>
          </div>
        </div>

        <div className="search-wrapper">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search by name, skill or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-search" onClick={clearSearch}>
              Clear ×
            </button>
          )}
          <button className="search-button" onClick={() => {}}>
            Search
          </button>
        </div>

        <div className="freelancer-grid">
          {filteredFreelancers.map((person) => (
            <div className="freelancer-card" key={person.id}>
              <div className="freelancer-card-top">
                <span className="available-label">
                  <span></span> Available
                </span>
                <button
                  className="heart-button"
                  aria-label="Favorite"
                  onClick={(e) => {
                    e.currentTarget.classList.toggle("hearted");
                  }}
                >
                  ♡
                </button>
              </div>

              <img
                className="freelancer-image"
                src={person.image}
                alt={person.name}
              />

              <h3>{person.name}</h3>
              <p className="freelancer-role">{person.role}</p>

              <div className="freelancer-rating">
                <span>★</span> {person.rating}
                <small>({person.reviews} reviews)</small>
              </div>

              <div className="freelancer-skills">
                {person.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="freelancer-card-bottom">
                <div>
                  <small>Starting from</small>
                  <strong>{person.price}<small> /hr</small></strong>
                </div>

                <button
                  className="profile-btn"
                  onClick={() => setSelectedFreelancer(person)}
                >
                  View Profile ↗
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredFreelancers.length === 0 && (
          <div className="no-results">
            <span>🔍</span>
            <h3>No freelancers found</h3>
            <p>Try searching with another skill or category.</p>
            <button onClick={clearSearch}>Show all freelancers</button>
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section section-inner">
          <div className="section-heading centered-heading">
            <div>
              <span className="section-label">SIMPLE & EASY</span>
              <h2>How SkillConnect <span>works</span></h2>
              <p>Your next great collaboration is just three steps away.</p>
            </div>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">🔎</div>
              <h3>Find your match</h3>
              <p>Explore talented professionals and discover the right skills for your project.</p>
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">🤝</div>
              <h3>Connect & collaborate</h3>
              <p>Connect with freelancers and discuss your project requirements.</p>
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">🚀</div>
              <h3>Make it happen</h3>
              <p>Bring your ideas to life and achieve amazing results together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="section-heading">
          <div>
            <span className="section-label">KIND WORDS</span>
            <h2>What people <span>say about us</span></h2>
            <p>Real stories from our growing community.</p>
          </div>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.name}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-review">“{item.review}”</p>

              <div className="testimonial-person">
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <span>READY TO GET STARTED?</span>
          <h2>Great things happen when the right people connect.</h2>
          <p>Join SkillConnect and take your next step towards success.</p>

          <button
            className="cta-button"
            onClick={() => setAuthMode("register")}
          >
            Create Your Free Account ↗
          </button>
        </div>
        <div className="cta-decoration">✦</div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-about">
            <a href="#home" className="logo footer-logo">
              <span className="logo-icon">S</span>
              Skill<span>Connect</span>
            </a>
            <p>
              Bringing talented people together to create meaningful work
              and build a better future.
            </p>
            <div className="social-links">
              <a href="#home" aria-label="Instagram">◎</a>
              <a href="#home" aria-label="LinkedIn">in</a>
              <a href="#home" aria-label="Facebook">f</a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#freelancers">Find Freelancers</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div className="footer-column">
            <h4>For Freelancers</h4>
            <a href="#freelancers">Find Work</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#home" onClick={() => setAuthMode("register")}>Join SkillConnect</a>
          </div>

          <div className="footer-column">
            <h4>Get Started</h4>
            <p>Ready to find your next opportunity?</p>
            <button onClick={() => setAuthMode("register")}>
              Join Our Community ↗
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 SkillConnect. All rights reserved.</p>
          <p>Made with <span>♥</span> for creative minds.</p>
        </div>
      </footer>

      {/* LOGIN / REGISTER MODAL */}
      {authMode && (
        <Register
          initialMode={authMode}
          onClose={() => setAuthMode(null)}
        />
      )}

      {/* FREELANCER PROFILE MODAL */}
      {selectedFreelancer && (
        <div
          className="profile-overlay"
          onClick={() => setSelectedFreelancer(null)}
        >
          <div
            className="profile-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="profile-close"
              onClick={() => setSelectedFreelancer(null)}
            >
              ×
            </button>

            <img
              className="profile-modal-image"
              src={selectedFreelancer.image}
              alt={selectedFreelancer.name}
            />

            <span className="profile-category">
              {selectedFreelancer.category}
            </span>

            <h2>{selectedFreelancer.name}</h2>
            <h4>{selectedFreelancer.role}</h4>

            <div className="freelancer-rating">
              <span>★</span> {selectedFreelancer.rating}
              <small>({selectedFreelancer.reviews} reviews)</small>
            </div>

            <p className="profile-about">{selectedFreelancer.about}</p>

            <div className="profile-modal-skills">
              {selectedFreelancer.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="profile-modal-price">
              Starting from <strong>{selectedFreelancer.price} / hour</strong>
            </div>

            <button
              className="profile-contact-btn"
              onClick={() => {
                setSelectedFreelancer(null);
                setAuthMode("login");
              }}
            >
              Login to Connect ↗
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;