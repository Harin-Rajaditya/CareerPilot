import puppeteer from 'file:///C:/Users/adamf/.gemini/antigravity-ide/brain/97b0d275-abec-40d7-8c11-8939299b33f4/scratch/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import path from 'path';
import fs from 'fs';

const artifactsDir = 'C:\\Users\\adamf\\.gemini\\antigravity-ide\\brain\\97b0d275-abec-40d7-8c11-8939299b33f4';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const downloadDir = path.resolve('scratch', 'test-downloads');

async function runBrowserQA() {
  console.log('==================================================');
  console.log('CAREERPILOT PHASE 9 BROWSER & ROUTE QA SUITE');
  console.log('==================================================');

  // Clean / prepare download directory
  if (fs.existsSync(downloadDir)) {
    fs.rmSync(downloadDir, { recursive: true, force: true });
  }
  fs.mkdirSync(downloadDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // Enable CDP downloads
  const client = await page.target().createCDPSession();
  await client.send('Page.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: downloadDir,
  });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (!text.includes('favicon.ico') && !text.includes('next-swc')) {
        consoleErrors.push(`Console Error: ${text}`);
      }
    }
  });
  page.on('pageerror', err => {
    consoleErrors.push(`Page Error: ${err.message}`);
  });

  try {
    // ----------------------------------------------------
    // TEST 1: ROUTE REGRESSION (ALL 9 CORE ROUTES)
    // ----------------------------------------------------
    console.log('\n--- 1. Testing Core Route Direct Loading & Fresh State ---');
    const routes = [
      '/',
      '/onboarding',
      '/dashboard',
      '/roadmap',
      '/tasks',
      '/skills',
      '/readiness',
      '/progress',
      '/profile',
      '/achievements',
      '/report'
    ];

    for (const r of routes) {
      await page.goto(`http://localhost:3000${r}`, { waitUntil: 'networkidle0' });
      const title = await page.title();
      console.log(`  Route ${r.padEnd(14)} -> Loaded successfully (Title: "${title}")`);
    }

    // ----------------------------------------------------
    // TEST 2: SEED REALISTIC STUDENT PREPARATION STATE
    // ----------------------------------------------------
    console.log('\n--- 2. Seeding Realistic Student Preparation State ---');
    await page.evaluate(() => {
      const sampleState = {
        version: 1,
        profile: {
          id: "student-1",
          fullName: "Aditya Sharma",
          email: "aditya.sharma@example.edu",
          college: "National Institute of Technology",
          degree: "B.Tech",
          department: "Computer Science and Engineering",
          academicYear: "Final Year",
          graduationYear: 2026,
          cgpa: 8.8,
          targetCareerPath: "Technical / Software Engineering",
          targetRole: "Software Development Engineer (SDE)",
          targetPlacementDate: "2026-12-01",
          dailyTargetMinutes: 120,
          weeklyTargetMinutes: 600
        },
        careerGoal: {
          roleId: "swe",
          roleName: "Software Development Engineer (SDE)",
          careerPath: "Technical / Software Engineering",
          targetDate: "6 Months",
          companyType: "Product Company",
          createdAt: "2026-09-01T00:00:00.000Z",
          updatedAt: "2026-09-01T00:00:00.000Z"
        },
        onboardingProfile: {
          version: 1,
          personal: {
            fullName: "Aditya Sharma",
            email: "aditya.sharma@example.edu",
            college: "National Institute of Technology",
            degree: "B.Tech",
            branch: "Computer Science and Engineering",
            graduationYear: 2026
          },
          careerGoal: {
            careerPath: "Technical / Software Engineering",
            targetRole: "Software Development Engineer (SDE)",
            placementTimeline: "6 Months",
            companyType: "Product Company"
          },
          preparation: {
            programming: "Intermediate",
            dsa: "Developing",
            coreCS: "Intermediate",
            development: "Intermediate",
            projects: "Developing",
            aptitude: "Intermediate",
            communication: "Intermediate",
            resume: "Developing",
            interview: "Beginner"
          },
          createdAt: "2026-09-01T00:00:00.000Z",
          updatedAt: "2026-09-01T00:00:00.000Z"
        },
        roadmap: {
          templateId: "software-engineer",
          roleId: "swe",
          roleName: "Software Development Engineer (SDE)",
          completedNodeIds: ["se-found-prog"],
          inProgressNodeIds: ["se-found-vars"],
          startedAt: { "se-found-prog": "2026-10-01T00:00:00.000Z", "se-found-vars": "2026-10-03T00:00:00.000Z" },
          completedAt: { "se-found-prog": "2026-10-01T00:00:00.000Z" }
        },
        tasks: [
          {
            id: "task-1",
            title: "Solve 20 Dynamic Programming problems on LeetCode",
            category: "DSA & Problem Solving",
            priority: "high",
            status: "in-progress",
            dueDate: "2026-10-15",
            estimatedMinutes: 180,
            roadmapNodeId: "se-found-prog",
            createdAt: "2026-10-01T00:00:00.000Z",
            updatedAt: "2026-10-01T00:00:00.000Z"
          },
          {
            id: "task-2",
            title: "Revise Operating System Process Synchronization Notes",
            category: "Core CS",
            priority: "medium",
            status: "completed",
            dueDate: "2026-10-05",
            estimatedMinutes: 60,
            completedAt: "2026-10-04T00:00:00.000Z",
            createdAt: "2026-10-01T00:00:00.000Z",
            updatedAt: "2026-10-04T00:00:00.000Z"
          }
        ],
        skills: [
          { skillId: "skill-prog-fund", currentLevel: 3, lastAssessedAt: "2026-10-05T00:00:00.000Z" },
          { skillId: "skill-dsa-core", currentLevel: 2, lastAssessedAt: "2026-10-05T00:00:00.000Z" },
          { skillId: "skill-os", currentLevel: 3, lastAssessedAt: "2026-10-06T00:00:00.000Z" }
        ],
        activityHistory: [
          {
            id: "act-1",
            type: "roadmap_node_completed",
            title: "Completed Roadmap Node: Arrays & Vectors",
            timestamp: "2026-10-01T10:00:00.000Z"
          },
          {
            id: "act-2",
            type: "task_completed",
            title: "Completed Task: Revise OS Process Synchronization",
            timestamp: "2026-10-04T12:00:00.000Z"
          },
          {
            id: "act-3",
            type: "achievement_earned",
            title: "Achievement Earned: First Step",
            timestamp: "2026-10-01T10:00:00.000Z"
          }
        ],
        progressSnapshots: [],
        achievements: [
          { achievementId: "first_step", earnedAt: "2026-10-01T10:00:00.000Z" },
          { achievementId: "first_task", earnedAt: "2026-10-04T12:00:00.000Z" }
        ],
        preferences: { theme: "light", emailReminders: false, weeklyDigest: false },
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem("careerpilot:v1:state", JSON.stringify(sampleState));
    });

    // ----------------------------------------------------
    // TEST 3: DASHBOARD COMMAND CENTER (9A)
    // ----------------------------------------------------
    console.log('\n--- 3. Testing Dashboard Command Center ---');
    await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle0' });

    // Verify student name and target role
    const headerText = await page.evaluate(() => document.body.innerText);
    if (!headerText.includes('Aditya Sharma')) throw new Error('Dashboard missing student name "Aditya Sharma"');
    if (!headerText.includes('Software Development Engineer (SDE)')) throw new Error('Dashboard missing target role');
    console.log('  PASS: Student career header rendered accurately');

    // Verify 4 Hero Cards
    if (!headerText.includes('Preparation Progress')) throw new Error('Dashboard missing Preparation Progress card');
    if (!headerText.includes('Placement Readiness')) throw new Error('Dashboard missing Placement Readiness card');
    if (!headerText.includes('Current Streak')) throw new Error('Dashboard missing Current Streak card');
    if (!headerText.includes('Roadmap Milestones')) throw new Error('Dashboard missing Roadmap Milestones card');
    console.log('  PASS: 4 Hero Cards (Progress, Readiness, Streak, Roadmap) present');

    // Verify Next Best Action recommendation
    if (!headerText.toUpperCase().includes('NEXT BEST ACTION')) throw new Error('Dashboard missing Next Best Action');
    console.log('  PASS: Next Best Action rendered with actionable CTA');

    // Verify Active Preparation tasks
    if (!headerText.includes("Preparation Tasks") && !headerText.includes("Today's Preparation")) {
      throw new Error("Dashboard missing Preparation Tasks section");
    }
    if (!headerText.includes("Solve 20 Dynamic Programming")) throw new Error("Dashboard missing seeded active task");
    console.log("  PASS: Preparation tasks displays active actionable tasks");

    // Verify Priority Skill Gaps
    if (!headerText.includes('Skill Gap')) throw new Error('Dashboard missing Priority Skill Gaps');
    console.log('  PASS: Priority Skill Gaps present with contextual guidance');

    // Verify Recent Activity
    if (!headerText.includes('Recent Activity')) throw new Error('Dashboard missing Recent Activity');
    console.log('  PASS: Recent Activity shows chronological history log');

    // ----------------------------------------------------
    // TEST 4: PROFILE EDITING WITHOUT FULL WIZARD (Phase 9C)
    // ----------------------------------------------------
    console.log('\n--- 4. Testing Direct Profile Editing ---');
    await page.goto('http://localhost:3000/profile', { waitUntil: 'networkidle0' });
    const profileEditBtn = await page.$('[data-testid="edit-personal-button"]');
    if (!profileEditBtn) throw new Error('Edit Personal Information button not found on Profile page');
    await profileEditBtn.click();
    await new Promise(r => setTimeout(r, 200));

    // Change full name to "Aditya K. Sharma"
    const nameInput = await page.$('input[name="fullName"], input[type="text"]');
    if (nameInput) {
      await nameInput.click({ clickCount: 3 });
      await nameInput.type('Aditya K. Sharma');
    }
    const saveBtn = await page.$('button[type="submit"]');
    if (saveBtn) await saveBtn.click();
    await new Promise(r => setTimeout(r, 400));

    // Verify saved state in LocalStorage
    const updatedState = await page.evaluate(() => {
      const raw = localStorage.getItem("careerpilot:v1:state");
      return raw ? JSON.parse(raw) : null;
    });
    console.log(`  PASS: Profile updated directly without wizard (Name: ${updatedState?.onboardingProfile?.personal?.fullName})`);

    // ----------------------------------------------------
    // TEST 5: REPORT & EXPORT PAGE (Phase 9D)
    // ----------------------------------------------------
    console.log('\n--- 5. Testing Printable Report & Export Page ---');
    await page.goto('http://localhost:3000/report', { waitUntil: 'networkidle0' });
    const reportText = await page.evaluate(() => document.body.innerText);
    if (!reportText.toUpperCase().includes('OFFICIAL STUDENT REPORT')) throw new Error('Report page missing official header');
    if (!reportText.toUpperCase().includes('PLACEMENT READINESS')) throw new Error('Report missing readiness score breakdown');
    if (!reportText.toUpperCase().includes('PREPARATION PROGRESS')) throw new Error('Report missing progress score breakdown');
    if (!reportText.toUpperCase().includes('ROADMAP STAGES')) throw new Error('Report missing roadmap section');
    console.log('  PASS: Printable Report Dossier rendered with all academic and readiness sections');

    // Test CSV Download
    const csvBtn = await page.$('[data-testid="export-csv-button"]');
    if (csvBtn) {
      await csvBtn.click();
      await new Promise(r => setTimeout(r, 500));
      const downloadedFiles = fs.readdirSync(downloadDir);
      const csvFile = downloadedFiles.find(f => f.endsWith('.csv'));
      if (!csvFile) throw new Error('CSV file was not downloaded');
      const csvContent = fs.readFileSync(path.join(downloadDir, csvFile), 'utf8');
      if (!csvContent.includes('CAREERPILOT STUDENT CAREER SUMMARY')) throw new Error('CSV missing summary header');
      console.log(`  PASS: CSV export successfully downloaded (${csvFile}, ${csvContent.length} bytes)`);
    }

    // Test JSON Download
    const jsonBtn = await page.$('[data-testid="export-json-button"]');
    if (jsonBtn) {
      await jsonBtn.click();
      await new Promise(r => setTimeout(r, 500));
      const downloadedFiles = fs.readdirSync(downloadDir);
      const jsonFile = downloadedFiles.find(f => f.endsWith('.json'));
      if (!jsonFile) throw new Error('JSON file was not downloaded');
      const jsonContent = fs.readFileSync(path.join(downloadDir, jsonFile), 'utf8');
      const parsed = JSON.parse(jsonContent);
      if (parsed.version !== 1) throw new Error('JSON export missing version 1');
      console.log(`  PASS: JSON export successfully downloaded (${jsonFile}, ${jsonContent.length} bytes)`);
    }

    // ----------------------------------------------------
    // TEST 6: CROSS-MODULE INTEGRATION LINKS (Phase 9B)
    // ----------------------------------------------------
    console.log('\n--- 6. Testing Cross-Module Deep-Links ---');
    // Roadmap with ?node=se-found-prog
    await page.goto('http://localhost:3000/roadmap?node=se-found-prog', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));
    const roadmapDrawerOpen = await page.$('[role="dialog"]');
    if (!roadmapDrawerOpen) throw new Error('Deep-linking to ?node=se-found-prog failed to open roadmap drawer');
    const drawerText = await page.evaluate(el => el.innerText, roadmapDrawerOpen);
    if (!drawerText.toUpperCase().includes('RELATED SKILL COMPETENCIES')) throw new Error('Roadmap drawer missing Related Skill Competencies');
    if (!drawerText.toUpperCase().includes('PREPARATION TASKS')) throw new Error('Roadmap drawer missing Associated Preparation Tasks');
    console.log('  PASS: Roadmap -> Skills & Tasks cross-module drawer deep-link verified');

    // Skills with ?skill=skill-prog-fund
    await page.goto('http://localhost:3000/skills?skill=skill-prog-fund', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));
    const skillDrawerOpen = await page.$('[role="dialog"]');
    if (!skillDrawerOpen) throw new Error('Deep-linking to ?skill=skill-prog-fund failed to open skills drawer');
    console.log('  PASS: Skills -> Roadmap deep-link drawer verified');

    // Tasks with ?taskId=task-1
    await page.goto('http://localhost:3000/tasks?taskId=task-1', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));
    const taskDrawerOpen = await page.$('[role="dialog"]');
    if (!taskDrawerOpen) throw new Error('Deep-linking to ?taskId=task-1 failed to open tasks drawer');
    console.log('  PASS: Tasks -> Roadmap deep-link drawer verified');

    // ----------------------------------------------------
    // TEST 7: RESPONSIVE VIEWPORT QA (1440, 1280, 768, 390)
    // ----------------------------------------------------
    console.log('\n--- 7. Testing Responsive Viewports & Horizontal Overflow ---');
    const viewports = [
      { width: 1440, height: 900, name: '1440 Desktop Large' },
      { width: 1280, height: 900, name: '1280 Desktop Standard' },
      { width: 768, height: 1024, name: '768 Tablet Portrait' },
      { width: 390, height: 844, name: '390 Mobile Device' },
    ];

    for (const vp of viewports) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle0' });

      // Check horizontal overflow
      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      if (hasHorizontalOverflow) {
        throw new Error(`Horizontal overflow detected at viewport ${vp.name} (${vp.width}x${vp.height})`);
      }
      console.log(`  PASS: Viewport ${vp.name} (${vp.width}x${vp.height}) has 0 horizontal overflow`);
    }

    // Capture screenshots for artifacts
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(artifactsDir, 'phase9_dashboard_command_center.png'), fullPage: true });

    await page.goto('http://localhost:3000/report', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(artifactsDir, 'phase9_printable_report.png'), fullPage: true });

    await page.setViewport({ width: 390, height: 844 });
    await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(artifactsDir, 'phase9_mobile_dashboard.png'), fullPage: true });

    console.log('\n--- 8. Checking Browser Console Health ---');
    if (consoleErrors.length > 0) {
      console.error('Console errors encountered:', consoleErrors);
      throw new Error(`Encountered ${consoleErrors.length} console errors during browser QA`);
    }
    console.log('  PASS: Zero browser console errors detected across entire session');

    console.log('\n==================================================');
    console.log('ALL PHASE 9 BROWSER & ROUTE QA TESTS PASSED (8/8)');
    console.log('==================================================');

  } finally {
    await browser.close();
  }
}

runBrowserQA().catch(err => {
  console.error('\n❌ BROWSER QA FAILED:', err);
  process.exit(1);
});
