// Quick Start Guide - Copy paste to test your setup

import {
  portfolioConfig,
  educationData,
  experienceData,
  projectsData,
  skillsData,
  certificationsData,
} from "./portfolio.data";

console.log("=== Portfolio Configuration ===");
console.log("Name:", portfolioConfig.name);
console.log("Designation:", portfolioConfig.designation);
console.log("Social Links:", portfolioConfig.socialLinks.length);

console.log("\n=== Data Loaded ===");
console.log("Education entries:", educationData.length);
console.log("Experience entries:", experienceData.length);
console.log("Projects:", projectsData.length);
console.log("Skill categories:", skillsData.length);
console.log("Certifications:", certificationsData.length);

console.log("\n✅ All data loaded successfully!");
console.log("\n📝 Next: Edit src/portfolio.data.ts with your information");
