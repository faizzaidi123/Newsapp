import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  }

  return (
    <footer className='app-footer mt-4'>
      <div className="container-fluid">
        <div className="row py-5">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="footer-brand">
              <span className="material-symbols-outlined">newspaper</span>
              The News<em>App</em>
            </div>
            <p className="footer-desc">Your trusted source for breaking news, in-depth reporting and live updates — across politics, sports, technology and beyond.</p>
            <div className="social-links">
              <span className="social-link" title="Facebook"><span className="material-symbols-outlined">facebook</span></span>
              <span className="social-link" title="Twitter"><span className="material-symbols-outlined">flutter_dash</span></span>
              <span className="social-link" title="YouTube"><span className="material-symbols-outlined">play_circle</span></span>
              <span className="social-link" title="Instagram"><span className="material-symbols-outlined">photo_camera</span></span>
            </div>
          </div>
          <div className="col-lg-2 col-md-3 col-6 mb-4">
            <h6>Explore</h6>
            <ul className="footer-links">
              <li><Link to="/All">All News</Link></li>
              <li><Link to="/Politics">Politics</Link></li>
              <li><Link to="/Technology">Technology</Link></li>
              <li><Link to="/Sports">Sports</Link></li>
              <li><Link to="/Cricket">Cricket</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-3 col-6 mb-4">
            <h6>More</h6>
            <ul className="footer-links">
              <li><Link to="/video-news">Video News</Link></li>
              <li><Link to="/city-news">City News</Link></li>
              <li><Link to="/International">International</Link></li>
              <li><Link to="/Economics">Economics</Link></li>
              <li><Link to="/Jokes">Jokes</Link></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <h6>Stay in the loop</h6>
            <p className="footer-desc">Get the day's top stories delivered to your inbox every morning.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <div className="newsletter-input-row">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button className="btn" type="submit">Subscribe</button>
              </div>
              {subscribed && (
                <p className="newsletter-success">
                  <span className="material-symbols-outlined">check_circle</span> You're subscribed — welcome aboard!
                </p>
              )}
            </form>
          </div>
        </div>
        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center py-3 text-center">
          <p className="mb-2 mb-md-0">© {new Date().getFullYear()} The NewsApp. All rights reserved.</p>
          <div className="footer-bottom-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
