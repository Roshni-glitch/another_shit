import React from 'react'
import { ArrowRight, Monitor, Users, CreditCard, Code, CheckCircle } from 'lucide-react'
import './App.css'

function App() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar container flex-between">
        <div className="logo flex-center">
          <div className="logo-icon">PX</div>
          <span className="logo-text">Pixel</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#pricing">Pricing</a>
        </div>
        <button className="btn btn-secondary">Login</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="container text-center hero-content">
          <div className="badge animate-fade-up">Now in Early Access 🚀</div>
          <h1 className="hero-title animate-fade-up delay-1">
            The Ultimate Business Operating System for <span className="text-gradient">Creators & Agencies</span>.
          </h1>
          <p className="hero-subtitle animate-fade-up delay-2">
            Manage clients, track projects, gate video deliverables with invoices, and chat with your team inside one beautiful native desktop app.
          </p>
          <div className="hero-cta animate-fade-up delay-2">
            <button className="btn btn-primary btn-lg">
              Download for Windows <ArrowRight size={20} />
            </button>
            <p className="mac-hint">macOS version coming soon</p>
          </div>
          
          <div className="hero-image-container animate-fade-up delay-2">
            {/* Visual placeholder for the desktop app mockup */}
            <div className="app-mockup glass-panel">
              <div className="mockup-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="mockup-body flex-center text-muted">
                <Monitor size={48} className="mb-4 opacity-50"/>
                <p>Pixel Desktop Interface</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section container">
        <h2 className="section-title text-center">Everything you need to scale</h2>
        <div className="features-grid">
          
          <div className="feature-card glass-panel">
            <Users className="feature-icon mb-4" size={32} />
            <h3>CRM & Leads</h3>
            <p>Track clients, leads, and integrate directly with YouTube channel URLs for quick access.</p>
          </div>

          <div className="feature-card glass-panel">
            <div className="icon-wrapper mb-4 flex-center" style={{width: 48, height: 48, borderRadius: 12, background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6'}}>
               <Monitor size={24} />
            </div>
            <h3>Video Review Portal</h3>
            <p>Share deliverable links with clients. Let them leave timestamped comments directly on the video player.</p>
          </div>

          <div className="feature-card glass-panel">
            <CreditCard className="feature-icon mb-4" size={32} />
            <h3>Financial Gateways</h3>
            <p>Generate ₹ INR invoices. Link them to deliverables so clients can't download the final video until they pay.</p>
          </div>

          <div className="feature-card glass-panel">
            <Code className="feature-icon mb-4" size={32} />
            <h3>Developer Extensions</h3>
            <p>Need a custom feature? Inject your own React/JS widgets directly into the workspace seamlessly.</p>
          </div>

        </div>
      </section>
      
      {/* Footer */}
      <footer className="footer border-t">
        <div className="container flex-between pb-8 pt-8">
          <div className="logo flex-center">
            <div className="logo-icon small">PX</div>
            <span className="text-muted text-sm ml-2">© 2026 Pixel Inc.</span>
          </div>
          <div className="footer-links flex gap-4 text-sm text-muted">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
