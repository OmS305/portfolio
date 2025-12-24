// Personal Information Data Model
// Requirements: 1.1, 1.2, 1.4, 2.2

const personalInfo = {
  // Basic Information
  name: "Om Satam",
  title: "Engineering Digital Experiences at Race Pace",
  subtitle: "Student | Full-Stack Developer | UI/UX Designer | Data & ML Enthusiast",
  role: "Tech-Driven Problem Solver",
  
  // Contact Information
  email: "omspsatam@gmail.com",
  
  // Academic Information
  cgpa: "8.77",
  
  // Social Links (placeholder URLs as specified)
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/om-satam-974012251",
    github: "placeholder-url"
  },
  
  // Professional Summary
  summary: {
    headline: "Passionate about building high-performance digital solutions with the precision of Formula 1 engineering",
    description: "Full-stack developer with expertise in MERN stack development, UI/UX design, and machine learning. Experienced in delivering real-world, impact-driven engineering solutions with a focus on performance optimization and user experience.",
    highlights: [
      "MERN stack development experience",
      "Strong UI/UX design foundation", 
      "Data science & ML projects",
      "Real-world, impact-driven engineering"
    ]
  },
  
  // Core Skills for Driver Profile
  coreSkills: [
    "MERN Stack",
    "React & UI/UX", 
    "Data Analytics & ML",
    "Creative Leadership"
  ],
  
  // Educational Background
  education: {
    current: {
      degree: "B.E. Information Technology",
      institution: "VESIT",
      cgpa: "8.77",
      status: "Current"
    },
    previous: [
      {
        level: "HSC",
        institution: "K.J. Somaiya",
        year: "Completed"
      },
      {
        level: "ICSE", 
        institution: "Daffodils High Public School",
        year: "Completed"
      }
    ]
  },
  
  // Resume Information
  resume: {
    downloadUrl: "placeholder-resume-url",
    lastUpdated: "2024"
  },
  
  // F1 Theme Metadata
  theme: {
    driverNumber: "55", // Racing number for design elements
    team: "Team Om Racing",
    season: "2025",
    motto: "Precision. Performance. Innovation."
  }
};

export default personalInfo;