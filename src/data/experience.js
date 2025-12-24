// Experience Timeline Data with F1 Season Progression Format
// Requirements: 4.2, 4.3, 4.4, 4.5

const experienceData = [
  {
    id: 1,
    title: "Web Development Intern",
    company: "ZEMO",
    fullTitle: "Web Development Intern — ZEMO",
    duration: "2024", // Placeholder duration
    season: "2024", // F1 season metaphor
    type: "internship",
    status: "completed",
    
    // Key contributions (2-3 bullets as required)
    contributions: [
      "Developed responsive web applications using modern frontend technologies",
      "Collaborated with design team to implement pixel-perfect UI components", 
      "Optimized application performance and improved user experience metrics"
    ],
    
    // Technologies used
    technologies: ["React", "JavaScript", "CSS", "HTML", "Git"],
    
    // F1 Racing metaphor data
    raceMetadata: {
      position: "Podium Finish",
      lapTime: "Fast Development Cycles",
      teamRole: "Frontend Driver"
    }
  },
  
  {
    id: 2,
    title: "Creatives Manager — Training & Placement Cell",
    company: "VESIT",
    fullTitle: "Creatives Manager — Training & Placement Cell, VESIT",
    duration: "2023-2024", // Placeholder duration
    season: "2023-2024",
    type: "leadership",
    status: "completed",
    
    // Key contributions
    contributions: [
      "Led creative strategy for placement cell marketing and student outreach campaigns",
      "Designed and managed visual content for recruitment drives and corporate events",
      "Coordinated with industry partners to enhance placement opportunities for students"
    ],
    
    // Skills developed
    technologies: ["Canva", "Design Strategy", "Project Management", "Stakeholder Communication"],
    
    // F1 Racing metaphor data
    raceMetadata: {
      position: "Team Leader",
      lapTime: "Strategic Planning",
      teamRole: "Race Strategist"
    }
  },
  
  {
    id: 3,
    title: "Full-Stack Developer Intern",
    company: "VESIT E-Certificate Platform", 
    fullTitle: "Full-Stack Developer Intern — VESIT E-Certificate Platform",
    duration: "2023", // Placeholder duration
    season: "2023",
    type: "internship",
    status: "completed",
    
    // Key contributions
    contributions: [
      "Built end-to-end certificate generation and verification system using MERN stack",
      "Implemented secure authentication and authorization for multi-role access control",
      "Developed automated certificate template system with dynamic data population"
    ],
    
    // Technologies used
    technologies: ["React", "Node.js", "MongoDB", "Express", "JWT", "PDF Generation"],
    
    // F1 Racing metaphor data  
    raceMetadata: {
      position: "Championship Points",
      lapTime: "Full-Stack Performance",
      teamRole: "Complete Driver"
    }
  },
  
  {
    id: 4,
    title: "Project Developer",
    company: "Vivekanand Seva Mandal Scholarship Portal",
    fullTitle: "Project Developer — Vivekanand Seva Mandal Scholarship Portal", 
    duration: "2022-2023", // Placeholder duration
    season: "2022-2023",
    type: "project",
    status: "completed",
    
    // Key contributions
    contributions: [
      "Developed comprehensive scholarship management system with application tracking",
      "Implemented automated eligibility verification and document management features",
      "Created admin dashboard for scholarship committee with analytics and reporting tools"
    ],
    
    // Technologies used
    technologies: ["React", "Node.js", "MySQL", "Express", "File Management", "Analytics"],
    
    // F1 Racing metaphor data
    raceMetadata: {
      position: "Race Winner",
      lapTime: "Social Impact Delivery", 
      teamRole: "Impact Driver"
    }
  }
];

// Timeline configuration for F1 theme
export const timelineConfig = {
  // F1 Season styling
  seasonColors: {
    "2024": "#E10600", // Racing Red
    "2023-2024": "#FFD700", // Accent Gold
    "2023": "#00FF00", // Success Green
    "2022-2023": "#8A8A8A" // Metallic Grey
  },
  
  // Experience type styling
  typeStyles: {
    internship: {
      icon: "🏎️",
      color: "#E10600",
      label: "Racing Internship"
    },
    leadership: {
      icon: "🏆", 
      color: "#FFD700",
      label: "Team Leadership"
    },
    project: {
      icon: "⚡",
      color: "#00FF00", 
      label: "Project Development"
    }
  },
  
  // Timeline animation settings
  animation: {
    staggerDelay: 300, // milliseconds between each timeline item
    revealThreshold: 0.3, // intersection observer threshold
    enableScrollTrigger: true
  }
};

// Helper functions for experience data
export const getExperienceByType = (type) => {
  return experienceData.filter(exp => exp.type === type);
};

export const getExperienceBySeason = (season) => {
  return experienceData.filter(exp => exp.season === season);
};

export const getCurrentExperience = () => {
  return experienceData.filter(exp => exp.status === 'current');
};

export const getCompletedExperience = () => {
  return experienceData.filter(exp => exp.status === 'completed');
};

// Get experience sorted by chronological order (most recent first)
export const getExperienceChronological = () => {
  return [...experienceData].sort((a, b) => {
    // Simple sorting by id (higher id = more recent)
    return b.id - a.id;
  });
};

export default experienceData;