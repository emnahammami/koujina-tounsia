# 🇹🇳 Koujina Tounsia

**Smart Tunisian culinary platform to manage your fridge, reduce food waste, plan meals, track your household budget, and monitor local market prices.**

![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Local First](https://img.shields.io/badge/Data-Local_First-success)

## About

**Koujina Tounsia** — *"Cook smart, just like home"* — combines authentic Tunisian cuisine with practical everyday household tools:

- Find recipes using the ingredients you already have at home.
- Reduce food waste with dedicated zero-waste meal ideas.
- Plan meals across a chosen timeframe and budget in Tunisian Dinars (**DT**).
- Estimate daily nutritional needs.
- Build and share an organized grocery list.
- Browse and post alerts about local Tunisian markets.

The app is available in **French** and **Tunisian Arabic (دارجة تونسية)**, with an RTL interface tailored for Tunisian Arabic.

## Features

### 🧊 My Fridge

- Interactive ingredient selection by category.
- Recipe matching based on selected ingredients.
- Match percentage and missing ingredient calculation.
- Filters for perfect matches, one-ingredient-away recipes, express dishes, and one-pan meals.
- Dietary presets, random selection, and full reset.

### 💰 Budget & Household

- Configurable budget in **DT** for a day, week, or month.
- Configurable number of servings/guests.
- Calculation of remaining balance, budget per meal, and budget per person.
- Tracking of cooked meals and total spent.
- Option to reset the budget cycle.

### 📅 Meal Planner

- Automated calendar tailored to the selected period.
- Tracks remaining and already cooked meals.
- Random schedule shuffle.
- Cycle progress indicator and quick access to the shopping list.

### 🍲 Recipe Catalog

- Local Tunisian classics and international flavors.
- Text search, categories, and mood or budget filters.
- Sorting by price, prep time, alphabetical order, or spice level.
- User-created custom recipes.
- Favorites saved locally.
- Detailed cards with substitutions, chef tips, nutrition facts, and zero-waste notes.
- Virtual cooking simulator.

### 🥗 Health & Nutrition

- Calculator based on the Mifflin–St Jeor formula.
- Energy expenditure and daily targets for protein, fats, carbs, fiber, and water.
- Adjustments based on sex, age, weight, height, activity level, and goal.
- Recipe filtering for weight loss, muscle gain, or nutritional needs.

### 🛒 Shopping List

- Categorized grocery list.
- Add items from the catalog or via custom input.
- Checkboxes, deletion, and full reset.
- Import directly from fridge ingredients.
- Share via WhatsApp or copy to clipboard.

### 📣 Market Feed

- Post alerts for shortages, price hikes, or good deals.
- Filter by governorate, alert type, and keyword search.
- Observed price, location, store, and comments.
- Community confirm/disagree voting.
- Data stored locally in the browser.

### 🗺️ Tunisia Observatory

- Interactive vector map covering all 24 governorates.
- Filters for shortages, high prices, and bargains.
- Regional indicators and report telemetry.
- Local text analysis of market posts in French, Tunisian Arabic, and Arabic.
- Optional Hugging Face detection when an API key is configured.

## Tech Stack

| Domain | Technology |
| --- | --- |
| Interface | React 19 |
| Language | TypeScript 5.8 |
| Build | Vite 6 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Animations | Motion, `canvas-confetti` |
| 3D Graphics | Three.js |
| Market Analysis | Hugging Face Inference API with local NLP fallback |
| Persistence | Browser `localStorage` |
| Package Manager | Bun (with npm fallback) |

## Project Structure

```text
koujina-tounsia/
├── src/
│   ├── components/       # Views, navigation, forms, and modals
│   ├── data/             # Recipes, ingredients, images, and market alerts
│   ├── utils/            # Matching, budget, nutrition, storage, and local AI
│   ├── App.tsx           # App composition and navigation
│   ├── types.ts          # TypeScript models
│   ├── index.css         # Global styles
│   └── main.tsx          # React entry point
├── public/               # Public assets
├── .env.example          # Environment variables template
├── index.html            # HTML document and metadata
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── vite.config.ts        # Vite configuration
