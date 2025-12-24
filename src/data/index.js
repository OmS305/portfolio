// Data Module Exports
// Centralized export for all data structures

export { default as personalInfo } from './personalInfo';
export { default as skillsData, getSkillsByCategory, getAllSkills, getSkillsAboveLevel } from './skills';
export { default as experienceData, timelineConfig, getExperienceByType, getExperienceBySeason, getExperienceChronological } from './experience';
export { default as projectsData, projectsConfig, getFeaturedProjects, getProjectsByCategory, getProjectsSorted } from './projects';
export { default as achievementsData, achievementsConfig, getMajorAchievements, getLeadershipRoles, getStatistics } from './achievements';

// Combined data helper functions
export const getAllData = () => ({
  personal: personalInfo,
  skills: skillsData,
  experience: experienceData,
  projects: projectsData,
  achievements: achievementsData
});

// Portfolio statistics aggregator
export const getPortfolioStats = () => ({
  totalProjects: projectsData.length,
  featuredProjects: projectsData.filter(p => p.featured).length,
  totalSkills: skillsData.technical.length + skillsData.design.length + skillsData.soft.length,
  experienceRoles: experienceData.length,
  majorAchievements: achievementsData.major.length,
  leadershipRoles: achievementsData.leadership.length,
  cgpa: personalInfo.cgpa
});