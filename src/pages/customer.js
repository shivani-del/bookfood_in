import { db } from "../data.js";

export function renderCustomer(container, navigateTo) {
  let activeRestaurant = null; // when a restaurant card is clicked, show its menu details
  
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
              <div class="sidebar-item active" id="sb-customer">
                <i data-lucide="utensils"></i> Dining Portal
              </div>
              <div class="sidebar-item" id="sb-restaurant">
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
              <div class="user-avatar">AJ</div>
              <div class="user-info">
                <span class="user-name">Alex Johnson</span>
                <span class="user-role">Fitness Diner</span>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Workspace -->
        <main class="app-main">
          <header class="app-header">
            <div class="app-title-area">
              <h2 id="view-title">Healthy Dining Portal</h2>
              <p id="view-subtitle">Select dietary profile and discover customized menus</p>
            </div>
            <div class="app-header-actions">
              <button class="btn btn-secondary btn-icon" id="btn-toggle-sidebar" style="display:none;">
                <i data-lucide="menu"></i>
              </button>
              <div class="notification-bell">
                <i data-lucide="bell" style="width: 22px; height: 22px;"></i>
                <span class="bell-dot"></span>
              </div>
            </div>
          </header>
          
          <!-- App Viewport -->
          <div class="app-viewport" id="customer-viewport">
            <!-- Dynamic Sub-view (Directory or Details) loaded here -->
          </div>
        </main>
      </div>

      <!-- Modal placeholder -->
      <div id="modal-container"></div>
    `;
    
    // Wire up sidebar navigation
    document.getElementById("sb-customer").addEventListener("click", () => {
      activeRestaurant = null;
      renderInnerView();
    });
    document.getElementById("sb-restaurant").addEventListener("click", () => navigateTo("restaurant"));
    document.getElementById("sb-admin").addEventListener("click", () => navigateTo("admin"));
    document.getElementById("sb-logout").addEventListener("click", () => navigateTo("landing"));

    // Handle responsive sidebar toggle on mobile
    const toggleSidebarBtn = document.getElementById("btn-toggle-sidebar");
    const sidebar = document.getElementById("app-sidebar");
    
    // Check if mobile button should be visible (handled by CSS, but set block display in JS if window width is small)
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
    
    // Clicking main content closes mobile sidebar
    document.querySelector(".app-main").addEventListener("click", () => {
      if (sidebar.classList.contains("mobile-open")) {
        sidebar.classList.remove("mobile-open");
      }
    });

    renderInnerView();
  }

  function renderInnerView() {
    const viewport = document.getElementById("customer-viewport");
    if (!viewport) return;
    
    if (activeRestaurant) {
      renderRestaurantDetail(viewport, activeRestaurant);
    } else {
      renderRestaurantDirectory(viewport);
    }
    
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // --- SUBVIEW: DIRECTORY ---
  function renderRestaurantDirectory(container) {
    // Title update
    document.getElementById("view-title").textContent = "Healthy Dining Portal";
    document.getElementById("view-subtitle").textContent = "Select dietary profile and discover customized menus";
    
    // Render dietary selectors and recommendations scroll
    container.innerHTML = `
      <div class="animate-fade-in">
        <!-- Diet Profile Selector -->
        <h3 class="recommendations-header">Your Dietary Profile</h3>
        <div class="diet-selector">
          <button class="diet-pill ${db.dietaryPreference === "All" ? "active" : ""}" data-diet="All">🥗 All Foods</button>
          <button class="diet-pill ${db.dietaryPreference === "Keto" ? "active" : ""}" data-diet="Keto">🥩 Keto (Low Carb)</button>
          <button class="diet-pill ${db.dietaryPreference === "Vegan" ? "active" : ""}" data-diet="Vegan">🌱 Vegan (Plant-Based)</button>
          <button class="diet-pill ${db.dietaryPreference === "Low-Carb" ? "active" : ""}" data-diet="Low-Carb">🥬 Low Carb</button>
        </div>

        <!-- Recommendations Section -->
        <div id="ai-recs-container">
          <!-- Populated by helper -->
        </div>

        <!-- Restaurant Explorer -->
        <div class="explore-section">
          <h3 class="recommendations-header" style="margin-bottom: 20px;">Discover Restaurants</h3>
          
          <!-- Search & Sort Panel -->
          <div class="search-bar-container" style="margin-bottom: 16px;">
            <div class="search-input-wrapper" style="flex: 2;">
              <i data-lucide="search"></i>
              <input type="text" placeholder="Search restaurants by name, tags, or cuisine..." id="rest-search-input">
            </div>
            <select class="btn btn-secondary" style="border-radius: var(--radius-md); padding: 12px; font-size: 0.85rem;" id="sort-selector">
              <option value="rating">★ Highest Rated</option>
              <option value="distance">📍 Nearest Distance</option>
            </select>
          </div>

          <!-- Comprehensive Filter Panel -->
          <div class="filter-panel card" style="padding: 16px; margin-bottom: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; background: var(--surface);">
            <!-- Cuisine Select -->
            <div class="filter-group">
              <label class="filter-label" style="font-size: 0.75rem; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">Cuisine</label>
              <select class="form-control" id="filter-cuisine" style="padding: 8px; font-size: 0.85rem; border-radius: var(--radius-sm); width: 100%; border: 1px solid var(--border); background: var(--surface);">
                <option value="all">All Cuisines</option>
                <option value="organic">Organic Salads & Wraps</option>
                <option value="grain">Grains & Bowls</option>
                <option value="steakhouse">Steakhouse / Beef</option>
                <option value="bistro">Healthy Bistro</option>
              </select>
            </div>

            <!-- Price Select -->
            <div class="filter-group">
              <label class="filter-label" style="font-size: 0.75rem; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">Price Range</label>
              <select class="form-control" id="filter-price" style="padding: 8px; font-size: 0.85rem; border-radius: var(--radius-sm); width: 100%; border: 1px solid var(--border); background: var(--surface);">
                <option value="all">All Prices</option>
                <option value="$">$ (Budget)</option>
                <option value="$$">$$ (Moderate)</option>
                <option value="$$$">$$$ (Premium)</option>
              </select>
            </div>

            <!-- Distance Select -->
            <div class="filter-group">
              <label class="filter-label" style="font-size: 0.75rem; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">Max Distance</label>
              <select class="form-control" id="filter-distance" style="padding: 8px; font-size: 0.85rem; border-radius: var(--radius-sm); width: 100%; border: 1px solid var(--border); background: var(--surface);">
                <option value="all">Any Distance</option>
                <option value="1">&lt; 1.0 km</option>
                <option value="2">&lt; 2.0 km</option>
                <option value="3">&lt; 3.0 km</option>
              </select>
            </div>

            <!-- Veg/Non-Veg Select -->
            <div class="filter-group">
              <label class="filter-label" style="font-size: 0.75rem; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">Veg / Non-Veg</label>
              <select class="form-control" id="filter-veg" style="padding: 8px; font-size: 0.85rem; border-radius: var(--radius-sm); width: 100%; border: 1px solid var(--border); background: var(--surface);">
                <option value="all">All Types</option>
                <option value="Veg">Vegetarian Only</option>
                <option value="Non-Veg">Non-Veg Only</option>
                <option value="Both">Vegetarian-Friendly</option>
              </select>
            </div>

            <!-- Open Now Toggle -->
            <div class="filter-group" style="display:flex; align-items:center; gap:8px; padding-top: 18px;">
              <input type="checkbox" id="filter-open" style="width:16px; height:16px; cursor:pointer;">
              <label for="filter-open" style="font-size: 0.85rem; font-weight:600; color:var(--text); cursor:pointer; user-select:none;">Open Now</label>
            </div>

            <!-- Healthy Foods Toggle -->
            <div class="filter-group" style="display:flex; align-items:center; gap:8px; padding-top: 18px;">
              <input type="checkbox" id="filter-healthy" style="width:16px; height:16px; cursor:pointer;">
              <label for="filter-healthy" style="font-size: 0.85rem; font-weight:600; color:var(--text); cursor:pointer; user-select:none;">Healthy Only</label>
            </div>
          </div>

          <!-- Restaurants Grid -->
          <div class="restaurant-list-grid" id="restaurants-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
            <!-- Populated by helper -->
          </div>
        </div>
      </div>
    `;

    // Wire up diet pills
    const pills = container.querySelectorAll(".diet-pill");
    pills.forEach(pill => {
      pill.addEventListener("click", () => {
        pills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        db.dietaryPreference = pill.getAttribute("data-diet");
        updateDirectoryViews();
      });
    });

    // Wire search and filters listeners
    const searchInput = document.getElementById("rest-search-input");
    const sortSelect = document.getElementById("sort-selector");
    const filterCuisine = document.getElementById("filter-cuisine");
    const filterPrice = document.getElementById("filter-price");
    const filterDistance = document.getElementById("filter-distance");
    const filterVeg = document.getElementById("filter-veg");
    const filterOpen = document.getElementById("filter-open");
    const filterHealthy = document.getElementById("filter-healthy");
    
    searchInput.addEventListener("input", updateDirectoryViews);
    sortSelect.addEventListener("change", updateDirectoryViews);
    filterCuisine.addEventListener("change", updateDirectoryViews);
    filterPrice.addEventListener("change", updateDirectoryViews);
    filterDistance.addEventListener("change", updateDirectoryViews);
    filterVeg.addEventListener("change", updateDirectoryViews);
    filterOpen.addEventListener("change", updateDirectoryViews);
    filterHealthy.addEventListener("change", updateDirectoryViews);

    updateDirectoryViews();
  }

  function updateDirectoryViews() {
    renderRecommendations();
    renderRestaurantsList();
  }

  // AI recommendations rendering based on active diet profile
  function renderRecommendations() {
    const container = document.getElementById("ai-recs-container");
    if (!container) return;

    // Collect all dishes across all restaurants matching diet filter
    let recommendedDishes = [];
    db.restaurants.forEach(rest => {
      rest.menu.forEach(dish => {
        const matchesDiet = db.dietaryPreference === "All" || dish.tags.includes(db.dietaryPreference);
        if (matchesDiet) {
          recommendedDishes.push({ ...dish, restaurantId: rest.id, restaurantName: rest.name });
        }
      });
    });

    // Sort by health score
    recommendedDishes.sort((a,b) => b.healthScore - a.healthScore);
    
    // Slice top 5 recommendations
    const topRecs = recommendedDishes.slice(0, 5);

    if (topRecs.length === 0) {
      container.innerHTML = `
        <div style="background-color: var(--surface); border: 1px dashed var(--border); padding: 24px; text-align: center; border-radius: var(--radius-md);">
          <p style="color: var(--text-muted);">No exact matching dishes found for the selected filter.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <h3 class="recommendations-header">AI Personalized Suggestions</h3>
      <div class="recs-scroll">
        ${topRecs.map(dish => `
          <div class="rec-card hover-scale" data-rest-id="${dish.restaurantId}" data-dish-id="${dish.id}">
            <div class="health-score-badge">${dish.healthScore}</div>
            <div class="rec-img-placeholder">${dish.emoji}</div>
            <div>
              <div class="rec-title">${dish.name}</div>
              <div style="font-size: 0.75rem; color: var(--primary); font-weight: 600; margin-bottom: 6px;">
                ${dish.restaurantName}
              </div>
              <p class="rec-desc">${dish.desc}</p>
            </div>
            <div style="margin-top: 12px;">
              <div class="rec-macros" style="margin-bottom: 12px;">
                <span>🔥 ${dish.macros.calories} kcal</span>
                <span>🍗 ${dish.macros.protein}</span>
                <span>🍞 ${dish.macros.carbs}</span>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="item-price">$${dish.price.toFixed(2)}</span>
                <button class="btn btn-primary btn-add-rec" style="padding: 6px 12px; font-size: 0.75rem;" data-rest-id="${dish.restaurantId}" data-dish-id="${dish.id}">
                  Add Order
                </button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    // Add listeners to recommendations cards
    container.querySelectorAll(".rec-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-add-rec")) {
          e.stopPropagation();
          const rId = e.target.getAttribute("data-rest-id");
          const dId = e.target.getAttribute("data-dish-id");
          const rest = db.restaurants.find(r => r.id === rId);
          const dish = rest.menu.find(d => d.id === dId);
          db.addToCart(rId, dish);
          updateDirectoryViews();
          // Alert message
          showFloatingToast("Added to Cart!");
          return;
        }
        
        // Else go to restaurant detail
        const restId = card.getAttribute("data-rest-id");
        activeRestaurant = db.restaurants.find(r => r.id === restId);
        renderInnerView();
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderRestaurantsList() {
    const grid = document.getElementById("restaurants-grid");
    if (!grid) return;

    const query = document.getElementById("rest-search-input").value.toLowerCase();
    const sortVal = document.getElementById("sort-selector").value;

    const cuisineFilter = document.getElementById("filter-cuisine").value;
    const priceFilter = document.getElementById("filter-price").value;
    const distanceFilter = document.getElementById("filter-distance").value;
    const vegFilter = document.getElementById("filter-veg").value;
    const openNowFilter = document.getElementById("filter-open").checked;
    const healthyFilter = document.getElementById("filter-healthy").checked;

    // Filter restaurants
    let filtered = db.restaurants.filter(rest => {
      // 1. Search Query
      const matchName = rest.name.toLowerCase().includes(query);
      const matchTag = rest.tags.some(tag => tag.toLowerCase().includes(query));
      const matchCuisine = rest.cuisine.toLowerCase().includes(query);
      if (!matchName && !matchTag && !matchCuisine) return false;

      // 2. Cuisine Filter
      if (cuisineFilter !== "all") {
        if (cuisineFilter === "organic" && !rest.cuisine.toLowerCase().includes("organic")) return false;
        if (cuisineFilter === "grain" && !rest.cuisine.toLowerCase().includes("grain")) return false;
        if (cuisineFilter === "steakhouse" && !rest.cuisine.toLowerCase().includes("steak")) return false;
        if (cuisineFilter === "bistro" && !rest.cuisine.toLowerCase().includes("bistro")) return false;
      }

      // 3. Price Filter
      if (priceFilter !== "all" && rest.priceRange !== priceFilter) return false;

      // 4. Distance Filter
      if (distanceFilter !== "all") {
        const distNum = parseFloat(rest.distance);
        if (distNum > parseFloat(distanceFilter)) return false;
      }

      // 5. Veg Type Filter
      if (vegFilter !== "all" && rest.vegType !== vegFilter) return false;

      // 6. Open Now Filter (calculated relative to a standard current time, say 14:00/2 PM)
      if (openNowFilter) {
        const currentHour = new Date().getHours() || 14;
        if (currentHour < rest.openHours.open || currentHour >= rest.openHours.close) return false;
      }

      // 7. Healthy Foods Filter
      if (healthyFilter && !rest.isHealthy) return false;

      return true;
    });

    // Sort
    if (sortVal === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortVal === "distance") {
      filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 48px; text-align: center;">
          <p style="color: var(--text-muted);">No restaurants matching your search criteria were found.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(rest => {
      const freeTables = rest.tables.filter(t => t.status === "available").length;
      const currentHour = new Date().getHours() || 14;
      const isOpen = currentHour >= rest.openHours.open && currentHour < rest.openHours.close;

      return `
        <div class="rest-card hover-scale" data-id="${rest.id}" style="
          background: var(--surface);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          position: relative;
          cursor: pointer;
        ">
          <!-- Restaurant Card Image -->
          <div class="rest-card-image-container" style="
            position: relative;
            height: 180px;
            width: 100%;
            overflow: hidden;
          ">
            <img src="${rest.image}" alt="${rest.name}" style="
              width: 100%;
              height: 100%;
              object-fit: cover;
              transition: transform 0.3s ease;
            " class="card-img-hover">
            
            <!-- Badges Layered on Top -->
            <div style="position: absolute; top: 12px; left: 12px; display:flex; flex-direction:column; gap:6px;">
              <span class="badge" style="background: rgba(46, 125, 50, 0.9); color: white; backdrop-filter: blur(4px); font-size: 0.65rem; border: none; font-weight:700;">
                🥗 Health Score: ${rest.healthRating}%
              </span>
              <span class="badge" style="${isOpen ? 'background: #4CAF50;' : 'background: #E53935;'} color: white; font-size: 0.65rem; border: none; font-weight:700;">
                ${isOpen ? '● Open Now' : '● Closed'}
              </span>
            </div>
            
            <div style="position: absolute; top: 12px; right: 12px;">
              <span class="badge badge-accent" style="background: rgba(255, 193, 7, 0.95); color: #8A6D00; font-weight:800; font-size:0.75rem; border: none;">
                ★ ${rest.rating.toFixed(1)}
              </span>
            </div>
            
            <div style="position: absolute; bottom: 12px; left: 12px; display:flex; gap:6px;">
              <span class="badge" style="background: rgba(0,0,0,0.6); color: white; backdrop-filter: blur(4px); font-size:0.7rem; border: none;">
                📍 ${rest.distance}
              </span>
              <span class="badge" style="background: rgba(0,0,0,0.6); color: white; backdrop-filter: blur(4px); font-size:0.7rem; border: none;">
                ⚡ ${rest.deliveryTime}
              </span>
            </div>
          </div>
          
          <!-- Restaurant Details Body -->
          <div class="rest-card-body" style="padding: 20px; flex-grow: 1; display: flex; flex-direction: column;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <h4 class="rest-name" style="font-family: var(--font-display); font-size: 1.15rem; font-weight: 700; margin: 0; color: var(--text);">${rest.name}</h4>
              <span style="font-size: 0.9rem; font-weight: 700; color: var(--primary);">${rest.priceRange}</span>
            </div>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px; font-family: var(--font);">${rest.cuisine}</p>
            
            <!-- Tags -->
            <div class="rest-tags" style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom: 16px;">
              ${rest.tags.map(t => `<span class="badge" style="background-color: #f3f4f6; color: #4b5563; font-size: 0.65rem; padding: 2px 8px; border: none;">${t}</span>`).join("")}
            </div>
            
            <div style="margin-top: auto; border-top: 1px solid var(--border); padding-top: 16px; display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size: 0.8rem; color: var(--text); font-family: var(--font);">
                🍽️ <strong style="color:var(--primary); font-weight:700;">${freeTables}</strong> Tables Free
              </div>
              <button class="btn btn-primary btn-book-now" data-id="${rest.id}" style="padding: 8px 16px; font-size: 0.8rem; font-weight: 700; border-radius: var(--radius-sm);">
                Book Now ➔
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    // Add click listeners to restaurant cards and Book Now buttons
    grid.querySelectorAll(".rest-card").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        activeRestaurant = db.restaurants.find(r => r.id === id);
        renderInnerView();
      });
    });
  }

  // --- SUBVIEW: RESTAURANT DETAIL ---
  function renderRestaurantDetail(container, rest) {
    // Title update
    document.getElementById("view-title").textContent = rest.name;
    document.getElementById("view-subtitle").textContent = `${rest.cuisine} | Rating: ★ ${rest.rating.toFixed(1)} | Health Score: ${rest.healthRating}%`;

    container.innerHTML = `
      <div class="rest-detail-view animate-fade-in">
        <button class="btn btn-secondary btn-back" id="btn-detail-back" style="margin-bottom: 24px;">
          <i data-lucide="arrow-left" style="width: 14px; height:14px;"></i> Back to list
        </button>

        <div class="dining-split-layout">
          <!-- Left side: Tables Seating and Menu list -->
          <div>
            <!-- Section 1: Book Table -->
            <div class="card" style="margin-bottom: 32px; padding: 24px;">
              <h3 style="margin-bottom: 8px; display:flex; align-items:center; gap:8px;">
                <i data-lucide="calendar" style="color:var(--primary);"></i> Book a Dining Table
              </h3>
              <p style="font-size: 0.85rem; color:var(--text-muted); margin-bottom: 16px;">
                Selecting a seating layout reservation ensures your menu pre-order is synched directly to your arrivals.
              </p>
              
              <!-- Seating details parameters -->
              <div style="display:flex; gap:16px; margin-bottom: 20px; flex-wrap:wrap;">
                <div style="flex:1; min-width: 120px;">
                  <label style="font-size:0.75rem; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">GUESTS</label>
                  <select class="btn btn-secondary" style="width:100%; border-radius:8px; padding:10px;" id="booking-guests">
                    <option value="2" ${db.cart.guests === 2 ? 'selected' : ''}>2 Guests</option>
                    <option value="4" ${db.cart.guests === 4 ? 'selected' : ''}>4 Guests</option>
                    <option value="6" ${db.cart.guests === 6 ? 'selected' : ''}>6 Guests</option>
                  </select>
                </div>
                
                <div style="flex:1; min-width: 120px;">
                  <label style="font-size:0.75rem; font-weight:700; color:var(--text-muted); display:block; margin-bottom:4px;">TIME</label>
                  <select class="btn btn-secondary" style="width:100%; border-radius:8px; padding:10px;" id="booking-time">
                    <option value="12:00 PM" ${db.cart.time === "12:00 PM" ? 'selected' : ''}>12:00 PM</option>
                    <option value="01:00 PM" ${db.cart.time === "01:00 PM" ? 'selected' : ''}>01:00 PM</option>
                    <option value="06:30 PM" ${db.cart.time === "06:30 PM" ? 'selected' : ''}>06:30 PM</option>
                    <option value="07:30 PM" ${db.cart.time === "07:30 PM" ? 'selected' : ''}>07:30 PM</option>
                  </select>
                </div>
              </div>

              <!-- Tables Layout selector -->
              <div class="table-seating-grid" id="tables-grid">
                <!-- Populated dynamically -->
              </div>
              <div style="display:flex; justify-content:space-between; margin-top:12px; font-size:0.75rem; color:var(--text-light);">
                <span>🟢 Available</span>
                <span>🔴 Reserved</span>
                <span>🔵 Selected Table</span>
              </div>
            </div>

            <!-- Section 2: Customize Pre-order Menu -->
            <div class="card" style="padding: 24px;">
              <h3 style="margin-bottom: 16px; display:flex; align-items:center; gap:8px;">
                <i data-lucide="shopping-bag" style="color:var(--primary);"></i> Pre-Order Food
              </h3>
              
              <!-- Menu category tabs -->
              <div class="menu-categories" id="menu-categories-list">
                <span class="menu-category-btn active" data-category="All">All Items</span>
                <span class="menu-category-btn" data-category="Mains">Mains</span>
                <span class="menu-category-btn" data-category="Appetizers">Appetizers</span>
                <span class="menu-category-btn" data-category="Drinks">Drinks</span>
                <span class="menu-category-btn" data-category="Desserts">Desserts</span>
              </div>

              <!-- Menu Rows list -->
              <div class="menu-items-grid" id="menu-items-list">
                <!-- Populated by helper -->
              </div>
            </div>
          </div>

          <!-- Right side: Shopping Cart & Macro breakdown summary -->
          <div>
            <div class="cart-widget">
              <div class="cart-header">
                <span>Reservation Cart</span>
                <span id="cart-restaurant-name" style="font-size:0.75rem; color:var(--primary); font-weight:600;">
                  ${db.cart.restaurantId ? rest.name : "Empty"}
                </span>
              </div>

              <!-- Cart list -->
              <div id="cart-items-container" style="min-height: 120px;">
                <!-- Populated dynamically -->
              </div>

              <!-- Table booked indicator -->
              <div id="cart-table-indicator" style="border-top:1px dashed var(--border); padding: 12px 0; margin-top: 12px; font-size:0.85rem; color:var(--text-muted); display:none;">
                <!-- Populated dynamically -->
              </div>

              <!-- Macro calculations summary indicator -->
              <div style="background-color: var(--primary-light); color: var(--primary); padding: 12px; border-radius: var(--radius-sm); margin-top: 16px; font-size:0.8rem; border: 1px solid rgba(46,125,50,0.1);" id="cart-macros-indicator">
                <!-- Populated dynamically -->
              </div>

              <!-- Cart totals -->
              <div class="cart-total-area">
                <div class="cart-total-row">
                  <span>Subtotal</span>
                  <span id="cart-subtotal">$0.00</span>
                </div>
                <div class="cart-total-row">
                  <span>Tax (8%)</span>
                  <span id="cart-tax">$0.00</span>
                </div>
                <div class="cart-total-row grand">
                  <span>Total</span>
                  <span id="cart-total">$0.00</span>
                </div>
              </div>

              <!-- CTA buttons -->
              <div style="margin-top: 24px; display:flex; flex-direction:column; gap:12px;">
                <button class="btn btn-orange" style="width:100%;" id="btn-cart-checkout" disabled>
                  Book Table & Pre-Order
                </button>
                <button class="btn btn-secondary" style="width:100%;" id="btn-cart-clear">
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Back to listing action
    document.getElementById("btn-detail-back").addEventListener("click", () => {
      activeRestaurant = null;
      renderInnerView();
    });

    // Guest & Time Selector changes update cart details state
    const guestSelect = document.getElementById("booking-guests");
    const timeSelect = document.getElementById("booking-time");
    
    guestSelect.addEventListener("change", () => {
      db.cart.guests = parseInt(guestSelect.value);
    });
    timeSelect.addEventListener("change", () => {
      db.cart.time = timeSelect.value;
    });

    // Clear cart action
    document.getElementById("btn-cart-clear").addEventListener("click", () => {
      db.clearCart();
      updateDetailView();
      showFloatingToast("Cart cleared");
    });

    // Checkout action
    document.getElementById("btn-cart-checkout").addEventListener("click", () => {
      triggerCheckoutModal(rest);
    });

    // Render Table visual grid list
    renderTablesGrid(rest);
    
    // Render Menu items list
    let activeCategory = "All";
    const renderMenu = () => {
      const itemsContainer = document.getElementById("menu-items-list");
      if (!itemsContainer) return;

      const filteredMenu = rest.menu.filter(dish => {
        const matchesCategory = activeCategory === "All" || dish.category === activeCategory;
        const matchesDiet = db.dietaryPreference === "All" || dish.tags.includes(db.dietaryPreference);
        return matchesCategory && matchesDiet;
      });

      if (filteredMenu.length === 0) {
        itemsContainer.innerHTML = `
          <div style="padding: 24px; text-align: center; color: var(--text-muted);">
            No items match your dietary profile in this category.
          </div>
        `;
        return;
      }

      itemsContainer.innerHTML = filteredMenu.map(dish => {
        const cartItem = db.cart.items.find(i => i.id === dish.id);
        const qtyInCart = cartItem ? cartItem.quantity : 0;
        
        return `
          <div class="menu-item-row">
            <div class="menu-item-pic">${dish.emoji}</div>
            <div class="menu-item-details">
              <div style="display:flex; align-items:center; gap:8px;">
                <h4>${dish.name}</h4>
                <span class="badge badge-success" style="font-size:0.6rem; padding: 2px 6px;">
                  Score: ${dish.healthScore}
                </span>
              </div>
              <p class="menu-item-desc">${dish.desc}</p>
              <div class="macro-pills">
                <span class="macro-pill">🔥 ${dish.macros.calories} Kcal</span>
                <span class="macro-pill">Protein: ${dish.macros.protein}</span>
                <span class="macro-pill">Carbs: ${dish.macros.carbs}</span>
                <span class="macro-pill">Fat: ${dish.macros.fat}</span>
              </div>
            </div>
            
            <div class="menu-item-order">
              <span class="item-price">$${dish.price.toFixed(2)}</span>
              
              <!-- Quantity selection counters -->
              <div style="display:flex; align-items:center; gap:8px;">
                ${qtyInCart > 0 ? `
                  <button class="qty-btn btn-qty-minus" data-id="${dish.id}">-</button>
                  <span style="font-weight:600; font-size:0.9rem;">${qtyInCart}</span>
                ` : ""}
                <button class="qty-btn btn-qty-plus" data-id="${dish.id}">+</button>
              </div>
            </div>
          </div>
        `;
      }).join("");

      // Attach add/remove events
      itemsContainer.querySelectorAll(".btn-qty-plus").forEach(btn => {
        btn.addEventListener("click", () => {
          const dishId = btn.getAttribute("data-id");
          const dish = rest.menu.find(d => d.id === dishId);
          db.addToCart(rest.id, dish);
          updateDetailView();
        });
      });

      itemsContainer.querySelectorAll(".btn-qty-minus").forEach(btn => {
        btn.addEventListener("click", () => {
          const dishId = btn.getAttribute("data-id");
          db.removeFromCart(dishId);
          updateDetailView();
        });
      });
    };

    // Category button toggles
    const catButtons = container.querySelectorAll(".menu-category-btn");
    catButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        catButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.getAttribute("data-category");
        renderMenu();
      });
    });

    // Helper updates
    const updateDetailView = () => {
      renderMenu();
      renderCart(rest);
      renderTablesGrid(rest);
    };

    updateDetailView();
  }

  function renderTablesGrid(rest) {
    const grid = document.getElementById("tables-grid");
    if (!grid) return;

    grid.innerHTML = rest.tables.map(table => {
      const isSelected = db.cart.selectedTableId === table.id;
      let statusClass = "available";
      if (table.status === "reserved") statusClass = "reserved";
      if (isSelected) statusClass = "selected";

      const tooltipText = table.status === "reserved" 
        ? `Table ${table.id} (${table.seats} seats) is reserved` 
        : isSelected 
          ? `Table ${table.id} is selected for booking!` 
          : `Table ${table.id} is available. Click to select.`;

      return `
        <div class="table-node ${statusClass}" data-id="${table.id}" title="${tooltipText}" style="position: relative;">
          Table ${table.id}
          <span class="table-capacity">${table.seats} seats</span>
        </div>
      `;
    }).join("");

    // Table click actions
    grid.querySelectorAll(".table-node.available").forEach(node => {
      node.addEventListener("click", () => {
        const tableId = node.getAttribute("data-id");
        db.cart.selectedTableId = tableId;
        renderTablesGrid(rest);
        updateCartWidgetDetails(rest);
      });
    });

    grid.querySelectorAll(".table-node.selected").forEach(node => {
      node.addEventListener("click", () => {
        db.cart.selectedTableId = null;
        renderTablesGrid(rest);
        updateCartWidgetDetails(rest);
      });
    });
  }

  function renderCart(rest) {
    const container = document.getElementById("cart-items-container");
    if (!container) return;

    if (db.cart.items.length === 0) {
      container.innerHTML = `
        <div style="color:var(--text-light); text-align:center; padding: 24px 0; font-size:0.9rem;">
          <i data-lucide="shopping-cart" style="width:24px; height:24px; margin-bottom:8px; opacity:0.5;"></i>
          <p>No dishes pre-ordered yet.</p>
        </div>
      `;
      document.getElementById("cart-restaurant-name").textContent = "Empty";
      document.getElementById("btn-cart-checkout").disabled = !db.cart.selectedTableId;
      document.getElementById("cart-macros-indicator").style.display = "none";
      updateTotals(0,0,0);
      return;
    }

    document.getElementById("cart-restaurant-name").textContent = rest.name;

    container.innerHTML = db.cart.items.map(item => `
      <div class="cart-item">
        <div>
          <span class="cart-item-name">${item.name}</span>
          <div style="font-size:0.75rem; color:var(--text-muted);">$${item.price.toFixed(2)} each</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn btn-cart-qty-minus" data-id="${item.id}">-</button>
          <span style="font-weight:600;">${item.quantity}</span>
          <button class="qty-btn btn-cart-qty-plus" data-id="${item.id}">+</button>
        </div>
      </div>
    `).join("");

    // Attach listeners
    container.querySelectorAll(".btn-cart-qty-plus").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const dish = rest.menu.find(d => d.id === id);
        db.addToCart(rest.id, dish);
        renderCart(rest);
        // Force refresh table/menu counters
        const menuContainer = document.getElementById("menu-items-list");
        if (menuContainer) {
          // Trigger click of active category tab to refresh
          document.querySelector(".menu-category-btn.active").click();
        }
      });
    });

    container.querySelectorAll(".btn-cart-qty-minus").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        db.removeFromCart(id);
        renderCart(rest);
        // Force refresh table/menu counters
        const menuContainer = document.getElementById("menu-items-list");
        if (menuContainer) {
          document.querySelector(".menu-category-btn.active").click();
        }
      });
    });

    updateCartWidgetDetails(rest);
    
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function updateCartWidgetDetails(rest) {
    // Total macro math display
    const macroIndicator = document.getElementById("cart-macros-indicator");
    const totalCal = db.getCartCalories();
    
    if (totalCal > 0) {
      macroIndicator.style.display = "block";
      // Calculate total proteins/carbs in cart
      let totalP = 0, totalC = 0, totalF = 0;
      db.cart.items.forEach(item => {
        totalP += parseInt(item.macros.protein) * item.quantity;
        totalC += parseInt(item.macros.carbs) * item.quantity;
        totalF += parseInt(item.macros.fat) * item.quantity;
      });

      macroIndicator.innerHTML = `
        <div style="font-weight:700; margin-bottom:4px; font-size:0.85rem; display:flex; align-items:center; gap:4px;">
          <i data-lucide="sparkles" style="width:14px; height:14px;"></i> AI Nutritional Impact
        </div>
        <div>Total Calories: <strong>${totalCal} Kcal</strong></div>
        <div style="display:flex; justify-content:space-between; margin-top:4px; font-size:0.75rem; opacity:0.9;">
          <span>Prot: ${totalP}g</span>
          <span>Carb: ${totalC}g</span>
          <span>Fat: ${totalF}g</span>
        </div>
      `;
    } else {
      macroIndicator.style.display = "none";
    }

    // Table display details
    const tableInd = document.getElementById("cart-table-indicator");
    if (db.cart.selectedTableId) {
      tableInd.style.display = "block";
      tableInd.innerHTML = `
        <div style="display:flex; justify-content:space-between; font-weight:600;">
          <span>🍽️ Reserved Table</span>
          <span>Table ${db.cart.selectedTableId}</span>
        </div>
        <div style="font-size:0.75rem; opacity:0.8; margin-top:2px;">
          For ${db.cart.guests} Guests at ${db.cart.time}
        </div>
      `;
    } else {
      tableInd.style.display = "none";
    }

    // Totals calculations
    const totals = db.getCartTotal();
    updateTotals(totals.subtotal, totals.tax, totals.total);

    // Disable checkout button if no table selected AND no items in cart
    const checkoutBtn = document.getElementById("btn-cart-checkout");
    if (checkoutBtn) {
      // Must select a table to proceed (or have at least some items in cart, but let's require at least a table reservation OR order)
      const hasTable = !!db.cart.selectedTableId;
      const hasItems = db.cart.items.length > 0;
      checkoutBtn.disabled = !(hasTable || hasItems);
    }
  }

  function updateTotals(sub, tax, tot) {
    const subNode = document.getElementById("cart-subtotal");
    const taxNode = document.getElementById("cart-tax");
    const totNode = document.getElementById("cart-total");
    if (subNode) subNode.textContent = `$${sub.toFixed(2)}`;
    if (taxNode) taxNode.textContent = `$${tax.toFixed(2)}`;
    if (totNode) totNode.textContent = `$${tot.toFixed(2)}`;
  }

  // --- SUBVIEW: CHECKOUT RECEIPT MODAL ---
  function triggerCheckoutModal(rest) {
    const modalContainer = document.getElementById("modal-container");
    if (!modalContainer) return;

    // Place order transaction in DB
    const bookingDetails = db.placeReservationAndOrder("Alex Johnson", "555-0192");
    
    if (!bookingDetails) return;

    modalContainer.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-box">
          <div class="modal-close" id="btn-modal-close"><i data-lucide="x"></i></div>
          
          <div style="text-align:center;">
            <div style="width:56px; height:56px; border-radius:50%; background-color:#E8F5E9; color:#4CAF50; display:inline-flex; align-items:center; justify-content:center; margin-bottom:16px;">
              <i data-lucide="check" style="width:28px; height:28px;"></i>
            </div>
            <h2 class="modal-title" style="color:var(--primary);">Order & Booking Confirmed!</h2>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:20px;">
              Your table is reserved and the kitchen has received your healthy pre-order checklist.
            </p>
          </div>

          <div class="receipt-qr-wrapper">
            <div class="receipt-qr-code">
              <!-- Inline SVG representing vector QR code block -->
              <svg width="100%" height="100%" viewBox="0 0 100 100" style="padding: 10px;">
                <!-- Corner anchors -->
                <rect x="0" y="0" width="25" height="25" fill="#1A1A1A" />
                <rect x="3" y="3" width="19" height="19" fill="#FFFFFF" />
                <rect x="6" y="6" width="13" height="13" fill="#1A1A1A" />
                
                <rect x="75" y="0" width="25" height="25" fill="#1A1A1A" />
                <rect x="78" y="3" width="19" height="19" fill="#FFFFFF" />
                <rect x="81" y="6" width="13" height="13" fill="#1A1A1A" />
                
                <rect x="0" y="75" width="25" height="25" fill="#1A1A1A" />
                <rect x="3" y="78" width="19" height="19" fill="#FFFFFF" />
                <rect x="6" y="81" width="13" height="13" fill="#1A1A1A" />
                
                <!-- Random QR noise code blocks -->
                <rect x="35" y="5" width="10" height="5" fill="#1A1A1A" />
                <rect x="50" y="10" width="5" height="15" fill="#1A1A1A" />
                <rect x="60" y="5" width="10" height="10" fill="#1A1A1A" />
                <rect x="35" y="30" width="20" height="5" fill="#1A1A1A" />
                <rect x="5" y="35" width="10" height="10" fill="#1A1A1A" />
                <rect x="20" y="45" width="15" height="5" fill="#1A1A1A" />
                
                <rect x="45" y="45" width="15" height="15" fill="#2E7D32" /> <!-- Green center key -->
                
                <rect x="70" y="35" width="10" height="5" fill="#1A1A1A" />
                <rect x="85" y="30" width="5" height="20" fill="#1A1A1A" />
                <rect x="75" y="50" width="15" height="10" fill="#1A1A1A" />
                
                <rect x="35" y="70" width="15" height="5" fill="#1A1A1A" />
                <rect x="55" y="75" width="5" height="15" fill="#1A1A1A" />
                <rect x="65" y="85" width="15" height="5" fill="#1A1A1A" />
                <rect x="35" y="85" width="10" height="10" fill="#1A1A1A" />
              </svg>
            </div>
            <span style="font-family:monospace; font-size:0.75rem; font-weight:700; color:var(--text-muted); letter-spacing: 1px;">
              TICKET PASS: ${bookingDetails.orderId || bookingDetails.reservationId}
            </span>
          </div>

          <div style="font-size:0.85rem; border-top:1px solid var(--border); padding-top:16px; margin-top:20px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <span style="color:var(--text-muted);">Restaurant:</span>
              <strong style="color:var(--text);">${rest.name}</strong>
            </div>
            ${bookingDetails.reservationId ? `
              <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <span style="color:var(--text-muted);">Table Seated:</span>
                <strong style="color:var(--text);">Table ${db.cart.selectedTableId || 'T1'}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <span style="color:var(--text-muted);">Arrival Schedule:</span>
                <strong style="color:var(--text);">Today, ${db.cart.time || '12:00 PM'}</strong>
              </div>
            ` : ""}
            ${bookingDetails.orderId ? `
              <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <span style="color:var(--text-muted);">Pre-Order Ticket:</span>
                <strong style="color:var(--text);">${bookingDetails.orderId}</strong>
              </div>
            ` : ""}
          </div>

          <button class="btn btn-primary" style="width:100%; margin-top:24px;" id="btn-close-modal-confirm">
            Done
          </button>
        </div>
      </div>
    `;

    // Modal Close triggers redirect to active list
    const closeModal = () => {
      modalContainer.innerHTML = "";
      activeRestaurant = null; // Go back to restaurant directory explorer
      renderInnerView();
    };

    document.getElementById("btn-modal-close").addEventListener("click", closeModal);
    document.getElementById("btn-close-modal-confirm").addEventListener("click", closeModal);

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Helper floating toast notifications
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

  // Mount layout
  renderLayout();
}
