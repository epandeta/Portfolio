# Informatics Portfolio

This is a portfolio website tailored for an Informatics Engineering professional. It showcases projects, skills, and provides a way for visitors to get in touch.

## Project Structure

The project is organized as follows:

```
informatics-portfolio
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── main.tsx           # Entry point for the React application
│   ├── App.tsx            # Main App component with routing
│   ├── pages               # Contains different pages of the portfolio
│   │   ├── Home.tsx       # Home page component
│   │   ├── Projects.tsx    # Projects page component
│   │   └── About.tsx      # About page component
│   ├── components          # Reusable components
│   │   ├── Header.tsx     # Navigation header
│   │   ├── Footer.tsx     # Footer component
│   │   ├── ProjectCard.tsx # Component to display individual project details
│   │   └── ContactForm.tsx # Form for visitor inquiries
│   ├── styles              # CSS styles
│   │   ├── globals.css     # Global styles
│   │   └── variables.css   # CSS variables
│   ├── data                # Data files
│   │   └── projects.ts     # Project data
│   ├── types               # TypeScript types
│   │   └── index.ts       # Type definitions
│   └── utils               # Utility functions
│       └── analytics.ts    # Analytics functions
├── package.json            # npm configuration
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md               # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd informatics-portfolio
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the portfolio.

## Features

- **Responsive Design**: The website is designed to be responsive and accessible on various devices.
- **Project Showcase**: A dedicated page to showcase projects with detailed descriptions.
- **Contact Form**: A form for visitors to reach out with inquiries.
- **About Section**: Information about the informatics engineer, including skills and background.

## Technologies Used

- React
- TypeScript
- Vite
- CSS

## License

This project is licensed under the MIT License. See the LICENSE file for details.