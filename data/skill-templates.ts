import { RoleSkillTemplate, SkillTemplate } from "@/types";

/**
 * Static Software Engineer Skill Template
 * Contains 30 placement-critical skills mapped across 8 preparation domains.
 * All templates are strictly immutable product definitions.
 */
export const SOFTWARE_ENGINEER_SKILLS: SkillTemplate[] = [
  // 1. Programming (3 skills)
  {
    id: "skill-prog-fund",
    name: "Programming Fundamentals",
    category: "Programming",
    description: "Core language syntax, control structures, loops, I/O streams, and memory models in C++, Java, or Python.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-found-prog", "se-found-vars"],
  },
  {
    id: "skill-oop",
    name: "Object-Oriented Programming (OOP)",
    category: "Programming",
    description: "Encapsulation, inheritance, polymorphism, abstraction, design patterns, and class architecture.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-found-oop"],
  },
  {
    id: "skill-problem-solving",
    name: "Algorithmic Problem Solving",
    category: "Programming",
    description: "Translating real-world problem statements into structured, clean, modular, and edge-case resilient code.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-found-prog", "se-dsa-arr"],
  },

  // 2. Data Structures & Algorithms (4 skills)
  {
    id: "skill-dsa-core",
    name: "Core Data Structures",
    category: "DSA",
    description: "Mastery of Arrays, Linked Lists, Stacks, Queues, Binary Trees, Heaps, and Graph adjacency structures.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-dsa-arr", "se-dsa-ll", "se-dsa-trees"],
  },
  {
    id: "skill-algo-patterns",
    name: "Algorithms & Coding Patterns",
    category: "DSA",
    description: "Binary search, two pointers, sliding window, divide & conquer, greedy choices, dynamic programming, and BFS/DFS.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-dsa-sort", "se-dsa-dp"],
  },
  {
    id: "skill-complexity",
    name: "Asymptotic Complexity Analysis",
    category: "DSA",
    description: "Evaluating Big-O time and auxiliary space bounds across iterative and recursive code implementations.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-dsa-arr"],
  },
  {
    id: "skill-competitive",
    name: "Competitive Coding & Timed Practice",
    category: "DSA",
    description: "Fast implementation under strict placement online assessment (OA) time constraints and memory limits.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-prep-mock"],
  },

  // 3. Core Computer Science (5 skills)
  {
    id: "skill-dbms",
    name: "Database Management Systems (DBMS)",
    category: "Core CS",
    description: "ACID guarantees, indexing strategies, transactions, query execution engines, and concurrency control.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-cs-dbms"],
  },
  {
    id: "skill-os",
    name: "Operating Systems",
    category: "Core CS",
    description: "Process vs thread lifecycle, CPU scheduling, synchronization primitives, deadlocks, and virtual memory paging.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-cs-os"],
  },
  {
    id: "skill-cn",
    name: "Computer Networks",
    category: "Core CS",
    description: "OSI & TCP/IP layers, socket communication, DNS resolution, TCP three-way handshake, and HTTP/HTTPS protocols.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-cs-cn"],
  },
  {
    id: "skill-arch",
    name: "Computer Architecture",
    category: "Core CS",
    description: "CPU instruction cycles, registers, cache hierarchies (L1/L2/L3), memory alignment, and pipelining.",
    requiredLevel: 2, // Basic
    roadmapNodeIds: ["se-cs-cn"],
  },
  {
    id: "skill-se-principles",
    name: "Software Engineering Principles",
    category: "Core CS",
    description: "Agile workflows, SOLID design principles, modularity, code reviews, and testing methodologies.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-found-oop"],
  },

  // 4. Development & Web (5 skills)
  {
    id: "skill-html-css",
    name: "HTML5 & Modern CSS",
    category: "Development",
    description: "Semantic HTML, responsive layouts, Flexbox, CSS Grid, mobile-first styling, and web accessibility standards.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-dev-web"],
  },
  {
    id: "skill-javascript",
    name: "JavaScript & ES6+",
    category: "Development",
    description: "Event loop concurrency, closures, promises, async/await, prototypes, DOM APIs, and modern ES modules.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-dev-web"],
  },
  {
    id: "skill-frontend-framework",
    name: "Frontend Development (React)",
    category: "Development",
    description: "Component componentization, hooks, state lifecycle management, virtual DOM reconciliation, and routing.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-dev-react"],
  },
  {
    id: "skill-backend",
    name: "Backend Server Architecture",
    category: "Development",
    description: "Server runtime environments (Node.js/Express, Spring Boot, Django), routing, middleware, and request lifecycles.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-dev-node"],
  },
  {
    id: "skill-rest-api",
    name: "REST APIs & Integration",
    category: "Development",
    description: "HTTP status conventions, CRUD endpoint contracts, request validation, headers, and external API consumption.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-dev-node"],
  },

  // 5. Databases (2 skills)
  {
    id: "skill-sql",
    name: "SQL & Relational Queries",
    category: "Databases",
    description: "Complex multi-table JOINs, aggregations, subqueries, indexing, and query performance tuning in PostgreSQL/MySQL.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-cs-dbms"],
  },
  {
    id: "skill-db-design",
    name: "Schema Design & Normalization",
    category: "Databases",
    description: "Entity-relationship modeling, 1NF to BCNF normal forms, functional dependencies, and denormalization trade-offs.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-cs-dbms"],
  },

  // 6. Engineering & Architecture (3 skills)
  {
    id: "skill-git",
    name: "Version Control (Git & GitHub)",
    category: "Engineering",
    description: "Branching strategies, staging, merge conflict resolution, pull request workflows, and remote repository hygiene.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-found-git"],
  },
  {
    id: "skill-sys-design",
    name: "System Design Fundamentals",
    category: "Engineering",
    description: "High-level client-server topology, load balancing, caching tiers, CAP theorem, and horizontal vs vertical scaling.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-dev-node"],
  },
  {
    id: "skill-security",
    name: "Authentication & Web Security",
    category: "Engineering",
    description: "JWT tokens, session storage, bcrypt password hashing, CORS policies, XSS prevention, and SQL injection defenses.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-dev-node"],
  },

  // 7. Projects & Delivery (3 skills)
  {
    id: "skill-fullstack-project",
    name: "Full-Stack Project Development",
    category: "Projects",
    description: "End-to-end implementation linking database persistence, API business logic, and polished client user interfaces.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-proj-fullstack"],
  },
  {
    id: "skill-deployment",
    name: "Cloud Deployment & Hosting",
    category: "Projects",
    description: "Hosting full-stack applications on cloud platforms (Vercel, Render, AWS), environment variables, and domains.",
    requiredLevel: 2, // Basic
    roadmapNodeIds: ["se-proj-deploy"],
  },
  {
    id: "skill-code-quality",
    name: "Code Quality & Documentation",
    category: "Projects",
    description: "Clean code formatting, meaningful commit messages, README specifications, and API documentation.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-proj-deploy"],
  },

  // 8. Placement & Interviews (5 skills)
  {
    id: "skill-aptitude",
    name: "Quantitative & Logical Aptitude",
    category: "Placement",
    description: "Speed arithmetic, algebra, probability, syllogisms, data interpretation, and placement screening assessments.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-prep-mock"],
  },
  {
    id: "skill-tech-interview",
    name: "Technical Interview Problem Solving",
    category: "Placement",
    description: "Live whiteboard/pair coding, articulating thinking aloud, dry-running test inputs, and responding to interviewer hints.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-prep-mock"],
  },
  {
    id: "skill-communication",
    name: "Professional Communication",
    category: "Placement",
    description: "Structured technical explanations, concise answers, project elevator pitches, and active listening skills.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-prep-mock"],
  },
  {
    id: "skill-resume",
    name: "Resume & Portfolio Architecture",
    category: "Placement",
    description: "ATS-optimized single-page resume layout, impactful bullet points with metrics, and live project demonstrations.",
    requiredLevel: 4, // Advanced
    roadmapNodeIds: ["se-prep-resume"],
  },
  {
    id: "skill-hr-interview",
    name: "HR & Behavioral Interview Readiness",
    category: "Placement",
    description: "STAR method behavioral questions, handling conflict, teamwork stories, strength/weakness framing, and company research.",
    requiredLevel: 3, // Intermediate
    roadmapNodeIds: ["se-prep-mock"],
  },
];

export const SOFTWARE_ENGINEER_SKILL_TEMPLATE: RoleSkillTemplate = {
  id: "software-engineer",
  roleId: "software-engineer",
  roleName: "Software Development Engineer (SDE)",
  description:
    "Core technical, engineering, algorithmic, and placement competencies expected for campus recruitment as a Software Development Engineer.",
  skills: SOFTWARE_ENGINEER_SKILLS,
  isFallback: false,
};

/**
 * General Placement Skill Foundation Fallback Template
 * Used when an unmapped career role is selected (e.g. Data Scientist, Cloud Engineer, ML Engineer).
 * Preserves the student's selected role name without altering their profile.
 */
export function getFallbackSkillTemplate(roleName?: string): RoleSkillTemplate {
  const displayRole = roleName && roleName.trim() ? roleName : "Campus Placement Candidate";
  return {
    id: "general-placement-foundation",
    roleId: "general-placement-foundation",
    roleName: displayRole,
    description: `A foundational campus placement skill framework for ${displayRole}. Tracks core problem solving, computer science fundamentals, engineering discipline, and placement interview readiness.`,
    skills: SOFTWARE_ENGINEER_SKILLS,
    isFallback: true,
  };
}

/**
 * Registry of available role skill templates.
 * In Phase 5, ONLY the software-engineer template is officially supported.
 * Non-SDE roles must use getFallbackSkillTemplate with isFallback: true.
 */
export const ROLE_SKILL_TEMPLATES: Record<string, RoleSkillTemplate> = {
  "software-engineer": SOFTWARE_ENGINEER_SKILL_TEMPLATE,
};
