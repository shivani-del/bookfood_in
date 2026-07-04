import "./style.css";
import { renderLanding } from "./pages/landing.js";
import { renderCustomer } from "./pages/customer.js";
import { renderRestaurant } from "./pages/restaurant.js";
import { renderAdmin } from "./pages/admin.js";

// Main App Entry
document.addEventListener("DOMContentLoaded", () => {
  const appContainer = document.getElementById("app");
  if (!appContainer) return;

  // 1. Toast Notification System
  const toastContainer = document.createElement("div");
  toastContainer.id = "toast-container";
  toastContainer.style.cssText = `
    position: fixed;
    top: 24px;
    right: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    z-index: 9999;
    pointer-events: none;
  `;
  document.body.appendChild(toastContainer);

  window.showToast = (message, type = "success") => {
    const toast = document.createElement("div");
    toast.className = `toast glass animate-fade-in`;
    
    // Choose colors based on type
    let color = "var(--primary)";
    let bg = "var(--primary-light)";
    let icon = "✓";
    if (type === "error") {
      color = "var(--error)";
      bg = "#ffe8ef";
      icon = "✗";
    } else if (type === "warning") {
      color = "#b78103";
      bg = "var(--accent-light)";
      icon = "⚠";
    } else if (type === "info") {
      color = "var(--secondary)";
      bg = "var(--secondary-light)";
      icon = "ℹ";
    }

    toast.style.cssText = `
      padding: 16px 24px;
      border-radius: var(--radius-md);
      background-color: var(--surface);
      color: var(--text);
      font-weight: 600;
      font-size: 0.9rem;
      border-left: 5px solid ${color};
      box-shadow: var(--shadow-lg);
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 280px;
      max-width: 400px;
      pointer-events: auto;
      transform: translateX(100px);
      opacity: 0;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    `;

    toast.innerHTML = `
      <span style="display:inline-flex; align-items:center; justify-content:center; width:24px; height:24px; border-radius:50%; background-color:${bg}; color:${color}; font-weight:bold; font-size:0.8rem;">
        ${icon}
      </span>
      <span style="flex:1;">${message}</span>
      <button style="font-size:1.1rem; opacity:0.5; cursor:pointer;" onclick="this.parentElement.remove()">×</button>
    `;

    toastContainer.appendChild(toast);
    
    // Trigger transition Reflow
    setTimeout(() => {
      toast.style.transform = "translateX(0)";
      toast.style.opacity = "1";
    }, 10);

    // Auto dismiss after 3 seconds
    setTimeout(() => {
      toast.style.transform = "translateX(100px)";
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  };

  // 2. Demo Quick-Swapper Widget
  const swapper = document.createElement("div");
  swapper.id = "demo-role-swapper";
  swapper.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 999;
    font-family: var(--font);
  `;
  swapper.innerHTML = `
    <div class="swapper-pill glass" style="
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 18px;
      border-radius: 30px;
      box-shadow: var(--shadow-md);
      cursor: pointer;
      border: 1px solid var(--border);
      background-color: var(--surface-glass);
      transition: var(--transition-fast);
    ">
      <span style="font-size: 1.1rem;">⚡</span>
      <span style="font-size: 0.85rem; font-weight: 700; color: var(--text);">Quick Role Switcher</span>
      <span class="swapper-arrow" style="font-size: 0.7rem; transition: transform 0.3s;">▲</span>
    </div>
    
    <div class="swapper-menu glass" style="
      position: absolute;
      bottom: 50px;
      right: 0;
      width: 220px;
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      padding: 10px 0;
      display: none;
      flex-direction: column;
      gap: 4px;
      animation: fadeIn 0.25s ease;
    ">
      <div style="font-size:0.75rem; text-transform:uppercase; font-weight:700; color:var(--text-muted); padding: 8px 16px 4px 16px;">Select Demo view</div>
      <a href="#/" class="swapper-item" data-role="landing" style="display:flex; align-items:center; gap:10px; padding: 10px 16px; font-size:0.9rem; font-weight:600; color:var(--text);">
        <span>🌐</span> Landing Page
      </a>
      <a href="#/customer" class="swapper-item" data-role="customer" style="display:flex; align-items:center; gap:10px; padding: 10px 16px; font-size:0.9rem; font-weight:600; color:var(--text);">
        <span>🥑</span> Customer Portal
      </a>
      <a href="#/restaurant" class="swapper-item" data-role="restaurant" style="display:flex; align-items:center; gap:10px; padding: 10px 16px; font-size:0.9rem; font-weight:600; color:var(--text);">
        <span>🍳</span> Kitchen Display
      </a>
      <a href="#/admin" class="swapper-item" data-role="admin" style="display:flex; align-items:center; gap:10px; padding: 10px 16px; font-size:0.9rem; font-weight:600; color:var(--text);">
        <span>📊</span> Admin Dashboard
      </a>
    </div>
  `;

  document.body.appendChild(swapper);

  // Toggle Swapper Menu
  const pill = swapper.querySelector(".swapper-pill");
  const menu = swapper.querySelector(".swapper-menu");
  const arrow = swapper.querySelector(".swapper-arrow");

  pill.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpened = menu.style.display === "flex";
    menu.style.display = isOpened ? "none" : "flex";
    arrow.style.transform = isOpened ? "rotate(0)" : "rotate(180deg)";
  });

  document.addEventListener("click", () => {
    menu.style.display = "none";
    arrow.style.transform = "rotate(0)";
  });

  // Highlight Active Item in menu
  function updateActiveSwapperItem(hash) {
    const items = swapper.querySelectorAll(".swapper-item");
    items.forEach(item => {
      const role = item.getAttribute("data-role");
      const isActive = (hash === "#/" && role === "landing") || (hash.includes(role));
      item.style.backgroundColor = isActive ? "var(--primary-light)" : "transparent";
      item.style.color = isActive ? "var(--primary)" : "var(--text)";
    });
  }

  // Cleanup handler for page transitions
  let activeCleanup = null;

  // Core Router
  function router() {
    const hash = window.location.hash || "#/";

    // 1. Intercept smooth scrolling anchors (e.g. #features, #contact-anchor, #top)
    if (hash.startsWith("#") && !hash.startsWith("#/") && hash !== "#") {
      if (hash === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        updateActiveSwapperItem(hash);
        // Clear hash after scroll completes
        setTimeout(() => { history.replaceState(null, null, ' '); }, 800);
        return;
      }
      
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
        updateActiveSwapperItem(hash);
        // Clear hash after scroll completes
        setTimeout(() => { history.replaceState(null, null, ' '); }, 800);
        return;
      } else {
        // Deferred scroll: Navigate to home, then scroll once rendered
        window.pendingScrollTarget = hash;
        window.location.hash = "#/";
        return;
      }
    }

    // Execute previous page cleanup
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    
    // Clear DOM and reset classes
    appContainer.innerHTML = "";
    document.body.className = "";
    
    updateActiveSwapperItem(hash);

    // Router Mapping
    if (hash === "#/" || hash === "#/landing") {
      renderLanding(appContainer, navigateTo);
      activeCleanup = appContainer.cleanup || null;
    } else if (hash === "#/customer") {
      renderCustomer(appContainer, navigateTo);
      activeCleanup = appContainer.cleanup || null;
    } else if (hash === "#/restaurant") {
      renderRestaurant(appContainer, navigateTo);
      activeCleanup = appContainer.cleanup || null;
    } else if (hash === "#/admin") {
      renderAdmin(appContainer, navigateTo);
      activeCleanup = appContainer.cleanup || null;
    } else {
      window.location.hash = "#/";
    }
  }

  // Navigation Helper
  function navigateTo(route) {
    window.location.hash = `#/${route}`;
    // Show a helpful toast on transition
    let icon = "🌐";
    let name = "Landing Page";
    if (route === "customer") { icon = "🥑"; name = "Customer Portal"; }
    else if (route === "restaurant") { icon = "🍳"; name = "Kitchen Display Board"; }
    else if (route === "admin") { icon = "📊"; name = "Admin Console"; }
    window.showToast(`Switched to ${icon} ${name}`, "info");
  }

  // Event Listeners for Routing
  window.addEventListener("hashchange", router);
  
  // Initial Page Load Routing
  router();
});
