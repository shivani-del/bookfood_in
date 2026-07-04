import { db } from "../data.js";

export function renderAdmin(container, navigateTo) {
  
  function renderLayout() {
    container.innerHTML = `
      <div class="app-container">
        <!-- Dashboard Sidebar -->
        <aside class="app-sidebar" id="app-sidebar">
          <div>
            <div class="sidebar-logo">
              <span class="logo-icon"><i data-lucide="leaf"></i></span>
              <span>BOOKFOOD</span>
            </div>
            
            <div class="sidebar-label">Navigation</div>
            <div class="sidebar-menu">
              <div class="sidebar-item" id="sb-customer">
                <i data-lucide="utensils"></i> Dining Portal
              </div>
              <div class="sidebar-item" id="sb-restaurant">
                <i data-lucide="chef-hat"></i> Kitchen Manager
              </div>
              <div class="sidebar-item active" id="sb-admin">
                <i data-lucide="shield-check"></i> Admin Panel
              </div>
            </div>
            
            <div class="sidebar-label">Account</div>
            <div class="sidebar-menu">
              <div class="sidebar-item" id="sb-logout">
                <i data-lucide="log-out"></i> Return to Site
              </div>
            </div>
          </div>
          
          <div class="sidebar-user">
            <div class="user-profile">
              <div class="user-avatar" style="background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);">SA</div>
              <div class="user-info">
                <span class="user-name">Super Admin</span>
                <span class="user-role">Global Platform Manager</span>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Workspace -->
        <main class="app-main">
          <header class="app-header">
            <div class="app-title-area">
              <h2>Global Admin Panel</h2>
              <p>Monitor platform metrics, approve restaurant onboarding requests, and check system logs</p>
            </div>
            <div class="app-header-actions">
              <button class="btn btn-secondary btn-icon" id="btn-toggle-sidebar" style="display:none;">
                <i data-lucide="menu"></i>
              </button>
              <div style="font-size:0.8rem; background-color:var(--primary-light); color:var(--primary); padding: 8px 16px; border-radius: 20px; font-weight:700; display:flex; align-items:center; gap:6px;">
                <i data-lucide="shield" style="width:14px; height:14px;"></i> Secure Sandbox Mode
              </div>
            </div>
          </header>
          
          <!-- App Viewport -->
          <div class="app-viewport" id="admin-viewport">
            <!-- Populated dynamically -->
          </div>
        </main>
      </div>
    `;

    // Wire sidebar links
    document.getElementById("sb-customer").addEventListener("click", () => navigateTo("customer"));
    document.getElementById("sb-restaurant").addEventListener("click", () => navigateTo("restaurant"));
    document.getElementById("sb-admin").addEventListener("click", () => renderInnerView());
    document.getElementById("sb-logout").addEventListener("click", () => navigateTo("landing"));

    // Mobile sidebar triggers
    const toggleSidebarBtn = document.getElementById("btn-toggle-sidebar");
    const sidebar = document.getElementById("app-sidebar");
    const checkViewportWidth = () => {
      if (window.innerWidth <= 768) {
        toggleSidebarBtn.style.display = "inline-flex";
      } else {
        toggleSidebarBtn.style.display = "none";
        sidebar.classList.remove("mobile-open");
      }
    };
    window.addEventListener("resize", checkViewportWidth);
    checkViewportWidth();

    toggleSidebarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sidebar.classList.toggle("mobile-open");
    });

    document.querySelector(".app-main").addEventListener("click", () => {
      if (sidebar.classList.contains("mobile-open")) {
        sidebar.classList.remove("mobile-open");
      }
    });

    renderInnerView();
  }

  function renderInnerView() {
    const viewport = document.getElementById("admin-viewport");
    if (!viewport) return;

    // Collect fresh platform stats
    const stats = db.getAdminStats();
    const totalTransactions = db.orders.reduce((sum, o) => sum + o.total, 0);

    viewport.innerHTML = `
      <div class="animate-fade-in">
        <!-- Core Stats Cards -->
        <div class="admin-stats-grid">
          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: var(--primary-light); color: var(--primary);">
              <i data-lucide="building-2"></i>
            </div>
            <div>
              <div class="stat-number">${stats.activeRestaurants}</div>
              <div class="stat-label">Active Partners</div>
            </div>
          </div>

          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: var(--secondary-light); color: var(--secondary);">
              <i data-lucide="shopping-cart"></i>
            </div>
            <div>
              <div class="stat-number">${stats.totalOrders}</div>
              <div class="stat-label">Total Platform Orders</div>
            </div>
          </div>

          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: #E8F5E9; color: var(--success);">
              <i data-lucide="trending-up"></i>
            </div>
            <div>
              <div class="stat-number">$${totalTransactions.toFixed(2)}</div>
              <div class="stat-label">Gross Dining GMV</div>
            </div>
          </div>

          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: #FFF8E1; color: #B78103;">
              <i data-lucide="wallet"></i>
            </div>
            <div>
              <div class="stat-number">$${stats.commission.toFixed(2)}</div>
              <div class="stat-label">Earnings (15% Comm.)</div>
            </div>
          </div>
        </div>

        <!-- Onboarding list & Server monitoring split -->
        <div class="admin-grid-split">
          <!-- Left: Onboarding Queue -->
          <div class="table-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
              <h3 style="font-size:1.15rem; font-weight:700;">Partner Onboarding Queue</h3>
              <span class="badge badge-secondary">${db.partners.filter(p => p.status === "pending").length} Pending Requests</span>
            </div>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom: 20px;">
              Verify that restaurants fulfill nutritional transparency checklists before approving listing parameters.
            </p>
            
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Restaurant Name</th>
                  <th>Manager</th>
                  <th>Health Score</th>
                  <th>Status</th>
                  <th style="text-align:right;">Actions</th>
                </tr>
              </thead>
              <tbody id="partners-queue-rows">
                <!-- Row listings populated dynamically -->
              </tbody>
            </table>
          </div>

          <!-- Right: Health Monitor and Logs -->
          <div style="display:flex; flex-direction:column; gap:32px;">
            <!-- Health metrics -->
            <div class="card">
              <h3 style="font-size:1.05rem; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                <i data-lucide="activity" style="color:var(--primary);"></i> Platform Health & API
              </h3>
              
              <div style="display:flex; flex-direction:column; gap:16px;">
                <div>
                  <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:600; margin-bottom:4px;">
                    <span>Server CPU Load</span>
                    <span>18%</span>
                  </div>
                  <div class="system-health-bar">
                    <div class="system-health-fill" style="width: 18%;"></div>
                  </div>
                </div>

                <div>
                  <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:600; margin-bottom:4px;">
                    <span>API Query Latency</span>
                    <span>42ms</span>
                  </div>
                  <div class="system-health-bar">
                    <div class="system-health-fill" style="width: 8%; background-color:#4CAF50;"></div>
                  </div>
                </div>

                <div>
                  <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:600; margin-bottom:4px;">
                    <span>Database Memory</span>
                    <span>324 MB / 1024 MB</span>
                  </div>
                  <div class="system-health-bar">
                    <div class="system-health-fill" style="width: 32%; background-color:#FFC107;"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Simulation Transaction Feed Logs -->
            <div class="card">
              <h3 style="font-size:1.05rem; margin-bottom:12px; display:flex; align-items:center; gap:8px;">
                <i data-lucide="terminal" style="color:var(--primary);"></i> Live Transaction Feed
              </h3>
              
              <div id="admin-logs-container" style="display:flex; flex-direction:column; gap:8px; font-family:monospace; font-size:0.75rem; background-color:var(--bg); padding:16px; border-radius:8px; border:1px solid var(--border); max-height: 200px; overflow-y: auto;">
                <!-- Logs list populated by loop -->
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    renderPartnersList();
    renderSystemLogs();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderPartnersList() {
    const listBody = document.getElementById("partners-queue-rows");
    if (!listBody) return;

    if (db.partners.length === 0) {
      listBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center; color:var(--text-light); padding:24px;">
            No partnership onboard listings available.
          </td>
        </tr>
      `;
      return;
    }

    listBody.innerHTML = db.partners.map(p => `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.manager}</td>
        <td>
          <span class="badge badge-success" style="font-weight:700;">
            ${p.healthScore}% Match
          </span>
        </td>
        <td>
          <span class="badge ${p.status === 'approved' ? 'badge-primary' : 'badge-accent'}">
            ${p.status.toUpperCase()}
          </span>
        </td>
        <td style="text-align:right;">
          ${p.status === "pending" ? `
            <button class="btn btn-primary btn-approve-partner" style="padding: 6px 12px; font-size:0.75rem;" data-id="${p.id}">
              Approve
            </button>
          ` : `
            <span style="color:var(--success); font-size:0.8rem; font-weight:600;">Listed On App</span>
          `}
        </td>
      </tr>
    `).join("");

    // Approval click action
    listBody.querySelectorAll(".btn-approve-partner").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const success = db.approvePartner(id);
        if (success) {
          showFloatingToast(`Approved and listed partner ${id}!`);
          renderInnerView();
        }
      });
    });
  }

  function renderSystemLogs() {
    const logsContainer = document.getElementById("admin-logs-container");
    if (!logsContainer) return;

    const baseLogs = [
      `[SYS] Server connected successfully.`,
      `[SYS] Database cache loaded. 3 restaurants synced.`,
      `[SYS] Stripe webhook listener status: OK`
    ];

    // Read active orders and reservations to generate dynamic log items
    db.orders.forEach(o => {
      baseLogs.push(`[ORD] Order ${o.id} status changed to [${o.status.toUpperCase()}] for ${o.restaurantName}.`);
    });

    db.reservations.forEach(r => {
      baseLogs.push(`[RES] Seat booking ${r.id} confirmed at Table ${r.tableId} (${r.restaurantName}).`);
    });

    // Sort logs arbitrarily to make it look sequential
    logsContainer.innerHTML = baseLogs.map(log => `
      <div style="border-bottom: 1px solid var(--border-light); padding-bottom: 4px; color: var(--text-muted);">
        ${log}
      </div>
    `).join("");

    // Auto scroll logs container to bottom
    logsContainer.scrollTop = logsContainer.scrollHeight;
  }

  function showFloatingToast(msg) {
    if (window.showToast) {
      window.showToast(msg, "success");
      return;
    }
    const toast = document.createElement("div");
    toast.className = "glass";
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      padding: 12px 24px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--primary);
      color: var(--primary);
      font-weight: 600;
      font-size: 0.9rem;
      z-index: 10000;
      box-shadow: var(--shadow-md);
      animation: fadeIn 0.3s ease-out;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = "pulse 0.5s reverse";
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 500);
    }, 2000);
  }

  renderLayout();
}
