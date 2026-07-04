import { db } from "../data.js";

export function renderLanding(container, navigateTo) {
  container.innerHTML = `
    <!-- Navbar (Matched to bookfood.in navbar) -->
    <nav class="navbar glass" id="landing-navbar">
      <div class="logo">
        <a href="#top">
          <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop/MT8zvDox0W9Ss2np/bookfood-01-J5cB0vdj0jFVT7dJ.png" alt="BookFood Logo">
        </a>
      </div>
      
      <div class="nav-links" id="landing-nav-links">
        <div class="nav-item"><a href="#top">Home</a></div>
        <div class="nav-item"><a href="#features">Services</a></div>
        
        <!-- Our Work Dropdown Menu -->
        <div class="nav-item" id="nav-work-trigger">
          <a href="#features" style="display:flex; align-items:center; gap:4px;">Our Work <span style="font-size:0.6rem; vertical-align:middle;">▼</span></a>
          <div class="dropdown-menu">
            <a href="#/customer" class="dropdown-item" id="dropdown-restaurants">Restaurants</a>
            <a href="#/customer" class="dropdown-item" id="dropdown-farms">Farms & Markets</a>
          </div>
        </div>
        
        <div class="nav-item"><a href="#contact-anchor">Contact</a></div>
      </div>
      
      <div class="nav-actions">
        <!-- Header Social Icons (matched to bookfood.in) -->
        <div style="display:flex; gap:12px; margin-right:16px;" class="header-socials-desktop">
          <a href="https://www.instagram.com/" target="_blank" class="social-icon" style="width:32px; height:32px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          <a href="https://www.facebook.com/" target="_blank" class="social-icon" style="width:32px; height:32px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://www.linkedin.com/" target="_blank" class="social-icon" style="width:32px; height:32px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="https://twitter.com/" target="_blank" class="social-icon" style="width:32px; height:32px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          </a>
        </div>
        <button class="btn btn-primary" id="btn-launch-app" style="padding: 8px 16px; font-size:0.85rem;">Launch App</button>
      </div>

      <div class="menu-toggle" id="mobile-menu-toggle" style="padding: 8px;">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
      </div>
    </nav>

    <!-- Sticky tagline bar (Matched exactly) -->
    <div style="background-color: var(--surface); color: var(--text); border-bottom: 1px solid var(--border); padding: 8px 8%; text-align: center; font-size: 0.85rem; font-family: var(--font-serif); font-weight: 700; margin-top: 110px; z-index: 10;">
      "Your table ready when you arrive."
    </div>

    <!-- 1. Hero Block (With 3D-Interactive Glassmorphic Card Shield) -->
    <header class="hero" style="margin-top: 0; background-image: url('https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/MT8zvDox0W9Ss2np/screenshot-2026-05-13-123921-qC7KuBX0kdaxdjeV.png'); background-size: cover; background-position: center; min-height: 85vh; position: relative; padding: 0;">
      
      <!-- Interactive Buttons positioned exactly over the baked-in layout -->
      <div class="hero-actions" style="
        position: absolute;
        bottom: 11%;
        left: 8%;
        display: flex;
        gap: 16px;
        margin: 0;
        z-index: 10;
      ">
        <button class="btn btn-primary hover-scale animate-fade-in" id="btn-view-work" style="
          padding: 14px 28px; 
          font-size: 0.95rem; 
          background-color: var(--primary); 
          font-family: var(--font);
          border: none;
          box-shadow: 0 4px 12px rgba(47, 79, 63, 0.2);
        ">View our work</button>
        
        <button class="btn btn-secondary hover-scale animate-fade-in" id="btn-hero-launch" style="
          padding: 14px 28px; 
          font-size: 0.95rem; 
          background-color: white; 
          color: var(--text);
          border: 1px solid var(--border);
          font-family: var(--font);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        ">Launch App</button>
      </div>
      
    </header>

    <!-- 2. Proof Block (Replicated from bookfood.in, Reveal-on-scroll integrated) -->
    <section class="how-it-works reveal-on-scroll" id="metrics-section" style="background-color: #eae8e4; padding: 80px 8%;">
      <div class="section-header" style="margin-bottom: 48px;">
        <span class="badge badge-primary" style="margin-bottom: 12px; background-color: var(--primary-light); color: var(--primary);">Our metrics</span>
        <h2 style="font-family: var(--font-display); font-size: 2.2rem; color: var(--text); font-weight: 500;">Packed tables, sold-out harvests</h2>
      </div>

      <div class="steps-container" style="grid-template-columns: repeat(3, 1fr); margin-top: 0; gap: 32px;">
        <div class="card hover-scale" style="text-align: center; border-radius: var(--radius-md); padding: 40px 24px;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background-color: var(--primary-light); color: var(--primary); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
          </div>
          <h3 id="count-reservation" style="font-family: var(--font-display); font-size: 2.5rem; font-weight: 700; color: var(--text); margin-bottom: 8px;">0%</h3>
          <p style="font-size: 0.95rem; color: var(--text-muted);">average reservation increase</p>
        </div>

        <div class="card hover-scale" style="text-align: center; border-radius: var(--radius-md); padding: 40px 24px;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background-color: var(--primary-light); color: var(--primary); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          </div>
          <h3 id="count-diners" style="font-family: var(--font-display); font-size: 2.5rem; font-weight: 700; color: var(--text); margin-bottom: 8px;">0</h3>
          <p style="font-size: 0.95rem; color: var(--text-muted);">active local diners engaged</p>
        </div>

        <div class="card hover-scale" style="text-align: center; border-radius: var(--radius-md); padding: 40px 24px;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background-color: var(--primary-light); color: var(--primary); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <h3 id="count-sellouts" style="font-family: var(--font-display); font-size: 2.5rem; font-weight: 700; color: var(--text); margin-bottom: 8px;">0%</h3>
          <p style="font-size: 0.95rem; color: var(--text-muted);">CSA subscription sellouts</p>
        </div>
      </div>
    </section>

    <!-- 3. Focus / Services Block (Replicated from bookfood.in, Reveal-on-scroll integrated) -->
    <section class="features reveal-on-scroll" id="features" style="background-color: var(--secondary); color: white; padding: 100px 8%;">
      <div class="section-header" style="max-width: 800px; margin-bottom: 60px;">
        <span class="badge" style="margin-bottom: 12px; background-color: rgba(255,255,255,0.15); color: white;">Our focus</span>
        <h2 style="font-family: var(--font-display); font-size: 2.6rem; color: white; font-weight: 500; margin-bottom: 16px;">Tactile content, measurable growth</h2>
        <p style="color: rgba(255,255,255,0.85); font-size: 1.15rem; font-family: var(--font-serif); font-style: italic;">
          "We bridge the kitchen and the screen with culinary literacy and professional Scandinavian food styling."
        </p>
      </div>

      <div class="features-grid">
        <div class="feature-card hover-scale" style="background-color: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.12); color: white;">
          <div class="feature-icon-wrapper" style="background-color: rgba(255,255,255,0.1); color: white;"><i data-lucide="camera"></i></div>
          <h3 style="font-family: var(--font-display); font-weight: 600; font-size: 1.25rem;">01 / Visuals</h3>
          <h4 style="font-family: var(--font-display); font-size: 1.1rem; font-weight: 400; color: #ffcd35; margin-bottom: 8px;">High-end food styling</h4>
          <p style="color: rgba(255,255,255,0.8); font-size: 0.95rem;">Tactile, natural daylight photography that captures steam rising from plates and the raw beauty of seasonal ingredients.</p>
        </div>

        <div class="feature-card hover-scale" style="background-color: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.12); color: white;">
          <div class="feature-icon-wrapper" style="background-color: rgba(255,255,255,0.1); color: white;"><i data-lucide="calendar"></i></div>
          <h3 style="font-family: var(--font-display); font-weight: 600; font-size: 1.25rem;">02 / Strategy</h3>
          <h4 style="font-family: var(--font-display); font-size: 1.1rem; font-weight: 400; color: #ffcd35; margin-bottom: 8px;">Campaign management</h4>
          <p style="color: rgba(255,255,255,0.8); font-size: 0.95rem;">We coordinate your publishing around the harvest calendar and the evening rush to capture diners when they are hungry.</p>
        </div>

        <div class="feature-card hover-scale" style="background-color: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.12); color: white;">
          <div class="feature-icon-wrapper" style="background-color: rgba(255,255,255,0.1); color: white;"><i data-lucide="target"></i></div>
          <h3 style="font-family: var(--font-display); font-weight: 600; font-size: 1.25rem;">03 / Marketing</h3>
          <h4 style="font-family: var(--font-display); font-size: 1.1rem; font-weight: 400; color: #ffcd35; margin-bottom: 8px;">Local growth plans</h4>
          <p style="color: rgba(255,255,255,0.8); font-size: 0.95rem;">Targeted local campaigns designed to convert digital engagement into physical foot traffic and sold-out CSA boxes.</p>
        </div>
      </div>
    </section>

    <!-- 4. Manifesto / Philosophy Block (Replicated from bookfood.in, Reveal-on-scroll integrated) -->
    <section class="how-it-works reveal-on-scroll" id="manifesto-section" style="background-color: var(--bg); padding: 100px 8%; border-bottom: 1px solid var(--border);">
      <div class="section-header" style="margin-bottom: 32px;">
        <span class="badge badge-primary" style="margin-bottom: 12px; background-color: var(--primary-light); color: var(--primary);">The manifesto</span>
      </div>
      <div style="max-width: 800px; margin: 0 auto; text-align: center;">
        <h4 style="font-family: var(--font-display); font-size: 1.9rem; font-weight: 400; line-height: 1.4; color: var(--text); margin-bottom: 24px;">
          "A great tomato deserves more than a stock caption. We capture the dirt on the skin and the steam off the plate to tell your authentic story."
        </h4>
        <p style="font-family: var(--font-serif); font-style: italic; color: var(--primary); font-weight: 700; font-size: 1.05rem;">
          — Pomodoro Editorial Team
        </p>
      </div>
    </section>

    <!-- 5. Contact Section (Replicated exactly from bookfood.in screenshot layout, Reveal-on-scroll integrated) -->
    <section class="contact-section reveal-on-scroll" id="contact-anchor">
      <div class="contact-grid">
        <div class="contact-left">
          <h3>Get in touch</h3>
          <h2>Gather at our table</h2>
          <p>
            We limit our active client roster to ensure deep, hands-on focus. Reach out to schedule a discovery call in your kitchen or on your farm.
          </p>
        </div>
        
        <div>
          <form class="contact-form" id="bookfood-web-contact-form">
            <div class="form-group">
              <label for="form-name">Name*</label>
              <input type="text" class="form-control" id="form-name" placeholder="Your Name" required>
            </div>
            
            <div class="form-group">
              <label for="form-email">Email Address*</label>
              <input type="email" class="form-control" id="form-email" placeholder="contact@bookfood.in" required>
            </div>
            
            <div class="form-group">
              <label for="form-phone">Phone Number</label>
              <input type="text" class="form-control" id="form-phone" placeholder="+91 00000 00000">
            </div>
            
            <div class="form-group">
              <label for="form-message">Tell us *</label>
              <textarea class="form-control" id="form-message" rows="4" required></textarea>
            </div>
            
            <button type="submit" class="btn btn-primary" style="margin-top: 8px; padding: 14px 28px; width: fit-content; align-self: flex-start;">Send Message</button>
          </form>
        </div>
      </div>
    </section>

    <!-- Footer (Cover image style + exact contact details + correct copyright) -->
    <footer class="footer" id="footer-anchor">
      <div class="footer-grid">
        <div>
          <div class="footer-logo">
            <span>Bookfood pvt. ltd.</span>
          </div>
          <p class="footer-desc">Sustainable Dining, Smarter Living.</p>
          
          <!-- Socials inline SVGs -->
          <div class="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" class="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://www.facebook.com/" target="_blank" class="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://www.linkedin.com/" target="_blank" class="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://twitter.com/" target="_blank" class="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>
        </div>

        <div class="footer-links-col">
          <nav class="footer-nav" style="margin-bottom:20px;">
            <a href="#top">Home</a>
            <a href="#features">Services</a>
            <a href="#/customer" id="footer-restaurants-link">Our Work</a>
            <a href="#contact-anchor">Contact</a>
          </nav>
          
          <!-- Exact Contact Lines -->
          <div style="text-align:right; font-family:var(--font); font-size: 0.9rem; line-height: 1.8; color:#b8bbc6;" class="footer-contact-details">
            <p style="margin-bottom: 6px;"><a href="mailto:contact@bookfood.in" style="text-decoration: underline; color:inherit;">contact@bookfood.in</a></p>
            <p style="margin-bottom: 6px;"><a href="tel:+919974997591" style="text-decoration: underline; color:inherit;">+91 9974 9975 91</a></p>
            <p><a href="tel:+919974997508" style="text-decoration: underline; color:inherit;">+91 9974 9975 08</a></p>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Pomodoro-Campaigns built around the harvest calendar. All rights reserved.</span>
        <div style="display: flex; gap: 24px;">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  `;

  // Attach nav event listeners
  document.getElementById("btn-launch-app").addEventListener("click", () => navigateTo("customer"));
  document.getElementById("btn-hero-launch").addEventListener("click", () => navigateTo("customer"));

  document.getElementById("btn-view-work").addEventListener("click", () => {
    document.getElementById("features").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("dropdown-restaurants").addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("customer");
  });
  document.getElementById("dropdown-farms").addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("customer");
  });
  document.getElementById("footer-restaurants-link").addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("customer");
  });

  // Mobile Hamburger Toggle Action
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const navLinks = document.getElementById("landing-nav-links");
  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      navLinks.classList.toggle("mobile-open");
    });
  }

  // Handle Form Submission with Custom Toast Engine
  const contactForm = document.getElementById("bookfood-web-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("form-name").value;
      
      if (window.showToast) {
        window.showToast(`Thank you, ${name}! Your inquiry has been sent. We'll reach out shortly.`, "success");
      }
      contactForm.reset();
    });
  }

  // IntersectionObserver for scroll-reveal animations and stat countUp
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  let statsTriggered = false;

  const countUp = (elementId, target, duration, suffix = "") => {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    let start = 0;
    const increment = target / (duration / 16);
    
    const animate = () => {
      start += increment;
      if (start >= target) {
        el.innerText = target + suffix;
      } else {
        el.innerText = Math.floor(start) + suffix;
        requestAnimationFrame(animate);
      }
    };
    animate();
  };

  let revealObserver = null;
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          
          // Trigger stat counts if metrics section enters viewport
          if (entry.target.id === "metrics-section" && !statsTriggered) {
            statsTriggered = true;
            countUp("count-reservation", 140, 1500, "%");
            countUp("count-diners", 12, 1200, "k+");
            countUp("count-sellouts", 100, 1500, "%");
          }
          
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
    container.observer = revealObserver; // save for cleanup reference
  } else {
    // Fallback: immediately reveal all and fill stats
    revealElements.forEach(el => el.classList.add("revealed"));
    const resEl = document.getElementById("count-reservation");
    const dinEl = document.getElementById("count-diners");
    const sellEl = document.getElementById("count-sellouts");
    if (resEl) resEl.innerText = "140%";
    if (dinEl) dinEl.innerText = "12k+";
    if (sellEl) sellEl.innerText = "100%";
  }

  // Handle Deferred scroll target on initial render
  if (window.pendingScrollTarget) {
    const target = document.querySelector(window.pendingScrollTarget);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
        // Clear hash from URL representation
        setTimeout(() => { history.replaceState(null, null, ' '); }, 800);
      }, 300);
    }
    window.pendingScrollTarget = null;
  }

  // Attach navbar background change on scroll
  const handleScroll = () => {
    const nav = document.getElementById("landing-navbar");
    if (nav) {
      if (window.scrollY > 50) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    }
  };
  window.addEventListener("scroll", handleScroll);
  
  container.cleanup = () => {
    window.removeEventListener("scroll", handleScroll);
    if (container.observer) {
      container.observer.disconnect();
    }
  };

  // Re-initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}
