# MatherFosol — AI-Powered Direct Farm-to-Consumer Agri-Marketplace

**Aethermind 2026 National Innovation Challenge (Round 1 Static Frontend Prototype)**  
**Category:** 2.1 Agriculture (Agro / Agritech)  
**UN SDG Alignment:** SDG 12 — **Target 12.3** & SDG 2 — **Target 2.3**

---

## Round 1 Compliance Notice
Per **Aethermind 2026 Rulebook (Section 3.2 & Section 5.3)**:
- This repository contains **only the static frontend UI mockup and documentation** for Round 1.
- **Zero backend, database, or external AI API code** is included prior to December 11, 2026 (12:00 PM).

## Key Features
1. **Buyer-Side AI Chatbot & Cost-Proximity Optimizer:** Understands Bangla & regional dialect names (*কদু → লাউ, বাইগুন → বেগুন, ভেন্ডি → ঢেঁড়স, চাউল → চাল*) and finds the lowest landed cost hub.
2. **Seller-Side Hub AI Demand Forecasting (Preview):** Displays predicted daily minimum demand (`Pre-Stock Target`) per micro-hub within safe shelf-life limits.
3. **Sample-to-Bulk Order via Unique Product ID:** Every product has a Unique ID (e.g. `MF-201`). Users can order 1–2 kg samples first, then reorder 100+ kg directly using the Product ID.
4. **User Auth & Read-Only Order Tracking:** Clean Login/Register UI with demo login and 5-step read-only order progress tracking.

## How to Run Locally
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.
