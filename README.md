# Garage CRM (Customer Relationship Management)

A simple yet effective CRM system for auto garages, built with React, TypeScript, and Vite.

## About This Project

This project provides a clean and modern interface for managing customer and vehicle information, including service history tracking. It's designed to be a lightweight and fast solution for small to medium-sized auto repair shops.

## Core Features

*   **Customer Management**: Add, view, edit, and delete customer profiles.
*   **Vehicle Management**: Link vehicles to their owners, and track essential details like make, model, year, and license plate.
*   **Service History**: Log and manage all maintenance and repair records for each vehicle.
*   **Search**: Quickly find customers or vehicles in the database.

## Tech Stack

*   **Frontend Framework**: [React](https://reactjs.org/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Code Quality**: [ESLint](https://eslint.org/)
*   **Styling**: TBD (e.g., Ant Design, Material-UI, or Tailwind CSS)

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.0.0 or later is recommended) installed on your machine.

### Local Development Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd garage-crm
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or the next available port).

4.  **Build for production:**
    ```bash
    npm run build
    ```
    This command bundles the application into the `dist` folder for deployment.

## Available Scripts

- `npm run dev`: Starts the development server with hot-reloading.
- `npm run build`: Creates a production-ready build.
- `npm run lint`: Runs the ESLint checker to analyze code for potential errors and style issues.
- `npm run preview`: Serves the production build locally for previewing before deployment.
