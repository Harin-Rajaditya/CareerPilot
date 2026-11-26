import { getSkillTemplate, initializeStudentSkills } from '../lib/skills.ts';
import { SOFTWARE_ENGINEER_SKILL_TEMPLATE } from '../data/skill-templates.ts';

// 1. Role Resolution Deterministic Tests
console.log('--- TESTING ROLE RESOLUTION DETERMINISM ---');

const testCases = [
  // Supported roles (must resolve to Software Engineer, isFallback: false)
  { roleId: 'software-engineer', roleName: 'Software Engineer', expectedFallback: false },
  { roleId: 'software engineer', roleName: 'Software Engineer', expectedFallback: false },
  { roleId: 'sde', roleName: 'SDE', expectedFallback: false },
  { roleId: 'software-development-engineer', roleName: 'Software Development Engineer', expectedFallback: false },
  { roleId: 'software-development-engineer-sde', roleName: 'Software Development Engineer (SDE)', expectedFallback: false },

  // Unsupported roles (MUST resolve to Fallback, isFallback: true)
  { roleId: 'ml-engineer', roleName: 'ML Engineer', expectedFallback: true },
  { roleId: 'machine-learning-engineer', roleName: 'Machine Learning Engineer', expectedFallback: true },
  { roleId: 'cloud-engineer', roleName: 'Cloud Engineer', expectedFallback: true },
  { roleId: 'cyber-security-engineer', roleName: 'Cyber Security Engineer', expectedFallback: true },
  { roleId: 'data-scientist', roleName: 'Data Scientist', expectedFallback: true },
  { roleId: 'frontend-developer', roleName: 'Frontend Developer', expectedFallback: true },
  { roleId: 'backend-developer', roleName: 'Backend Developer', expectedFallback: true },
  { roleId: 'full-stack-developer', roleName: 'Full Stack Developer', expectedFallback: true },
];

let roleFailures = 0;
for (const tc of testCases) {
  const result = getSkillTemplate(tc.roleId, tc.roleName);
  const isFallback = Boolean(result.isFallback);
  const pass = isFallback === tc.expectedFallback;
  console.log(`Role: "${tc.roleName}" (${tc.roleId}) -> isFallback: ${isFallback} [Expected: ${tc.expectedFallback}] -> ${pass ? 'PASS' : 'FAIL'}`);
  if (!pass) {
    roleFailures++;
    console.error(`  ERROR: ${tc.roleName} failed!`);
  }
}

if (roleFailures > 0) {
  console.error(`Total role failures: ${roleFailures}`);
  process.exit(1);
} else {
  console.log('ALL ROLE RESOLUTION TESTS PASSED!\n');
}

// 2. Onboarding Mapping Verification
console.log('--- TESTING ONBOARDING SELF-ASSESSMENT MAPPING ---');

const mockOnboardingProfile = {
  version: 1,
  personal: { fullName: 'Alex Rivera', email: 'alex@apex.edu', college: 'Apex', degree: 'B.Tech', branch: 'CSE', graduationYear: 2026 },
  careerGoal: { careerPath: 'tech', targetRole: 'Software Development Engineer', placementTimeline: '2026-06' },
  preparation: {
    programming: 'Advanced',   // should map only to skill-prog-fund (Level 4)
    dsa: 'Intermediate',       // should map only to skill-dsa-core (Level 3)
    coreCS: 'Developing',      // unmapped, should NOT blanket map to all core CS
    development: 'Advanced',   // unmapped, should NOT blanket map to all development
    projects: 'Intermediate',  // should map only to skill-fullstack-project (Level 3)
    aptitude: 'Advanced',      // should map only to skill-aptitude (Level 4)
    communication: 'Advanced', // maps to skill-communication (Level 4), but NOT to skill-tech-interview
    resume: 'Intermediate',    // should map only to skill-resume (Level 3)
    interview: 'Developing',   // should map only to skill-hr-interview (Level 2)
  }
};

const initialized = initializeStudentSkills(SOFTWARE_ENGINEER_SKILL_TEMPLATE, [], mockOnboardingProfile);

const getLevel = (id) => initialized.find(s => s.skillId === id)?.currentLevel;

const assertions = [
  { id: 'skill-prog-fund', expected: 4, name: 'Programming Fundamentals (mapped from prep.programming)' },
  { id: 'skill-oop', expected: 2, name: 'OOP (unmapped, must be neutral Basic 2)' },
  { id: 'skill-problem-solving', expected: 2, name: 'Problem Solving (unmapped, must be neutral Basic 2)' },
  { id: 'skill-dsa-core', expected: 3, name: 'Core DSA (mapped from prep.dsa)' },
  { id: 'skill-algo-patterns', expected: 2, name: 'Algorithms (unmapped, must be neutral Basic 2)' },
  { id: 'skill-javascript', expected: 2, name: 'JavaScript (unmapped, must be neutral Basic 2)' },
  { id: 'skill-frontend-framework', expected: 2, name: 'React (unmapped, must be neutral Basic 2)' },
  { id: 'skill-tech-interview', expected: 2, name: 'Technical Interview (must NOT inherit general communication, must be neutral Basic 2)' },
  { id: 'skill-communication', expected: 4, name: 'Professional Communication (mapped from prep.communication)' },
  { id: 'skill-fullstack-project', expected: 3, name: 'Fullstack Project (mapped from prep.projects)' },
  { id: 'skill-aptitude', expected: 4, name: 'Aptitude (mapped from prep.aptitude)' },
  { id: 'skill-resume', expected: 3, name: 'Resume (mapped from prep.resume)' },
  { id: 'skill-hr-interview', expected: 2, name: 'HR Interview (mapped from prep.interview)' },
];

let mapFailures = 0;
for (const a of assertions) {
  const actual = getLevel(a.id);
  const pass = actual === a.expected;
  console.log(`${a.name}: actual=${actual}, expected=${a.expected} -> ${pass ? 'PASS' : 'FAIL'}`);
  if (!pass) {
    mapFailures++;
  }
}

if (mapFailures > 0) {
  console.error(`Total mapping failures: ${mapFailures}`);
  process.exit(1);
} else {
  console.log('ALL ONBOARDING MAPPING TESTS PASSED!');
}
