# BOOKFOOD 🥗
> **AI-Powered Healthy Dining & Smart Restaurant Ecosystem**

BOOKFOOD is a premium, modern, and highly interactive Single Page Application (SPA) designed to bridge the gap between organic farming, professional kitchen management, and customer-centric dietary profiling. 

The application features a fully replicated landing page styled after **[bookfood.in](https://bookfood.in/)**, combined with complete mock-database-backed interactive portals for **Customers**, **Kitchen Managers**, and **Platform Administrators**.

---

## 🌟 Key Features

### 1. Replicated Landing Page (bookfood.in Design Alignment)
*   **Exact Copywriting & Spacing**: Duplicates the messaging, typography (Fraunces & PT Serif), and warm color scheme (Forest Green, Cream, and Dark Charcoal) of the original site.
*   **Draggable Hero Actions**: Shunted CTA buttons to avoid overlapping the baked-in background screenshot logo, with HTML5 cursor grabbing physics.
*   **Metric Counter Animators**: Dynamic intersection count-ups that slide numbers from `0` to `140%`, `12k+`, and `100%` on scroll.
*   **Split-Column Contact Form**: Cream inputs with active submission validation and confirmation messages.
*   **Cover-Image Footer**: Plate background with dark opacity overlay containing corporate phone/email listings and correct copyrights.

### 2. Customer Dining Portal (`#/customer`)
*   **Dietary Profiling**: Filter suggestions by *Keto*, *Vegan*, *Low-Carb*, or *All Foods*.
*   **AI Personalized Suggestions**: Real-time calculated recommendations sorted by nutritionist-approved health scores with macro breakdowns.
*   **Advanced Search & Filter Panel**:
    *   **Cuisine Selection**: Organic Salads, Warm Grains, Steakhouse, Bistro.
    *   **Price Ranges**: `$`, `$$`, `$$$` selectors.
    *   **Max Distance**: Range metrics under 1 km, 2 km, or 3 km.
    *   **Veg / Non-Veg**: Filters for dietary categories.
    *   **Open Now & Healthy Only**: Filters based on live time coordinates and health scores.
*   **Enhanced Cards**: High-res images (Unsplash) with hover zoom-in animations, rating stars, delivery times, and direct table-booking action CTAs.
*   **Visual Table Seating Map**: Live room chart showing free, reserved, and selected tables with custom hover tooltips.
*   **Macronutrients impact tracker**: Sums up calories, protein, carbs, and fats in real-time as items are added to the checkout queue.

### 3. Restaurant Kitchen Board (`#/restaurant`)
*   **Live Order Monitors**: Live Kanban order stage flow showing *Pending*, *Preparing*, *Ready*, and *Completed* stages.
*   **Status Advancer**: Direct button updates that transition orders and fire global success toasts.
*   **Menu Creator Widget**: Form to dynamically append new dishes to the restaurant's menu card, calculating health scores and ingredient tags.

### 4. Admin Analytics Console (`#/admin`)
*   **KPI Metrics Cards**: Live statistics showing Active Restaurant partners, total system bookings, gross revenues, and platform commissions (15%).
*   **Partner Onboarding Board**: Approval deck for new bistro applicants. Clicking *Approve* dynamically imports and seeds the new restaurant and its menus into the search listings database.

### 5. Floating Quick-Swapper Demo Widget
*   A glassmorphic demo control widget sits in the bottom-right corner of the window.
*   Enables reviewers to switch instantly between the **Landing Page**, **Customer Portal**, **Kitchen Manager**, and **Admin Console** without navigating manually.

---

## 🛠️ Tech Stack & Architecture

*   **Core Logic**: Vanilla JavaScript (ES Modules syntax).
*   **Styling**: Modern CSS3 (featuring HSL tailored custom properties, glassmorphic filters, and keyframe animations).
*   **Build System**: Vite (provides Hot Module Replacement for rapid development).
*   **Icons**: Lucide Icons CDN + native optimized inline SVG injections for brand assets.
*   **Database**: Reactive LocalStorage state-management wrapper (`BookFoodDB` engine).

---

## 🚀 Getting Started

### Prerequisites
*   [Node.js](https://nodejs.org/) (v16.0 or higher recommended)
*   npm (installed automatically with Node)

### Installation
Clone the repository and install dependencies:
```bash
npm install
```

### Running Locally (Development Server)
Launch the local Vite server:
```bash
npm run dev
```
*The server will start up, typically binding to [http://localhost:5173/](http://localhost:5173/). Open this link in your browser to preview the live application.*

### Building for Production
Compile the optimized, minified bundle:
```bash
npm run build
```
*This compiles the files into the `dist/` directory, ready to be deployed to static hosting providers.*
