# PlanEat

PlanEat is a full-stack meal planning application built to help users organize ingredients, generate meal plans, and create shopping lists based on what they already have at home. The project focuses on reducing food waste, simplifying weekly food decisions, and making meal planning more structured.

## Repository Links

- GitHub repository: [PlanEat](https://github.com/TatevikTadevosyan86/PlanEat)

## Project Overview

This repository contains two separate applications:

- `frontend` is a React application built with Vite
- `backend` is a Node.js and Express API connected to MongoDB

PlanEat currently supports:

- user registration and login
- JWT-based authentication
- protected frontend and backend routes
- personal ingredient inventory
- generation of 7-day meal plans
- smart and fresh planning modes
- shopping list creation based on missing ingredients
- recipe detail pages with instructions
- user-specific saved meal plans and ingredients

## Why This Project Exists

Meal planning is a common problem for students, families, and busy professionals. Many people want to cook more efficiently and reduce food waste, but they do not always have a simple system for deciding what to make from the ingredients they already have.

PlanEat is designed to solve that problem by combining:

- a frontend for managing food planning
- a backend for authentication and data persistence
- logic that connects inventory, recipes, meal planning, and shopping lists

## Current Status

PlanEat is no longer only in the setup phase. It has grown into a working full-stack application with the main user flow implemented.

### Implemented

- React + Vite frontend
- Express + MongoDB backend
- authentication with hashed passwords and JWT tokens
- register, login, logout, and session restore
- protected routes in frontend and backend
- ingredient inventory with add and delete functionality
- recipe API and recipe detail view
- 7-day meal plan generation
- shopping list grouped from missing ingredients
- user-specific data for ingredients and meal plans
- frontend and backend unit/integration tests

### Still Improving

- ingredient matching logic for more complex cases
- more accurate shopping list quantities
- more robust Fresh Mode variety logic
- expanded recipe database
- additional automated tests
- UI polish and accessibility improvements

## Main Features

### Authentication

- register new users
- log in with email and password
- restore the logged-in session from saved JWT
- protect private pages and API routes

### Inventory

- add ingredients to a personal inventory
- support fresh ingredients and leftovers
- optionally store leftover state such as baked, boiled, or chopped
- delete ingredients from inventory

### Meal Planning

- generate a weekly meal plan based on available ingredients
- use `smart` mode for batch-cooking and leftovers
- use `fresh` mode for more variety
- save generated meal plans to the backend

### Shopping List

- build a shopping list from missing ingredients
- group shopping items by category or by day
- load the latest saved meal plan from the backend

### Recipes

- fetch recipes from the backend
- open recipe detail pages
- compare recipe ingredients with current inventory

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS
- Vitest

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- CORS
- bcryptjs
- jsonwebtoken
- Vitest
- Supertest

## Project Structure

```text
planeat/
|-- backend/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- scripts/
|   |-- tests/
|   |-- server.js
|   `-- package.json
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   `-- utils/
|   |-- vite.config.js
|   |-- vitest.config.cjs
|   `-- package.json
`-- README.md
```

## Requirements

Before running the project locally, make sure you have:

- Node.js 18 or newer
- npm
- a MongoDB connection string

## Installation

Install dependencies separately for backend and frontend.

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Environment Variables

Create a `.env` file in `backend` based on `.env.example`.

Example:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DB_CONNECTION_STRING=mongodb://127.0.0.1:27017/planeat
JWT_SECRET=your_jwt_secret_here
```

### Variable Descriptions

- `PORT` sets the backend server port
- `CLIENT_URL` is the frontend URL allowed by the backend
- `DB_CONNECTION_STRING` is the MongoDB connection string
- `JWT_SECRET` is used to sign authentication tokens

## Running the Project

Use two terminals so the frontend and backend can run at the same time.

### Start the Backend

```bash
cd backend
npm run dev
```

The backend runs by default at:

- `http://localhost:5000`

Useful routes:

- `GET /`
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Seed Recipes

If you want to load the default recipe dataset:

```bash
cd backend
npm run seed
```

### Start the Frontend

```bash
cd frontend
npm run dev
```

The frontend runs by default at:

- `http://localhost:5173`

The Vite dev server proxies `/api` requests to the backend.

## Available Scripts

### Backend

```bash
npm run dev
npm start
npm run seed
npm test
npm run test:run
npm run test:unit
npm run test:integration
```

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
npm run test
```

## Testing

The project includes both frontend and backend tests.

### Frontend

- helper and utility tests with Vitest
- example command:

```bash
cd frontend
npm run test
```

### Backend

- unit and integration tests with Vitest and Supertest
- example command:

```bash
cd backend
npm test
```

## Future Development

Possible future improvements include:

- ingredient expiry dates in inventory
- prioritizing ingredients that are close to expiring
- exact missing quantity calculation in the shopping list
- QR code or barcode scanning for products
- more detailed recipe instructions
- user-created recipes
- like and dislike preferences for recipes
- allergy and disliked ingredient filtering
- vegan and vegetarian options
- shopping list sharing with other users
- more advanced ingredient matching

## Summary

PlanEat is a working full-stack meal planning application with authentication, inventory management, meal plan generation, and shopping list support. The project already covers the core user flow and provides a strong foundation for further development beyond the course.

## Screenshots

| Login | Register |
|-------|----------|
| ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

| Inventory | Meal Plan |
|-----------|-----------|
| ![Inventory](screenshots/inventory.png) | ![Meal Plan](screenshots/mealplan.png) |

| Recipe Details | Shopping List |
|----------------|---------------|
| ![Recipe Details](screenshots/recipe-details.png) | ![Shopping List](screenshots/shoppinglist.png) |
