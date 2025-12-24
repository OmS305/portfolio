// Projects Data Structure with F1 Tyre Prediction Featured Project
// Requirements: 5.4, 5.5

const projectsData = [
  {
    id: 1,
    title: "F1 Tyre Life Prediction",
    shortTitle: "F1 Tyre Prediction",
    description: "ML system to predict tyre stint length using telemetry, tyre, weather, and track data to support pit-stop timing and compound selection.",
    longDescription: "Advanced machine learning system designed to predict Formula 1 tyre stint length and remaining laps using comprehensive telemetry data, tyre compound information, weather conditions, and track characteristics. The system supports strategic pit-stop timing decisions and compound selection optimization for race engineers.",
    
    // Project classification
    featured: true,
    category: "machine-learning",
    type: "research",
    status: "completed",
    
    // Technology stack
    techStack: [
      "Python",
      "Machine Learning", 
      "TensorFlow",
      "Data Analysis",
      "SHAP",
      "Pandas",
      "Scikit-learn",
      "Jupyter Notebook"
    ],
    
    // Project links (placeholder URLs as specified)
    links: {
      github: "https://github.com/OmS305/f1_tyre_life_prediction/tree/main",
      live: "placeholder-url", 
      report: "placeholder-url",
      demo: "placeholder-url"
    },
    
    // Detailed project information
    details: {
      domain: "Formula 1 · Machine Learning · Race Strategy",
      objective: "Predict tyre stint length to optimize pit-stop strategy and compound selection",
      
      // ML Pipeline as specified in requirements
      pipeline: [
        "Data ingestion (CSV, time-series)",
        "Cleaning & preprocessing", 
        "Feature engineering (stint metrics, tyre compound encoding, track & weather features)",
        "Modeling (baseline regressors, tree-boosting, neural networks)",
        "Evaluation (RMSE, MAE, R²)",
        "Explainability (SHAP, feature importance)",
        "Visualizations & error analysis"
      ],
      
      // Technical specifications
      dataFeatures: [
        "Telemetry data (speed, throttle, brake pressure)",
        "Tyre compound information (soft, medium, hard)",
        "Weather conditions (temperature, humidity, rain)",
        "Track characteristics (surface, elevation, corners)",
        "Historical stint performance data"
      ],
      
      modelTypes: [
        "Linear Regression (baseline)",
        "Random Forest Regressor", 
        "Gradient Boosting (XGBoost)",
        "Neural Networks (TensorFlow)",
        "Ensemble Methods"
      ],
      
      metrics: {
        rmse: "< 3.5 laps",
        mae: "< 2.8 laps", 
        r2Score: "> 0.85",
        accuracy: "87% within 2-lap margin"
      },
      
      // Advanced documentation details
      documentation: {
        title: "Predicting F1 Tyre Life: Methods, Results, and Recommendations",
        pages: 15,
        audience: "F1 data scientists & race engineers",
        sections: [
          "Executive Summary",
          "Data Collection & Preprocessing", 
          "Feature Engineering Strategy",
          "Model Development & Selection",
          "Performance Evaluation",
          "Explainability Analysis (SHAP)",
          "Deployment Considerations",
          "Strategic Insights & Recommendations"
        ]
      }
    },
    
    // Project timeline
    timeline: {
      startDate: "2024-01",
      endDate: "2024-06", 
      duration: "6 months",
      phases: [
        "Research & Data Collection",
        "Data Preprocessing & EDA",
        "Feature Engineering",
        "Model Development", 
        "Evaluation & Optimization",
        "Documentation & Reporting"
      ]
    },
    
    // F1 Racing metadata
    raceMetadata: {
      championship: "Data Science Championship",
      season: "2024",
      teamName: "Team ML Racing",
      driverNumber: "01",
      raceResult: "Podium Finish"
    }
  },
  
  {
    id: 2,
    title: "VESIT E-Certificate Platform",
    shortTitle: "E-Certificate Platform",
    description: "Full-stack web application for automated certificate generation and verification system for educational institutions.",
    longDescription: "Comprehensive digital certificate management system built for VESIT to automate certificate generation, distribution, and verification processes. Features secure authentication, template management, and blockchain-inspired verification.",
    
    featured: false,
    category: "web-development",
    type: "internship",
    status: "completed",
    
    techStack: [
      "React",
      "Node.js", 
      "MongoDB",
      "Express",
      "JWT Authentication",
      "PDF Generation",
      "Material-UI"
    ],
    
    links: {
      github: "https://github.com/Shray0611/VES_FRONTEND_FINAL",
      live: "placeholder-url",
      demo: "placeholder-url"
    },
    
    details: {
      domain: "Education Technology · Full-Stack Development",
      objective: "Digitize and automate certificate management for educational institutions",
      
      features: [
        "Automated certificate generation with custom templates",
        "Secure multi-role authentication system",
        "Digital signature and verification system", 
        "Bulk certificate processing capabilities",
        "Admin dashboard with analytics",
        "Student portal for certificate access"
      ],
      
      architecture: [
        "React frontend with responsive design",
        "Node.js/Express REST API backend",
        "MongoDB database with optimized schemas",
        "JWT-based authentication & authorization",
        "PDF generation with dynamic templates",
        "File upload and management system"
      ]
    },
    
    timeline: {
      startDate: "2023-06",
      endDate: "2023-09",
      duration: "3 months"
    },
    
    raceMetadata: {
      championship: "Full-Stack Championship", 
      season: "2023",
      teamName: "VESIT Racing",
      raceResult: "Race Winner"
    }
  },
  
  {
    id: 3,
    title: "Scholarship Portal",
    shortTitle: "Scholarship Management",
    description: "Digital platform for scholarship application management with automated eligibility checking and document verification.",
    longDescription: "Comprehensive scholarship management system for Vivekanand Seva Mandal enabling streamlined application processes, automated eligibility verification, and efficient scholarship distribution management.",
    
    featured: false,
    category: "web-development", 
    type: "project",
    status: "completed",
    
    techStack: [
      "React",
      "Node.js",
      "MySQL", 
      "Express",
      "JWT",
      "File Management",
      "Bootstrap"
    ],
    
    links: {
      github: "https://github.com/Shray0611/Scholarship",
      live: "placeholder-url"
    },
    
    details: {
      domain: "Social Impact · Web Development",
      objective: "Streamline scholarship application and management processes",
      
      features: [
        "Online scholarship application system",
        "Automated eligibility verification",
        "Document upload and verification",
        "Application tracking and status updates",
        "Admin panel for scholarship management",
        "Reporting and analytics dashboard"
      ],
      
      impact: [
        "Reduced application processing time by 70%",
        "Improved transparency in selection process",
        "Enhanced accessibility for rural applicants",
        "Streamlined document verification workflow"
      ]
    },
    
    timeline: {
      startDate: "2022-08",
      endDate: "2023-02", 
      duration: "6 months"
    },
    
    raceMetadata: {
      championship: "Social Impact Championship",
      season: "2022-2023", 
      teamName: "Impact Racing",
      raceResult: "Championship Winner"
    }
  },
  
  {
    id: 4,
    title: "ZEMO – Tournament & Umpire Booking System",
    shortTitle: "ZEMO Booking System",
    description: "A production-grade web application designed for managing sports tournaments and umpire bookings with modular React architecture and complex backend API integration.",
    longDescription: "Production-grade web application built for ZEMO to manage sports tournaments and umpire bookings. Features modular React architecture for flexible navigation, complex backend API integration for scalable booking flows, and real-time updates delivering a stable and responsive experience suitable for a fast-paced startup environment.",
    
    featured: false,
    category: "web-development",
    type: "production",
    status: "completed",
    
    techStack: [
      "React",
      "Node.js",
      "API Integration",
      "Real-time Updates",
      "Modular Architecture",
      "Production Deployment"
    ],
    
    links: {
      github: "https://github.com/Shray0611/SPORTS_RECONNECT",
      live: "placeholder-url"
    },
    
    details: {
      domain: "Sports Management · Web Development · Production Systems",
      objective: "Streamline tournament management and umpire booking processes for sports organizations",
      
      features: [
        "Tournament creation and management system",
        "Umpire booking and scheduling interface",
        "Real-time availability updates",
        "Scalable booking flow management",
        "Responsive design for mobile and desktop",
        "Production-grade performance optimization"
      ],
      
      architecture: [
        "Modular React component architecture",
        "Complex backend API integration",
        "Real-time data synchronization",
        "Scalable state management",
        "Production deployment pipeline",
        "Performance monitoring and optimization"
      ]
    },
    
    timeline: {
      startDate: "2024-01",
      endDate: "2024-06",
      duration: "6 months"
    },
    
    raceMetadata: {
      championship: "Production Systems Championship",
      season: "2024",
      teamName: "ZEMO Racing",
      raceResult: "Production Winner"
    }
  }
];

// Project configuration for garage view
export const projectsConfig = {
  // Category styling for garage bays
  categories: {
    "machine-learning": {
      label: "Machine Learning",
      color: "#9f7aea",
      icon: "🤖",
      description: "AI/ML and Data Science Projects"
    },
    "web-development": {
      label: "Web Development", 
      color: "#4299e1",
      icon: "🌐",
      description: "Full-Stack Web Applications"
    },
    "mobile-app": {
      label: "Mobile Development",
      color: "#48bb78", 
      icon: "📱",
      description: "Mobile Applications"
    },
    "data-science": {
      label: "Data Science",
      color: "#ed8936",
      icon: "📊", 
      description: "Data Analysis and Visualization"
    }
  },
  
  // Garage layout configuration
  layout: {
    featuredProjectSize: "large", // Featured project takes more space
    gridColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "2rem",
    animationDelay: 200
  },
  
  // Filter options for project showcase
  filters: [
    { label: "All Projects", value: "all" },
    { label: "Machine Learning", value: "machine-learning" },
    { label: "Web Development", value: "web-development" },
    { label: "Completed", value: "completed" }
  ]
};

// Helper functions for project data
export const getFeaturedProjects = () => {
  return projectsData.filter(project => project.featured);
};

export const getProjectsByCategory = (category) => {
  return projectsData.filter(project => project.category === category);
};

export const getProjectsByStatus = (status) => {
  return projectsData.filter(project => project.status === status);
};

export const getProjectById = (id) => {
  return projectsData.find(project => project.id === id);
};

// Get projects sorted by featured status and recency
export const getProjectsSorted = () => {
  return [...projectsData].sort((a, b) => {
    // Featured projects first, then by id (recency)
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return b.id - a.id;
  });
};

export default projectsData;