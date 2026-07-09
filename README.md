# MERN Developer Portfolio

A modern, minimal, and professional personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## Features
- Fully responsive mobile-first design
- Dark Mode toggle with local storage persistence
- Dynamic sections (Hero, About, Skills, Projects, Experience, Achievements, Education, Contact)
- Fully functional contact form integrated with EmailJS
- Data separated into `src/data/portfolioData.js` for easy updates

## Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shailesh-pande01/shailesh-pande-portfolio.git
   cd shailesh-pande-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy the example environment file and add your EmailJS keys:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 📧 EmailJS Setup Guide

This portfolio uses [EmailJS](https://www.emailjs.com/) to send messages directly from the React frontend without needing a backend server.

### 1. Create an EmailJS Account
- Go to [emailjs.com](https://www.emailjs.com/) and sign up for a free account.
- Log in to your dashboard.

### 2. Create an Email Service
- Go to **Email Services** on the left menu.
- Click **Add New Service**.
- Select your email provider (e.g., Gmail).
- Connect your account and click **Create Service**.
- Note down the **Service ID** (e.g., `service_vkeh3zr`).

### 3. Create an Email Template
- Go to **Email Templates** on the left menu.
- Click **Create New Template**.
- In the template editor, use the following variables exactly as written (with the double curly braces):
  - `{{name}}`
  - `{{email}}`
  - `{{message}}`
- Example Email Body:
  ```text
  You got a new message from {{name}}!
  Email: {{email}}
  
  Message:
  {{message}}
  ```
- Click **Save**.
- Note down the **Template ID** (e.g., `template_lozdr3y`).

### 4. Get Your Public Key
- Go to **Account** (top right dropdown) -> **API Keys**.
- Note down your **Public Key** (e.g., `OnMFF3gq-mvfsrZt0`).

### 5. Add to Environment Variables
Never commit your raw `.env` file to GitHub! 

Add the following to your local `.env` file for testing:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 6. Add to Vercel (Production)
To deploy on Vercel with a working contact form:
1. Go to your project on Vercel.
2. Go to **Settings** -> **Environment Variables**.
3. Add the three variables (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`) with their respective values.
4. Redeploy your project.
