# Universal CRM Dashboard 🚀

A modern, highly scalable, and fully functional UI build for a Universal CRM application. Designed to be professional, intuitive, and responsive.

![Dashboard Preview](task3-output.png) <!-- Note: Add a real preview image path here if hosting on GitHub -->

## 🌟 Key Features

*   **Robust State Management:** Powered by `zustand`, ensuring cross-page data synchronization without needing a backend server. Adding a customer instantly updates all relevant views.
*   **Comprehensive Modules:**
    *   **Dashboard Overview:** High-level metrics, revenue charts, and recent activity timeline.
    *   **Customer & Lead Management:** Full CRUD (Create, Read, Update, Delete) tables with advanced filtering, pagination, and dedicated profile/edit views.
    *   **Employee Directory:** Grid and list views for internal team management.
    *   **Task Kanban Board:** Interactive 4-column drag-and-drop style workflow management.
    *   **Meetings & Calendar:** Chronological meeting lists and a full monthly calendar visualization.
    *   **Reports & Analytics:** Key performance indicators and sales trends.
    *   **Notifications & Settings:** Centralized alert hub and user configuration.
*   **Modern Aesthetics:** Built with Tailwind CSS, featuring a clean layout, consistent design tokens, and smooth micro-interactions.
*   **Fully Responsive:** Optimized for both desktop and mobile viewing.

## 🛠️ Technology Stack

*   **React** (Vite)
*   **TypeScript** for type safety
*   **Tailwind CSS** for rapid, scalable styling
*   **Zustand** for global state management
*   **Lucide React** for beautiful, consistent iconography

## 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/muhammadshahzaib585/universal-crm-dashboard.git
    cd universal-crm-dashboard
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 📁 Project Structure

*   `src/components/`: Reusable UI elements (Buttons, Inputs, DataTables, Cards).
*   `src/pages/`: Complex views representing individual routes (Dashboard, Customers, Leads, etc.).
*   `src/store/`: Zustand global state configuration (`index.ts`).
*   `src/data/`: Initial mock data for hydration.
*   `src/App.tsx`: Central application routing.
*   `src/index.css`: Global styles and Tailwind configuration.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
