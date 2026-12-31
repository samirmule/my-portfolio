# Samir Mule — Personal Portfolio

A responsive personal portfolio website showcasing my skills, education, projects, and software development journey.

🌐 **Live Website:** [samirmule.netlify.app](https://samirmule.netlify.app/)

💻 **GitHub:** [github.com/samirmule](https://github.com/samirmule)

---

## About

Hi! I'm **Samir Mule**, a B.Tech Information Technology student and aspiring Software Development Engineer (SDE).

I built this portfolio to present my technical skills, academic background, projects, and experience in software development through a clean and responsive web interface.

## Features

- Responsive design for desktop, tablet, and mobile devices.
- Personal introduction and about section.
- Technical skills and technology showcase.
- Projects portfolio with descriptions and links.
- Education and academic background.
- Resume viewing and PDF access.
- Contact form for communication.
- Smooth scrolling and scroll animations.
- Mobile-friendly navigation.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Styling | Tailwind CSS |
| Animations | AOS (Animate On Scroll) |
| Build Tool | Vite |
| Backend | Java, Spring Boot |
| Database | MySQL |
| Deployment | Netlify |
| Version Control | Git, GitHub |

## Project Structure

```text
my-portfolio/
│
├── frontend/
│   ├── public/
│   │   └── Samir_Mule_Resume.pdf
│   ├── index.html
│   ├── style.css
│   ├── main.js
│   ├── photo.jpg
│   ├── package.json
│   └── package-lock.json
│
└── backend/
    └── demo/
        └── Spring Boot application
```

## Run Locally

### Prerequisites

- Node.js and npm
- Git
- Java 17 or compatible JDK
- MySQL (for the local backend)

### 1. Clone the repository

```bash
git clone https://github.com/samirmule/my-portfolio.git
```

### 2. Navigate to the frontend

```bash
cd my-portfolio/frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Create a production build

```bash
npm run build
```

The production-ready files will be generated inside the `dist` directory.

## Contact Form

The portfolio includes a contact form.

- **Live website:** Uses Formspree to receive messages.
- **Local development:** Can also connect to a Spring Boot REST API and MySQL database.

The backend is configured for local development and is not hosted as part of the live Netlify deployment.

## Deployment

The frontend is deployed using Netlify and connected to GitHub for continuous deployment.

**Build configuration:**

| Setting | Value |
|---|---|
| Branch | `main` |
| Base directory | `frontend` |
| Build command | `npm run build` |
| Publish directory | `dist` |

Whenever changes are pushed to the configured GitHub branch, Netlify can automatically build and deploy the updated website.

## Author

**Samir Mule**

- Portfolio: [samirmule.netlify.app](https://samirmule.netlify.app/)
- GitHub: [github.com/samirmule](https://github.com/samirmule)
- LinkedIn: [linkedin.com/in/samirmule](https://linkedin.com/in/samirmule)

---

⭐ If you find this project interesting, feel free to explore the repository!
