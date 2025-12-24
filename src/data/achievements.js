// Achievements and Leadership Data Structure
// Requirements: 6.1, 6.2, 6.3

const achievementsData = {
  // Major Achievements - Podium Style Display
  major: [
    {
      id: 1,
      title: "IBM Z Datathon 2025 — Global 3rd Place",
      shortTitle: "IBM Z Datathon 2025",
      position: 3, // Podium position
      category: "competition",
      type: "datathon",
      year: "2025",
      
      // Achievement details as specified in requirements
      details: {
        project: "AI-powered retinal disease detection system",
        technology: "TensorFlow + EfficientNet",
        theme: "Technology for Good",
        prize: "$500 prize + IBM Z mentorship",
        participants: "Global competition",
        achievement: "3rd Place Worldwide"
      },
      
      // Technical specifications
      technical: {
        framework: "TensorFlow",
        model: "EfficientNet",
        domain: "Computer Vision",
        dataset: "Retinal imaging data",
        accuracy: "94.2%",
        impact: "Early disease detection for underserved communities"
      },
      
      // F1 Racing metaphor
      raceMetadata: {
        championship: "Global AI Championship",
        season: "2025",
        raceResult: "Podium Finish - 3rd Place",
        teamName: "Team AI Racing",
        points: "15 Championship Points"
      },
      
      // Visual styling for podium
      podiumStyling: {
        medal: "🥉",
        color: "#CD7F32", // Bronze
        gradient: "linear-gradient(135deg, #CD7F32 0%, #A0522D 100%)",
        celebration: "podium-bronze"
      }
    }
  ],
  
  // Leadership Roles - Team Strategy Display
  leadership: [
    {
      id: 1,
      title: "Senior Deputy — SoRT Council",
      organization: "SoRT Council",
      role: "Senior Deputy",
      duration: "2023-2024",
      type: "council",
      level: "senior",
      
      responsibilities: [
        "Led strategic initiatives for student council operations",
        "Coordinated cross-functional teams for campus events and activities", 
        "Mentored junior council members and facilitated leadership development",
        "Managed stakeholder relationships with faculty and administration"
      ],
      
      achievements: [
        "Increased student engagement by 40% through innovative programs",
        "Successfully organized 15+ campus events with 500+ participants each",
        "Implemented new council processes improving efficiency by 30%"
      ],
      
      skills: ["Leadership", "Team Coordination", "Event Management", "Stakeholder Communication"],
      
      // F1 Team metaphor
      teamMetadata: {
        position: "Team Principal",
        season: "2023-2024", 
        teamName: "SoRT Racing Team",
        championship: "Leadership Championship",
        teamSize: "25+ members"
      }
    },
    
    {
      id: 2,
      title: "Junior Deputy — SoRT Council", 
      organization: "SoRT Council",
      role: "Junior Deputy",
      duration: "2022-2023",
      type: "council",
      level: "junior",
      
      responsibilities: [
        "Supported senior leadership in council operations and decision-making",
        "Led specific project teams for student welfare initiatives",
        "Facilitated communication between student body and council leadership",
        "Organized and executed student engagement activities"
      ],
      
      achievements: [
        "Successfully managed 3 major student welfare projects",
        "Improved council-student communication channels",
        "Contributed to 20% increase in student satisfaction scores"
      ],
      
      skills: ["Project Management", "Communication", "Team Collaboration", "Problem Solving"],
      
      teamMetadata: {
        position: "Race Engineer",
        season: "2022-2023",
        teamName: "SoRT Racing Team", 
        championship: "Development Championship",
        teamSize: "15+ members"
      }
    },
    
    {
      id: 3,
      title: "Core Team Member — NSS VESIT",
      organization: "NSS VESIT",
      role: "Core Team Member", 
      duration: "2022-2024",
      type: "social-service",
      level: "core",
      
      responsibilities: [
        "Planned and executed social service initiatives for community development",
        "Coordinated volunteer activities and community outreach programs",
        "Managed logistics for rural development and education projects",
        "Facilitated partnerships with local NGOs and community organizations"
      ],
      
      achievements: [
        "Contributed to 50+ hours of community service annually",
        "Helped organize education drives reaching 200+ rural students",
        "Participated in environmental conservation projects",
        "Supported digital literacy programs for underserved communities"
      ],
      
      skills: ["Social Impact", "Community Engagement", "Project Coordination", "Volunteer Management"],
      
      // Social impact focus
      impactMetadata: {
        position: "Impact Driver",
        season: "2022-2024",
        teamName: "NSS Impact Racing",
        championship: "Social Impact Championship", 
        beneficiaries: "500+ community members"
      }
    }
  ],
  
  // Academic Achievements
  academic: [
    {
      id: 1,
      title: "B.E. Information Technology — VESIT",
      achievement: "CGPA: 8.77",
      type: "academic",
      status: "current",
      year: "2021-2025",
      
      highlights: [
        "Consistent academic performance with 8.77 CGPA",
        "Active participation in technical and leadership activities",
        "Balance of academic excellence with practical project experience"
      ]
    }
  ],
  
  // Statistics for dashboard display
  statistics: {
    totalAchievements: 4,
    leadershipRoles: 3,
    yearsOfLeadership: 3,
    communityImpact: "500+ people",
    projectsLed: 10,
    teamMembersManaged: 40
  }
};

// Achievement configuration for display
export const achievementsConfig = {
  // Podium styling for major achievements
  podiumStyles: {
    1: {
      medal: "🥇",
      color: "#FFD700", // Gold
      gradient: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
      height: "120px",
      celebration: "podium-gold"
    },
    2: {
      medal: "🥈", 
      color: "#C0C0C0", // Silver
      gradient: "linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)",
      height: "100px",
      celebration: "podium-silver"
    },
    3: {
      medal: "🥉",
      color: "#CD7F32", // Bronze  
      gradient: "linear-gradient(135deg, #CD7F32 0%, #A0522D 100%)",
      height: "80px",
      celebration: "podium-bronze"
    }
  },
  
  // Leadership role styling
  leadershipStyles: {
    senior: {
      icon: "👑",
      color: "#E10600", // Racing Red
      badge: "Senior Leadership"
    },
    junior: {
      icon: "⭐",
      color: "#FFD700", // Accent Gold
      badge: "Junior Leadership"  
    },
    core: {
      icon: "🎯",
      color: "#00FF00", // Success Green
      badge: "Core Team"
    }
  },
  
  // Animation and display settings
  display: {
    animationDelay: 300,
    showStatistics: true,
    enableCounters: true,
    podiumAnimation: "rise-up",
    cardHoverEffect: "trophy-glow"
  }
};

// Helper functions for achievements data
export const getMajorAchievements = () => {
  return achievementsData.major;
};

export const getLeadershipRoles = () => {
  return achievementsData.leadership;
};

export const getAcademicAchievements = () => {
  return achievementsData.academic;
};

export const getAchievementsByType = (type) => {
  const allAchievements = [
    ...achievementsData.major,
    ...achievementsData.leadership,
    ...achievementsData.academic
  ];
  return allAchievements.filter(achievement => achievement.type === type);
};

export const getLeadershipByLevel = (level) => {
  return achievementsData.leadership.filter(role => role.level === level);
};

export const getStatistics = () => {
  return achievementsData.statistics;
};

export default achievementsData;