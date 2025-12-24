// Skills Data Structure with F1 Telemetry Format
// Requirements: 3.2, 3.3, 3.4

const skillsData = {
  // Technical Skills - MERN Stack and Development
  technical: [
    {
      name: "MongoDB",
      level: 85,
      category: "database",
      description: "NoSQL database design and optimization",
      experience: "2+ years",
      projects: ["E-Certificate Platform", "Scholarship Portal"]
    },
    {
      name: "Express",
      level: 90,
      category: "backend", 
      description: "RESTful API development and middleware",
      experience: "2+ years",
      projects: ["VESIT Platform", "Scholarship System"]
    },
    {
      name: "React",
      level: 95,
      category: "frontend",
      description: "Component-based UI development and state management",
      experience: "3+ years", 
      projects: ["Portfolio Website", "E-Certificate Platform", "Multiple Projects"]
    },
    {
      name: "Node.js",
      level: 88,
      category: "backend",
      description: "Server-side JavaScript and API development",
      experience: "2+ years",
      projects: ["Full-stack Applications", "Backend Services"]
    },
    {
      name: "Python",
      level: 85,
      category: "data-science",
      description: "Data analysis with pandas, scikit-learn",
      experience: "2+ years",
      projects: ["F1 Tyre Prediction", "IBM Z Datathon", "ML Projects"]
    },
    {
      name: "Machine Learning",
      level: 80,
      category: "ai-ml",
      description: "Regression, classification, neural networks",
      experience: "1+ years",
      projects: ["F1 Tyre Life Prediction", "Retinal Disease Detection"]
    },
    {
      name: "Git & GitHub",
      level: 90,
      category: "tools",
      description: "Version control and collaborative development",
      experience: "3+ years",
      projects: ["All Development Projects"]
    }
  ],
  
  // Design & Tools Skills
  design: [
    {
      name: "Figma",
      level: 90,
      category: "design",
      description: "Wireframes, design systems, prototyping",
      experience: "2+ years",
      projects: ["UI/UX Design Projects", "Design Systems"]
    },
    {
      name: "Canva",
      level: 85,
      category: "design", 
      description: "Branding & outreach materials",
      experience: "2+ years",
      projects: ["Marketing Materials", "Social Media Content"]
    }
  ],
  
  // Soft Skills - Leadership and Management
  soft: [
    {
      name: "Leadership",
      level: 92,
      category: "management",
      description: "Team coordination and project management",
      experience: "3+ years",
      evidence: ["Senior Deputy SoRT Council", "Training & Placement Manager"]
    },
    {
      name: "Communication",
      level: 88,
      category: "interpersonal", 
      description: "Technical presentation and stakeholder management",
      experience: "3+ years",
      evidence: ["Council Positions", "Project Presentations"]
    },
    {
      name: "Problem Solving",
      level: 95,
      category: "analytical",
      description: "Analytical thinking and solution architecture",
      experience: "4+ years",
      evidence: ["IBM Z Datathon 3rd Place", "Complex Project Solutions"]
    },
    {
      name: "Time Management",
      level: 85,
      category: "productivity",
      description: "Project delivery and deadline management",
      experience: "3+ years", 
      evidence: ["Multiple Concurrent Projects", "Academic Excellence"]
    }
  ],
  
  // Skill Categories for Telemetry Dashboard
  categories: {
    technical: {
      label: "Technical Stack",
      color: "racing-red",
      icon: "⚡",
      description: "Core development technologies and frameworks"
    },
    design: {
      label: "Design & Tools", 
      color: "accent-gold",
      icon: "🎨",
      description: "UI/UX design and creative tools"
    },
    soft: {
      label: "Soft Skills",
      color: "success-green", 
      icon: "🏆",
      description: "Leadership and interpersonal capabilities"
    }
  },
  
  // F1 Telemetry Metadata
  telemetryConfig: {
    maxValue: 100,
    animationDelay: 200, // milliseconds between each bar animation
    showCategories: true,
    showValues: true,
    enableHover: true,
    performanceThresholds: {
      excellent: 90,
      good: 75,
      average: 60
    }
  },
  
  // Skill Level Descriptions for F1 Theme
  levelDescriptions: {
    95: "Pole Position - Expert Level",
    90: "Podium Finish - Advanced Level", 
    85: "Points Finish - Proficient Level",
    80: "Race Completion - Competent Level",
    75: "Qualifying - Developing Level"
  }
};

// Helper function to get skills by category
export const getSkillsByCategory = (category) => {
  return skillsData[category] || [];
};

// Helper function to get all skills flattened
export const getAllSkills = () => {
  return [
    ...skillsData.technical,
    ...skillsData.design, 
    ...skillsData.soft
  ];
};

// Helper function to get skills above certain level
export const getSkillsAboveLevel = (minLevel) => {
  return getAllSkills().filter(skill => skill.level >= minLevel);
};

export default skillsData;