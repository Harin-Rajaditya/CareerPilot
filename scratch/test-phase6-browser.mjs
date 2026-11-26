import puppeteer from 'file:///C:/Users/adamf/.gemini/antigravity-ide/brain/97b0d275-abec-40d7-8c11-8939299b33f4/scratch/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import path from 'path';

const artifactsDir = 'C:\\Users\\adamf\\.gemini\\antigravity-ide\\brain\\97b0d275-abec-40d7-8c11-8939299b33f4';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function runBrowserQA() {
  console.log('--- STARTING PHASE 6 BROWSER QA & REGRESSION ---');

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(`Console Error: ${msg.text()}`);
    }
  });
  page.on('pageerror', err => {
    errors.push(`Page Error: ${err.message}`);
  });

  try {
    // Step 1: Seed realistic test state into LocalStorage
    console.log('Seeding student test state into LocalStorage...');
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    
    await page.evaluate(() => {
      const nowIso = new Date().toISOString();
      const testState = {
        version: 1,
        profile: {
          fullName: 'Arjun Mehta',
          email: 'arjun@apex.edu',
          college: 'Apex Institute of Technology',
          degree: 'B.Tech',
          branch: 'Computer Science & Engineering',
          graduationYear: 2026,
          targetRole: 'Software Development Engineer (SDE)',
          careerPath: 'tech',
          placementTimeline: '2026-06',
          dailyTargetHours: 3,
          weeklyTargetHours: 20,
          preparationStage: 'Early Preparation',
          createdAt: nowIso,
          updatedAt: nowIso,
        },
        careerGoal: {
          careerPath: 'tech',
          targetRole: 'Software Development Engineer (SDE)',
          roleId: 'software-engineer',
          roleName: 'Software Development Engineer (SDE)',
          placementTimeline: '2026-06',
          dailyTargetHours: 3,
          weeklyTargetHours: 20,
        },
        skills: [
          // Technical Skills
          { skillId: 'skill-prog-fund', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-oop', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-problem-solving', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-dsa-core', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-algo-patterns', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-complexity', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-competitive', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-dbms', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-os', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-cn', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-arch', currentLevel: 2, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-web-fund', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-frontend', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-backend', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-fullstack-arch', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-sql', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-nosql', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-git', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-testing', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-linux', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-cloud', currentLevel: 2, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-fullstack-project', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-eng-practices', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-deployment', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          // Placement Skills
          { skillId: 'skill-aptitude', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-communication', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-resume', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-tech-interview', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-behavioral', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'skill-company-research', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
        ],
        roadmap: {
          templateId: 'se-full-roadmap',
          completedNodeIds: [
            'se-found-prog', 'se-found-vars', 'se-found-control', 'se-found-funcs', 'se-found-oop',
            'se-cs-os', 'se-cs-dbms', 'se-cs-cn',
            'se-dsa-arr', 'se-dsa-ll', 'se-dsa-trees',
            'se-dev-git', 'se-dev-web', 'se-dev-react',
            'se-proj-crud', 'se-proj-fullstack',
            'se-prep-apt', 'se-prep-resume'
          ],
          inProgressNodeIds: ['se-prep-mock', 'se-dsa-dp'],
        },
        tasks: [
          {
            id: 't-1',
            title: 'Solve Graph Patterns',
            category: 'DSA',
            priority: 'high',
            status: 'completed',
            createdAt: nowIso,
            dueDate: nowIso,
            completedAt: nowIso,
          },
          {
            id: 't-2',
            title: 'Refactor Auth Microservice',
            category: 'Development',
            priority: 'medium',
            status: 'completed',
            createdAt: nowIso,
            dueDate: nowIso,
            completedAt: nowIso,
          },
          {
            id: 't-3',
            title: 'Conduct Peer Mock Interview',
            category: 'Interview',
            priority: 'high',
            status: 'completed',
            createdAt: nowIso,
            dueDate: nowIso,
            completedAt: nowIso,
          },
          {
            id: 't-4',
            title: 'Revise CS Fundamentals',
            category: 'Core CS',
            priority: 'low',
            status: 'pending',
            createdAt: nowIso,
          }
        ],
        activityHistory: [
          { id: 'act-1', type: 'task_completed', timestamp: nowIso },
          { id: 'act-2', type: 'skill_assessed', timestamp: new Date(Date.now() - 86400000).toISOString() },
          { id: 'act-3', type: 'roadmap_node_completed', timestamp: new Date(Date.now() - 2 * 86400000).toISOString() },
          { id: 'act-4', type: 'task_completed', timestamp: new Date(Date.now() - 3 * 86400000).toISOString() },
          { id: 'act-5', type: 'task_completed', timestamp: new Date(Date.now() - 4 * 86400000).toISOString() },
          { id: 'act-6', type: 'skill_assessed', timestamp: new Date(Date.now() - 5 * 86400000).toISOString() },
          { id: 'act-7', type: 'roadmap_node_completed', timestamp: new Date(Date.now() - 6 * 86400000).toISOString() },
        ],
        progressSnapshots: []
      };
      localStorage.setItem('careerpilot:v1:state', JSON.stringify(testState));
    });

    // Step 2: Navigate to /readiness
    console.log('Navigating to http://localhost:3000/readiness...');
    await page.goto('http://localhost:3000/readiness', { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-testid="readiness-hero"]', { timeout: 25000 });

    // Verify key elements
    const scoreText = await page.$eval('[data-testid="readiness-score-display"]', el => el.textContent.trim());
    const levelBadge = await page.$eval('[data-testid="readiness-level-badge"]', el => el.textContent.trim());
    const roleBadge = await page.$eval('[data-testid="target-role-badge"]', el => el.textContent.trim());

    console.log(`Score: ${scoreText} / 100`);
    console.log(`Level: ${levelBadge}`);
    console.log(`Target Role: ${roleBadge}`);

    // Verify 5 dimensions
    const dimensions = ['skills', 'roadmap', 'preparation', 'interview', 'consistency'];
    for (const dim of dimensions) {
      const exists = await page.$(`[data-testid="dimension-card-${dim}"]`);
      if (!exists) throw new Error(`Missing dimension card: ${dim}`);
    }
    console.log('All 5 dimension cards verified!');

    // Verify recommendations
    const recs = await page.$$('[data-testid^="recommendation-card-"]');
    console.log(`Recommendations rendered: ${recs.length} (Max 3)`);
    if (recs.length === 0 || recs.length > 3) throw new Error(`Expected 1-3 recommendations, got ${recs.length}`);

    // Verify interview ready gate
    const gateCard = await page.$('[data-testid="interview-ready-gate"]');
    if (!gateCard) throw new Error('Missing interview ready gate card');
    console.log('Interview ready gate card verified!');

    // Capture desktop screenshot
    await page.screenshot({ path: path.join(artifactsDir, 'phase6_readiness_desktop.png'), fullPage: true });
    console.log('Captured phase6_readiness_desktop.png');

    // Step 3: Verify LocalStorage Snapshot Idempotence
    const snapshotsCount1 = await page.evaluate(() => {
      const raw = localStorage.getItem('careerpilot:v1:state');
      const state = JSON.parse(raw);
      return state.progressSnapshots ? state.progressSnapshots.length : 0;
    });
    console.log(`Daily snapshots in storage after 1st load: ${snapshotsCount1}`);
    if (snapshotsCount1 < 1) throw new Error('Expected at least 1 readiness snapshot in LocalStorage');

    // Reload page
    await page.reload({ waitUntil: 'networkidle0' });
    const snapshotsCount2 = await page.evaluate(() => {
      const raw = localStorage.getItem('careerpilot:v1:state');
      const state = JSON.parse(raw);
      return state.progressSnapshots ? state.progressSnapshots.length : 0;
    });
    console.log(`Daily snapshots in storage after reload: ${snapshotsCount2}`);
    if (snapshotsCount2 !== snapshotsCount1) {
      throw new Error(`Duplicate snapshot created on reload! Before: ${snapshotsCount1}, After: ${snapshotsCount2}`);
    }
    console.log('Snapshot idempotence verified! No duplicate snapshots created.');

    // Step 4: Mobile Responsive QA (390x844)
    console.log('Testing mobile viewport 390x844...');
    await page.setViewport({ width: 390, height: 844 });
    await new Promise(r => setTimeout(r, 400));

    // Check horizontal scroll
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    console.log(`Horizontal overflow on mobile 390x844: ${overflow ? 'FAIL (Overflow detected)' : 'PASS (Zero overflow)'}`);
    if (overflow) throw new Error('Horizontal overflow detected on mobile!');

    await page.screenshot({ path: path.join(artifactsDir, 'phase6_readiness_mobile.png'), fullPage: false });
    console.log('Captured phase6_readiness_mobile.png');

    // Step 5: Regression Check across all routes
    const routes = [
      '/',
      '/onboarding',
      '/profile',
      '/roadmap',
      '/tasks',
      '/skills',
      '/readiness',
      '/dashboard',
    ];

    console.log('--- RUNNING FULL ROUTE REGRESSION ---');
    for (const route of routes) {
      const url = `http://localhost:3000${route}`;
      const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
      const status = response ? response.status() : 0;
      console.log(`Route ${route.padEnd(14)} -> HTTP ${status}`);
      if (status !== 200) throw new Error(`Route ${route} returned status ${status}`);
    }

    if (errors.length > 0) {
      console.warn('Console warnings/errors encountered:');
      for (const err of errors) console.warn('  ' + err);
    } else {
      console.log('Browser console completely clean (0 errors)!');
    }

    console.log('\n==================================================');
    console.log('ALL PHASE 6 BROWSER QA & REGRESSION CHECKS PASSED!');
    console.log('==================================================\n');

  } catch (err) {
    console.error('QA FAILED:', err);
    try {
      await page.screenshot({ path: path.join(artifactsDir, 'qa_failure.png') });
      console.log('Saved qa_failure.png');
    } catch (_) {}
    console.log('Errors caught on page:');
    for (const e of errors) console.error('  ' + e);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

runBrowserQA();
