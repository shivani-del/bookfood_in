import { db } from "../data.js";

export function renderRestaurant(container, navigateTo) {
  let activeRestaurantId = "green-gourmet"; // Default restaurant to manage
  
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
              <div class="sidebar-item active" id="sb-restaurant">
                <i data-lucide="chef-hat"></i> Kitchen Manager
              </div>
              <div class="sidebar-item" id="sb-admin">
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
              <div class="user-avatar" style="background: linear-gradient(135deg, var(--secondary) 0%, var(--accent) 100%);">GR</div>
              <div class="user-info">
                <span class="user-name">Giovanni Rossi</span>
                <span class="user-role">Head Chef & Owner</span>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Workspace -->
        <main class="app-main">
          <header class="app-header">
            <div class="app-title-area">
              <h2 id="view-title">Kitchen Operations</h2>
              <p id="view-subtitle">Monitor live orders, manage reservations and menu lists</p>
            </div>
            
            <!-- Restaurant Switcher -->
            <div class="app-header-actions">
              <button class="btn btn-secondary btn-icon" id="btn-toggle-sidebar" style="display:none;">
                <i data-lucide="menu"></i>
              </button>
              
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">MANAGING:</span>
                <select class="btn btn-secondary" style="padding: 8px 16px; border-radius: 8px; font-weight:600;" id="restaurant-selector">
                  ${db.restaurants.map(r => `
                    <option value="${r.id}" ${r.id === activeRestaurantId ? 'selected' : ''}>${r.name}</option>
                  `).join("")}
                </select>
              </div>
            </div>
          </header>
          
          <!-- App Viewport -->
          <div class="app-viewport" id="restaurant-viewport">
            <!-- Populated dynamically -->
          </div>
        </main>
      </div>
    `;

    // Wire sidebar links
    document.getElementById("sb-customer").addEventListener("click", () => navigateTo("customer"));
    document.getElementById("sb-restaurant").addEventListener("click", () => renderInnerView());
    document.getElementById("sb-admin").addEventListener("click", () => navigateTo("admin"));
    document.getElementById("sb-logout").addEventListener("click", () => navigateTo("landing"));

    // Wire restaurant selector change
    const selector = document.getElementById("restaurant-selector");
    selector.addEventListener("change", () => {
      activeRestaurantId = selector.value;
      renderInnerView();
    });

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
    const viewport = document.getElementById("restaurant-viewport");
    if (!viewport) return;

    const rest = db.restaurants.find(r => r.id === activeRestaurantId);
    if (!rest) return;

    // Filter orders and reservations for this restaurant
    const restOrders = db.orders.filter(o => o.restaurantId === activeRestaurantId);
    const restRes = db.reservations.filter(r => r.restaurantId === activeRestaurantId);

    // Calculate revenue stats
    const totalEarnings = restOrders
      .filter(o => o.status !== "pending")
      .reduce((sum, o) => sum + o.total, 0);

    viewport.innerHTML = `
      <div class="animate-fade-in">
        <!-- KPI Cards Grid -->
        <div class="admin-stats-grid">
          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: var(--primary-light); color: var(--primary);">
              <i data-lucide="shopping-bag"></i>
            </div>
            <div>
              <div class="stat-number" id="kpi-orders-count">${restOrders.length}</div>
              <div class="stat-label">Total Pre-Orders</div>
            </div>
          </div>

          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: var(--secondary-light); color: var(--secondary);">
              <i data-lucide="dollar-sign"></i>
            </div>
            <div>
              <div class="stat-number" id="kpi-revenue">$${totalEarnings.toFixed(2)}</div>
              <div class="stat-label">Pre-Order Revenue</div>
            </div>
          </div>

          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: #FFF8E1; color: #B78103;">
              <i data-lucide="calendar"></i>
            </div>
            <div>
              <div class="stat-number" id="kpi-res-count">${restRes.length}</div>
              <div class="stat-label">Reservations Today</div>
            </div>
          </div>

          <div class="card stat-widget hover-scale">
            <div class="stat-icon" style="background-color: #E0F7FA; color: #00838F;">
              <i data-lucide="clock"></i>
            </div>
            <div>
              <div class="stat-number">12 mins</div>
              <div class="stat-label">Avg. Prep Speed</div>
            </div>
          </div>
        </div>

        <!-- Charts & Peak Analysis -->
        <div class="analytics-section">
          <!-- Live traffic simulator -->
          <div class="analytics-chart-box">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h3 style="font-size:1.1rem; font-weight:700;">Peak Pre-Ordering Hours</h3>
              <span class="badge badge-primary">Live Simulator</span>
            </div>
            <div class="chart-container">
              <div class="chart-bar" style="height: 30%;" data-value="12">
                <span class="chart-label">11 AM</span>
              </div>
              <div class="chart-bar" style="height: 85%;" data-value="45">
                <span class="chart-label">12 PM</span>
              </div>
              <div class="chart-bar chart-bar-orange" style="height: 95%;" data-value="52">
                <span class="chart-label">01 PM</span>
              </div>
              <div class="chart-bar" style="height: 40%;" data-value="18">
                <span class="chart-label">02 PM</span>
              </div>
              <div class="chart-bar" style="height: 20%;" data-value="8">
                <span class="chart-label">05 PM</span>
              </div>
              <div class="chart-bar chart-bar-orange" style="height: 75%;" data-value="38">
                <span class="chart-label">07 PM</span>
              </div>
              <div class="chart-bar" style="height: 90%;" data-value="48">
                <span class="chart-label">08 PM</span>
              </div>
            </div>
          </div>

          <!-- Quick Actions Panel -->
          <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; padding:24px;">
            <h3 style="font-size:1.05rem; margin-bottom:12px;">Seating Status</h3>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
                <span style="color:var(--text-muted);">Occupancy rate</span>
                <strong>${((rest.tables.filter(t => t.status === "reserved").length / rest.tables.length) * 100).toFixed(0)}%</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
                <span style="color:var(--text-muted);">Seating Capacity</span>
                <strong>${rest.tables.reduce((sum, t) => sum + t.seats, 0)} Seats</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
                <span style="color:var(--text-muted);">Reserved Tables</span>
                <strong>${rest.tables.filter(t => t.status === "reserved").length} / ${rest.tables.length}</strong>
              </div>
            </div>
            
            <button class="btn btn-secondary" style="width:100%; margin-top:20px; font-size:0.8rem; padding:10px;" id="btn-reset-seating">
              Reset Seating Plan
            </button>
          </div>
        </div>

        <!-- Grid Layout: Orders Kanban Board & Reservations/Menu Manager split -->
        <div style="display:grid; grid-template-columns: 2fr 1fr; gap:32px;">
          <!-- Left: Pre-orders Column Pipelines -->
          <div>
            <h3 style="font-size:1.2rem; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
              <i data-lucide="kanban" style="color:var(--primary);"></i> Live Order Board
            </h3>
            
            <div class="rest-dashboard-grid" style="margin-top:0;">
              <!-- 1. PENDING -->
              <div class="rest-board-col">
                <div class="board-col-title">
                  <span>📥 Incoming</span>
                  <span class="badge badge-secondary" style="padding: 2px 6px;">
                    ${restOrders.filter(o => o.status === "pending").length}
                  </span>
                </div>
                <div class="orders-list-col" id="col-pending" style="display:flex; flex-direction:column; gap:12px;">
                  <!-- Pending Cards -->
                </div>
              </div>

              <!-- 2. PREPARING -->
              <div class="rest-board-col">
                <div class="board-col-title">
                  <span>🍳 Preparing</span>
                  <span class="badge badge-accent" style="padding: 2px 6px;">
                    ${restOrders.filter(o => o.status === "preparing").length}
                  </span>
                </div>
                <div class="orders-list-col" id="col-preparing" style="display:flex; flex-direction:column; gap:12px;">
                  <!-- Preparing Cards -->
                </div>
              </div>

              <!-- 3. READY -->
              <div class="rest-board-col">
                <div class="board-col-title">
                  <span>🍽️ Serving / Ready</span>
                  <span class="badge badge-success" style="padding: 2px 6px;">
                    ${restOrders.filter(o => o.status === "ready").length}
                  </span>
                </div>
                <div class="orders-list-col" id="col-ready" style="display:flex; flex-direction:column; gap:12px;">
                  <!-- Ready Cards -->
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Menu manager & Reservations calendar list -->
          <div style="display:flex; flex-direction:column; gap:32px;">
            <!-- Live Bookings Calendar -->
            <div class="card">
              <h3 style="font-size:1.1rem; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                <i data-lucide="calendar" style="color:var(--primary);"></i> Reservation Log
              </h3>
              
              <div style="display:flex; flex-direction:column; gap:12px;" id="reservations-log-list">
                <!-- Log entries -->
              </div>
            </div>

            <!-- Menu Editor (Quick Add) -->
            <div class="card">
              <h3 style="font-size:1.1rem; margin-bottom:16px; display:flex; align-items:center; gap:8px;">
                <i data-lucide="plus-circle" style="color:var(--primary);"></i> Add Menu Dish
              </h3>
              
              <form id="add-dish-form" style="display:flex; flex-direction:column; gap:12px;">
                <div>
                  <input type="text" placeholder="Dish Name (e.g. Protein Pasta)" required style="width:100%; border:1px solid var(--border); border-radius:8px; padding:10px; background-color:var(--bg);" id="form-dish-name">
                </div>
                <div style="display:flex; gap:8px;">
                  <input type="number" step="0.01" placeholder="Price ($)" required style="flex:1; border:1px solid var(--border); border-radius:8px; padding:10px; background-color:var(--bg);" id="form-dish-price">
                  <select style="flex:1.2; border:1px solid var(--border); border-radius:8px; padding:10px; background-color:var(--bg); font-weight:600;" id="form-dish-cat">
                    <option value="Mains">Mains</option>
                    <option value="Appetizers">Appetizers</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Desserts">Desserts</option>
                  </select>
                </div>
                <div style="display:flex; gap:8px;">
                  <input type="number" placeholder="Health Score (1-100)" required style="flex:1; border:1px solid var(--border); border-radius:8px; padding:10px; background-color:var(--bg);" id="form-dish-health">
                  <input type="number" placeholder="Calories (kcal)" required style="flex:1; border:1px solid var(--border); border-radius:8px; padding:10px; background-color:var(--bg);" id="form-dish-calories">
                </div>
                <div style="display:flex; gap:8px; font-size:0.8rem; color:var(--text-muted); padding:4px;">
                  <label><input type="checkbox" id="form-tag-vegan" value="Vegan"> Vegan</label>
                  <label><input type="checkbox" id="form-tag-keto" value="Keto"> Keto</label>
                  <label><input type="checkbox" id="form-tag-lc" value="Low-Carb"> Low Carb</label>
                </div>
                <button type="submit" class="btn btn-primary" style="width:100%; padding:10px; font-size:0.9rem;">
                  Add Dish to Menu
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;

    // Reset seating action
    document.getElementById("btn-reset-seating").addEventListener("click", () => {
      rest.tables.forEach(t => t.status = "available");
      db.saveToStorage();
      renderInnerView();
      showFloatingToast("Seating chart reset!");
    });

    // Wire Add Dish form submit
    document.getElementById("add-dish-form").addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("form-dish-name").value;
      const price = document.getElementById("form-dish-price").value;
      const category = document.getElementById("form-dish-cat").value;
      const healthScore = document.getElementById("form-dish-health").value;
      const calories = document.getElementById("form-dish-calories").value;
      
      const tags = [];
      if (document.getElementById("form-tag-vegan").checked) tags.push("Vegan");
      if (document.getElementById("form-tag-keto").checked) tags.push("Keto");
      if (document.getElementById("form-tag-lc").checked) tags.push("Low-Carb");

      const success = db.addMenuItem(activeRestaurantId, {
        name, price, category, healthScore, calories, tags, emoji: "🥗"
      });

      if (success) {
        showFloatingToast(`Successfully added ${name}!`);
        renderInnerView();
      }
    });

    renderKanbanColumns(restOrders);
    renderReservationsCalendar(restRes);

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Render tickets into columns
  function renderKanbanColumns(orders) {
    const colPending = document.getElementById("col-pending");
    const colPreparing = document.getElementById("col-preparing");
    const colReady = document.getElementById("col-ready");

    if (!colPending || !colPreparing || !colReady) return;

    const pendingOrders = orders.filter(o => o.status === "pending");
    const preparingOrders = orders.filter(o => o.status === "preparing");
    const readyOrders = orders.filter(o => o.status === "ready");

    const buildTicketHtml = (o) => `
      <div class="order-ticket animate-fade-in" data-id="${o.id}">
        <div class="ticket-header">
          <strong>${o.id}</strong>
          <span class="badge badge-primary">${o.tableId ? 'Table ' + o.tableId : 'Pick Up'}</span>
        </div>
        
        <div class="ticket-items">
          ${o.items.map(item => `
            <div class="ticket-item">• ${item.quantity}x ${item.name}</div>
          `).join("")}
        </div>
        
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <span style="font-size:0.75rem; color:var(--text-light);">${o.createdAt}</span>
          <div class="ticket-actions">
            ${o.status === "pending" ? `
              <button class="btn btn-primary btn-ticket-next" style="padding: 4px 8px; font-size: 0.75rem;" data-id="${o.id}" data-next="preparing">
                Accept Prep
              </button>
            ` : ""}
            ${o.status === "preparing" ? `
              <button class="btn btn-orange btn-ticket-next" style="padding: 4px 8px; font-size: 0.75rem;" data-id="${o.id}" data-next="ready">
                Ready to Serve
              </button>
            ` : ""}
            ${o.status === "ready" ? `
              <button class="btn btn-secondary btn-ticket-next" style="padding: 4px 8px; font-size: 0.75rem;" data-id="${o.id}" data-next="completed">
                Complete Order
              </button>
            ` : ""}
          </div>
        </div>
      </div>
    `;

    colPending.innerHTML = pendingOrders.length === 0 
      ? `<div style="text-align:center; color:var(--text-light); font-size:0.8rem; padding: 12px 0;">No pending tickets</div>`
      : pendingOrders.map(buildTicketHtml).join("");

    colPreparing.innerHTML = preparingOrders.length === 0 
      ? `<div style="text-align:center; color:var(--text-light); font-size:0.8rem; padding: 12px 0;">No active cooking</div>`
      : preparingOrders.map(buildTicketHtml).join("");

    colReady.innerHTML = readyOrders.length === 0 
      ? `<div style="text-align:center; color:var(--text-light); font-size:0.8rem; padding: 12px 0;">No meals ready</div>`
      : readyOrders.map(buildTicketHtml).join("");

    // Wire button events
    const attachTicketEvents = (col) => {
      col.querySelectorAll(".btn-ticket-next").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-id");
          const next = btn.getAttribute("data-next");
          db.updateOrderStatus(id, next);
          renderInnerView();
          showFloatingToast(`Ticket ${id} advanced to ${next}!`);
        });
      });
    };

    attachTicketEvents(colPending);
    attachTicketEvents(colPreparing);
    attachTicketEvents(colReady);
  }

  function renderReservationsCalendar(resList) {
    const listContainer = document.getElementById("reservations-log-list");
    if (!listContainer) return;

    if (resList.length === 0) {
      listContainer.innerHTML = `<div style="color:var(--text-light); font-size:0.85rem; text-align:center; padding:16px 0;">No table reservations scheduled today</div>`;
      return;
    }

    listContainer.innerHTML = resList.map(res => `
      <div style="display:flex; justify-content:space-between; align-items:center; background-color:var(--bg); border:1px solid var(--border); padding:10px 14px; border-radius:8px; font-size:0.85rem;">
        <div>
          <span style="font-weight:700;">${res.name}</span>
          <div style="font-size:0.75rem; color:var(--text-light);">${res.time} • ${res.guests} Guests</div>
        </div>
        <span class="badge badge-primary">Table ${res.tableId}</span>
      </div>
    `).join("");
  }

  function showFloatingToast(msg) {
    if (window.showToast) {
      window.showToast(msg, "info");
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
      border: 1px solid var(--secondary);
      color: var(--secondary);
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
