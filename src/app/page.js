import PricingEstimator from '@/components/PricingEstimator';
import ClientEffects from '@/components/ClientEffects';
import LeadMagnetForm from '@/components/LeadMagnetForm';

export default function Home() {
  return (
    <>
      <ClientEffects />
      
      <nav>
        <div className="logo">ARRESTO.</div>
        <div className="nav-links" id="navLinks">
            <a href="#services">Services</a>
            <a href="#portfolio">Work</a>
            <a href="#about">About</a>
            <a href="#pricing">Pricing</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href="https://calendly.com" target="_blank" rel="noreferrer" className="book-btn">📅 Book a Free Call</a>
            <a href="#contact" className="cta-button magnetic">Start a Project</a>
            <button className="hamburger" id="hamburger" aria-label="Open menu">
                <span></span><span></span><span></span>
            </button>
        </div>
      </nav>

      <main>
        <section className="hero">
            <div className="hero-badge reveal-text">🏆 Elite Digital Designer &amp; Developer — South Africa</div>
            <h1 className="reveal-text"><span>Next-Gen Web Design</span><br />For Modern <span className="magnetic">Brands</span></h1>
            <p className="reveal-text" style={{ transitionDelay: '0.2s' }}>I engineer premium digital experiences that blend artistry with technology — turning visitors into high-value clients.</p>
            <div className="reveal-text hero-ctas" style={{ transitionDelay: '0.4s' }}>
                <a href="#portfolio" className="cta-button magnetic">View My Work</a>
                <a href="https://calendly.com" target="_blank" rel="noreferrer" className="cta-outline magnetic">Book a Free Strategy Call →</a>
            </div>
            <div className="hero-stats reveal-text" style={{ transitionDelay: '0.6s' }}>
                <div className="hero-stat"><strong>100%</strong><span>Client Satisfaction</span></div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat"><strong>4–6 Wks</strong><span>Avg. Delivery</span></div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat"><strong>3×</strong><span>Avg. Lead Increase</span></div>
            </div>
        </section>

        <section id="services" className="container">
            <h2 className="section-title">Specialized Solutions</h2>
            <div className="services-grid">
                <div className="card animate">
                    <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, transparent 70%)' }}></div>
                    <i className="fas fa-graduation-cap"></i>
                    <h3>LMS &amp; Training Hubs</h3>
                    <p>Arresto engineers enterprise-grade compliance engines and certification platforms that turn complex educational content into flawless, interactive user flows. Proven at scale in high-stakes training.</p>
                </div>
                <div className="card animate" style={{ animationDelay: '0.1s' }}>
                    <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(255, 0, 127, 0.15) 0%, transparent 70%)' }}></div>
                    <i className="fas fa-chart-line"></i>
                    <h3>Conversion Mastery</h3>
                    <p>Every pixel is engineered to convert. Arresto combines behavioral psychology, strategic trust-building, and seamless user paths to turn passive traffic into high-value clients.</p>
                </div>
                <div className="card animate" style={{ animationDelay: '0.2s' }}>
                    <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(138, 43, 226, 0.2) 0%, transparent 70%)' }}></div>
                    <i className="fas fa-search-dollar"></i>
                    <h3>High-Intent SEO</h3>
                    <p>Arresto doesn't just aim for page-one rankings; we build permanent search domination. Targeting high-intent local keywords to drive pre-qualified leads directly to your business.</p>
                </div>
                <div className="card animate" style={{ animationDelay: '0.3s' }}>
                    <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)' }}></div>
                    <i className="fas fa-laptop-code"></i>
                    <h3>Custom Web Apps</h3>
                    <p>We engineer robust, scalable web applications and SaaS platforms. Using cutting-edge frameworks like React and Node.js, we build secure, lightning-fast portals tailored to your complex business logic.</p>
                </div>
                <div className="card animate" style={{ animationDelay: '0.4s' }}>
                    <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 70%)' }}></div>
                    <i className="fas fa-magic"></i>
                    <h3>Immersive UI/UX</h3>
                    <p>We don’t just build websites; we craft interactive digital art. Leveraging WebGL and fluid physics-based animations, we create unforgettable, premium brand experiences that command attention.</p>
                </div>
                <div className="card animate" style={{ animationDelay: '0.5s' }}>
                    <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)' }}></div>
                    <i className="fas fa-network-wired"></i>
                    <h3>API Integrations</h3>
                    <p>Seamlessly connect your business tools. We develop secure backend architectures and custom API integrations to automate your workflows and unify your digital infrastructure.</p>
                </div>
                <div className="card animate" style={{ animationDelay: '0.6s' }}>
                    <div className="card-glow" style={{ background: 'radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, transparent 70%)' }}></div>
                    <i className="fas fa-bolt"></i>
                    <h3>Performance Tuning</h3>
                    <p>Speed is a feature that directly impacts revenue. We provide technical performance audits and rebuilds to guarantee sub-second load times, perfect Core Web Vitals, and maximum SEO visibility.</p>
                </div>
            </div>
        </section>

        <section id="pricing" className="container">
            <span className="section-label">Investment</span>
            <h2 className="section-title">Transparent Pricing</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', maxWidth: '600px', margin: '-3rem auto 4rem' }}>No rigid packages or hidden costs. Arresto engineers highly flexible digital solutions tailored entirely around your specific budget and goals.</p>
            
            <div className="pricing-grid">
                <div className="pricing-card">
                    <div className="pricing-tier">Premium Landing Page</div>
                    <div className="pricing-price">From R15,000</div>
                    <p className="pricing-desc">High-performance, conversion-optimized landing pages designed to turn your paid traffic into qualified leads.</p>
                    <ul className="pricing-features">
                        <li>✅ Bespoke UI/UX Design</li>
                        <li>✅ Sub-second Load Times</li>
                        <li>✅ Mobile-First Architecture</li>
                        <li>✅ Lead Capture Integration</li>
                        <li>✅ Fundamental SEO Setup</li>
                    </ul>
                    <a href="#contact" className="pricing-cta-outline">Inquire Now</a>
                </div>
                <div className="pricing-card pricing-featured">
                    <div className="pricing-popular">Most Popular</div>
                    <div className="pricing-tier">Enterprise LMS Hub</div>
                    <div className="pricing-price">From R35,000</div>
                    <p className="pricing-desc">End-to-end bespoke course platforms with robust student management, testing, and compliance features.</p>
                    <ul className="pricing-features">
                        <li>✅ Everything in Landing Page</li>
                        <li>✅ Custom Course Architecture</li>
                        <li>✅ User Dashboard &amp; Profiles</li>
                        <li>✅ Payment Gateway Integration</li>
                        <li>✅ Certification &amp; Compliance Tracking</li>
                    </ul>
                    <a href="#contact" className="cta-button" style={{ display: 'block', textAlign: 'center' }}>Start Your Platform</a>
                </div>
                <div className="pricing-card" style={{ borderTop: '4px solid #f59e0b' }}>
                    <div className="pricing-tier" style={{ color: '#f59e0b' }}>Growth &amp; Maintenance</div>
                    <div className="pricing-price">From R3,500<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></div>
                    <p className="pricing-desc">Ensure your platform remains secure, lightning-fast, and continuously optimized for search engines.</p>
                    <ul className="pricing-features">
                        <li>✅ Premium Cloud Hosting</li>
                        <li>✅ 24/7 Uptime Monitoring</li>
                        <li>✅ Daily Backups &amp; Security Scans</li>
                        <li>✅ Monthly Technical SEO Audits</li>
                        <li>✅ Priority Support &amp; Updates</li>
                    </ul>
                    <a href="#contact" className="pricing-cta-outline">View Retainer Options</a>
                </div>
            </div>

            <PricingEstimator />
        </section>

        <section id="newsletter" className="container" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '40px', margin: '4rem 5%', textAlign: 'center', color: 'white', padding: '4rem 2rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Get a Free Automated SEO &amp; Speed Audit</h2>
            <p style={{ opacity: '0.9', maxWidth: '500px', margin: '0 auto 2.5rem' }}>Discover exactly why your current website isn't converting. Drop your URL below and we'll send a comprehensive technical report directly to your inbox.</p>
            <LeadMagnetForm />
        </section>

      </main>
      
      <footer className="site-footer">
          <div className="footer-grid">
              <div className="footer-brand">
                  <div className="logo">ARRESTO.</div>
                  <p style={{ color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '260px', fontSize: '0.95rem' }}>Building premium digital experiences for forward-thinking South African brands.</p>
              </div>
              <div className="footer-col">
                  <h5>Services</h5>
                  <a href="#services">Web Design</a>
                  <a href="#services">LMS Platforms</a>
                  <a href="#services">Custom Web Apps</a>
                  <a href="#services">Immersive UI/UX</a>
                  <a href="#services">API Integrations</a>
                  <a href="#services">SEO &amp; Growth</a>
                  <a href="#services">Conversion UX</a>
                  <a href="#services">Performance Tuning</a>
              </div>
              <div className="footer-col">
                  <h5>Company</h5>
                  <a href="#about">About Us</a>
                  <a href="#portfolio">Our Work</a>
                  <a href="#pricing">Budget &amp; Pricing</a>
                  <a href="#contact">Contact</a>
              </div>
          </div>
          <div className="footer-bottom">
              <p>© 2026 Arresto Web Design. All rights reserved.</p>
          </div>
      </footer>
    </>
  );
}
