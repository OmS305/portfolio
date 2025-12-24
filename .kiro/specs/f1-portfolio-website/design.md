# Design Document

## Overview

The F1-inspired portfolio website will be built as a single-page React application with a modular component architecture. The design emphasizes high-performance aesthetics, motorsports engineering precision, and professional presentation suitable for technical recruiters and F1 data scientists.

The application follows a vertical scrolling layout with distinct themed sections, each representing different aspects of Om's professional profile through F1 metaphors (driver profile, telemetry, race timeline, garage, etc.).

## Architecture

### Frontend Architecture
```
src/
├── components/
│   ├── common/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Button/
│   │   └── LoadingSpinner/
│   ├── sections/
│   │   ├── HeroSection/
│   │   ├── AboutSection/
│   │   ├── SkillsSection/
│   │   ├── ExperienceSection/
│   │   ├── ProjectsSection/
│   │   ├── AchievementsSection/
│   │   └── ContactSection/
│   └── ui/
│       ├── Cards/
│       ├── Timeline/
│       ├── TelemetryBar/
│       └── ProjectCard/
├── styles/
│   ├── globals.css
│   ├── variables.css
│   └── components/
├── assets/
│   ├── images/
│   └── icons/
├── hooks/
├── utils/
└── data/
    ├── experience.js
    ├── projects.js
    ├── skills.js
    └── achievements.js
```

### Technology Stack
- **Frontend Framework**: React 18+ with functional components and hooks
- **Styling**: CSS Modules with CSS Custom Properties for theming
- **Build Tool**: Vite for fast development and optimized production builds
- **State Management**: React Context API for theme and scroll state
- **Animation**: CSS transitions and transforms (performance-first approach)
- **Icons**: React Icons library for consistent iconography
- **Responsive Design**: CSS Grid and Flexbox with mobile-first approach

## Components and Interfaces

### Core Layout Components

#### App Component
```jsx
// Main application wrapper
const App = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};
```

#### Header Component
- Fixed navigation with smooth scroll to sections
- F1-inspired logo/branding
- Mobile hamburger menu with racing-style animation
- Active section highlighting

### Section Components

#### HeroSection
**Design Elements:**
- Full viewport height with abstract racing background
- Centered content with primary headline and sub-headline
- Two-column layout on desktop: content left, visual right
- Primary CTAs with racing-inspired button styling
- Subtle parallax effect on background elements

**Key Features:**
- Animated text reveal on load
- Racing-style speed lines as decorative elements
- Email display with copy-to-clipboard functionality
- Social links with hover animations

#### AboutSection (Driver Profile)
**Design Elements:**
- Driver profile card with F1 license-style layout
- Professional photo placeholder with racing helmet border effect
- Skill chips with telemetry-inspired styling
- Grid layout showcasing key stats (CGPA, role, etc.)

**Key Features:**
- Card hover effects with subtle 3D transforms
- Animated skill chip reveals on scroll
- Professional summary with racing metaphors
- Responsive card stacking on mobile

#### SkillsSection (Telemetry Dashboard)
**Design Elements:**
- Dashboard-style grid layout
- Telemetry bars showing skill proficiency levels
- Categorized skill groups (Technical, Design, Soft Skills)
- F1 HUD-inspired data visualization

**Key Features:**
- Animated progress bars on scroll intersection
- Interactive hover states showing skill details
- Color-coded categories matching F1 team colors
- Responsive grid that adapts to screen size

#### ExperienceSection (Race Timeline)
**Design Elements:**
- Vertical timeline with F1 season progression styling
- Experience cards positioned alternately left/right
- Racing flag checkpoints marking each role
- Track-inspired connecting lines

**Key Features:**
- Scroll-triggered animations for timeline reveals
- Expandable cards showing detailed contributions
- Duration badges with racing number styling
- Mobile-optimized single-column layout

#### ProjectsSection (Garage View)
**Design Elements:**
- Grid layout of project cards resembling garage bays
- Featured project (F1 Tyre Prediction) with larger card
- Tech stack tags styled as racing sponsor badges
- Action buttons with pit stop-inspired design

**Key Features:**
- Card hover effects with garage door opening animation
- Image placeholders with racing-themed overlays
- Filtering capability by technology stack
- Modal overlay for detailed project views

#### AchievementsSection
**Design Elements:**
- Podium-style layout for major achievements
- Stat cards with racing trophy iconography
- Leadership roles displayed as team positions
- Medal/badge styling for accomplishments

**Key Features:**
- Counter animations for statistics
- Trophy case visual metaphor
- Expandable achievement details
- Social impact highlighting

#### ContactSection
**Design Elements:**
- Finish line visual metaphor
- Contact form with racing-inspired input styling
- Checkered flag pattern elements
- Educational background as racing credentials

**Key Features:**
- Form validation with racing-themed error messages
- Email integration preparation (frontend-only)
- Social media links with racing team styling
- Success animation on form submission

### UI Component Library

#### Button Component
```jsx
const Button = ({ 
  variant = 'primary', 
  size = 'medium', 
  children, 
  onClick,
  disabled = false 
}) => {
  // Racing-inspired button with multiple variants:
  // primary (racing red), secondary (carbon black), outline
};
```

#### TelemetryBar Component
```jsx
const TelemetryBar = ({ 
  label, 
  value, 
  maxValue = 100, 
  color = 'racing-red',
  animated = true 
}) => {
  // F1-style progress bar with animation
};
```

#### ProjectCard Component
```jsx
const ProjectCard = ({ 
  title, 
  description, 
  techStack, 
  imageUrl, 
  projectUrl, 
  githubUrl,
  featured = false 
}) => {
  // Garage bay-style project showcase card
};
```

## Data Models

### Personal Information
```javascript
const personalInfo = {
  name: "Om Satam",
  title: "Engineering Digital Experiences at Race Pace",
  subtitle: "Student | Full-Stack Developer | UI/UX Designer | Data & ML Enthusiast",
  email: "omspsatam@gmail.com",
  cgpa: "8.55",
  role: "Tech-Driven Problem Solver",
  socialLinks: {
    linkedin: "placeholder-url",
    github: "placeholder-url"
  }
};
```

### Skills Data Structure
```javascript
const skillsData = {
  technical: [
    { name: "MongoDB", level: 85, category: "database" },
    { name: "Express", level: 90, category: "backend" },
    { name: "React", level: 95, category: "frontend" },
    { name: "Node.js", level: 88, category: "backend" },
    { name: "Python", level: 85, category: "data-science" },
    { name: "Machine Learning", level: 80, category: "ai-ml" }
  ],
  design: [
    { name: "Figma", level: 90, category: "design" },
    { name: "Canva", level: 85, category: "design" }
  ],
  soft: [
    { name: "Leadership", level: 92, category: "management" },
    { name: "Communication", level: 88, category: "interpersonal" },
    { name: "Problem Solving", level: 95, category: "analytical" },
    { name: "Time Management", level: 85, category: "productivity" }
  ]
};
```

### Experience Data Structure
```javascript
const experienceData = [
  {
    id: 1,
    title: "Web Development Intern",
    company: "ZEMO",
    duration: "Duration placeholder",
    contributions: [
      "Key contribution 1",
      "Key contribution 2",
      "Key contribution 3"
    ],
    season: "2024" // F1 season metaphor
  },
  // Additional experience entries...
];
```

### Projects Data Structure
```javascript
const projectsData = [
  {
    id: 1,
    title: "F1 Tyre Life Prediction",
    description: "ML system to predict tyre stint length using telemetry, tyre, weather, and track data",
    techStack: ["Python", "Machine Learning", "TensorFlow", "Data Analysis"],
    featured: true,
    category: "machine-learning",
    links: {
      github: "placeholder-url",
      live: "placeholder-url",
      report: "placeholder-url"
    },
    details: {
      domain: "Formula 1 · Machine Learning · Race Strategy",
      pipeline: [
        "Data ingestion (CSV, time-series)",
        "Cleaning & preprocessing",
        "Feature engineering",
        "Modeling (regressors, tree-boosting, neural networks)",
        "Evaluation (RMSE, MAE, R²)",
        "Explainability (SHAP, feature importance)"
      ]
    }
  },
  // Additional projects...
];
```

## Error Handling

### Component Error Boundaries
- Implement React Error Boundaries for each major section
- Graceful fallback UI with F1-themed error messages
- Error logging for debugging purposes
- Retry mechanisms for failed component loads

### Data Loading States
- Loading spinners with racing-themed animations
- Skeleton screens matching F1 aesthetic
- Error states with actionable recovery options
- Progressive enhancement for slow connections

### Form Validation
- Real-time validation with racing-themed feedback
- Accessible error messages with proper ARIA labels
- Visual indicators using F1 flag colors (red for errors, green for success)
- Graceful degradation for JavaScript-disabled browsers

## Testing Strategy

### Component Testing
- Unit tests for individual components using React Testing Library
- Snapshot tests for UI consistency
- Accessibility testing with axe-core
- Performance testing for animation-heavy components

### Integration Testing
- Section-to-section navigation testing
- Responsive design testing across breakpoints
- Cross-browser compatibility testing
- Performance testing with Lighthouse

### User Experience Testing
- Scroll behavior and smooth navigation
- Animation performance on various devices
- Loading time optimization
- Mobile touch interaction testing

## Performance Optimization

### Code Splitting
- Lazy loading for non-critical sections
- Dynamic imports for heavy components
- Route-based code splitting preparation for future expansion

### Asset Optimization
- Image optimization with WebP format support
- SVG icons for scalability and performance
- CSS purging for unused styles
- Font loading optimization with font-display: swap

### Animation Performance
- CSS transforms over position changes
- RequestAnimationFrame for JavaScript animations
- Intersection Observer for scroll-triggered animations
- Reduced motion support for accessibility

## Accessibility

### WCAG Compliance
- AA level contrast ratios for all text
- Keyboard navigation support
- Screen reader compatibility
- Focus management for interactive elements

### F1 Theme Accessibility
- High contrast mode support
- Alternative text for racing-themed visual elements
- Semantic HTML structure
- ARIA labels for complex UI components

## Responsive Design

### Breakpoint Strategy
```css
/* Mobile First Approach */
:root {
  --mobile: 320px;
  --tablet: 768px;
  --desktop: 1024px;
  --large-desktop: 1440px;
}
```

### Layout Adaptations
- **Mobile (320px-767px)**: Single column, stacked sections, simplified animations
- **Tablet (768px-1023px)**: Two-column layouts, medium complexity animations
- **Desktop (1024px+)**: Full grid layouts, complex animations, hover effects

### Touch Optimization
- Minimum 44px touch targets
- Swipe gestures for project carousel
- Touch-friendly form inputs
- Optimized tap delays

## Visual Design System

### Color Palette
```css
:root {
  --racing-red: #E10600;
  --carbon-black: #1a1a1a;
  --dark-charcoal: #2d2d2d;
  --metallic-grey: #8a8a8a;
  --light-grey: #f5f5f5;
  --white: #ffffff;
  --accent-gold: #ffd700; /* For achievements */
  --success-green: #00ff00; /* For telemetry */
}
```

### Typography Scale
```css
:root {
  --font-heading: 'Racing Sans One', 'Arial Black', sans-serif;
  --font-body: 'Inter', 'Helvetica Neue', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
}
```

### Spacing System
```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;
}
```

This design provides a comprehensive foundation for building the F1-inspired portfolio website while maintaining scalability, performance, and accessibility standards.