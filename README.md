# Week 7 - Friday - Capstone Project: Full-Stack Product Catalog & n8n AI Assistant

## Objective

Act as a Full-Stack & Automation Engineer building an integrated product management system. You will develop a relational database table, a Flask backend API, a React frontend interface, and an n8n automation workflow. The goal is to allow users to manage a product catalog via a web UI while simultaneously enabling an AI Bot in n8n to query inventory data in real time.

---

## Detailed Instructions

### Step 1: Database & Backend API (Flask)

Create a lightweight backend service using Python and Flask to handle data persistence for a single database table.

- **Database Table (product):** Design a single table with fields for `id`, `name`, `price`, and `quantity` (or `stock`).
- **API Endpoints:** Implement standard CRUD (Create, Read, Update) endpoints to:
  - **Insert:** Add new products to the database.
  - **List:** Retrieve all products from the catalog.
  - **Edit:** Update existing product details.

---

### Step 2: Frontend Interface (React)

Build a clean, responsive user interface using React to interact with your Flask API.

- **Product Dashboard:** Create a dynamic layout containing:
  - A **Form** to input and insert new products.
  - A **Table** or list component that dynamically fetches and displays all products from the backend.
  - An **Edit Option** inline or via a modal to update specific product values on the fly.

---

### Step 3: Automation & AI Integration (n8n Bot)

Design a workflow in n8n that connects to your product catalog backend and serves as an information assistant.

- **Integration:** Connect n8n to your Flask API or database so it can read live data.
- **Query Functionality:** Configure the bot to process user natural language questions regarding inventory.
- **Sample Prompt Response:** If a user asks the bot: *"How many products do we have in the catalog?"*, the bot must accurately fetch the total count or list from your backend and reply with a friendly, structured response (e.g., *"We currently have 15 products registered in the catalog."*).

---

### Step 4: Production Build & AWS Cloud Deployment

Prepare your application for production and launch it on your cloud infrastructure.

- **Frontend-to-Backend Compilation:** Run the production build command in your React project (`npm run build`). Move the compiled static assets into your Flask application's `static` and `templates` folders so that Flask hosts both the API and the user interface simultaneously from a single running process.
- **EC2 Instance Deployment:** Deploy your unified Flask application onto an AWS EC2 virtual server. Ensure your security groups are properly configured to handle incoming web traffic.
- **Subdomain Architecture:** Configure your deployment routing to make the platform accessible via the internet using the following naming convention:

  ```text
  http://capstone-{your_student_name}.yourdomain.com
  ```

---

## Submission Format

**GitHub Repo:** Provide a single link to your public repository containing:

- The `/backend` folder with your Flask code.
- The `/frontend` folder with your React application.
- An `n8n_workflow.json` export file of your automation, or a screenshot validating the live bot interaction.
- A `README.md` file containing the live URL link of your deployed project running on AWS under your personal student subdomain.
