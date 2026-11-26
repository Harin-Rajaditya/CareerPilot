import puppeteer from 'file:///C:/Users/adamf/.gemini/antigravity-ide/brain/97b0d275-abec-40d7-8c11-8939299b33f4/scratch/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import path from 'path';
import fs from 'fs';

const artifactsDir = 'C:\\Users\\adamf\\.gemini\\antigravity-ide\\brain\\97b0d275-abec-40d7-8c11-8939299b33f4';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const downloadDir = path.resolve('scratch', 'test-downloads');

async function runBrowserQA() {
  console.log('--- STARTING PHASE 8 BROWSER QA & REGRESSION ---');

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

  // Enable CDP downloads to downloadDir
  const client = await page.target().createCDPSession();
  await client.send('Page.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: downloadDir,
  });

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      const text = msg.text();
      // Ignore favicon or non-critical 404s if any
      if (!text.includes('favicon.ico')) {
        errors.push(`Console Error: ${text}`);
      }
    }
  });
  page.on('pageerror', err => {
    errors.push(`Page Error: ${err.message}`);
  });

  try {
    // Step 1: Seed realistic test state into LocalStorage
    console.log('1. Seeding realistic student state into LocalStorage...');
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
          { skillId: 'se-lang-cpp', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'se-dsa-arr', currentLevel: 4, isSelfAssessed: true, lastAssessedAt: nowIso },
          { skillId: 'se-cs-db', currentLevel: 3, isSelfAssessed: true, lastAssessedAt: nowIso },
        ],
        roadmap: {
          templateId: 'software-engineer',
          roleId: 'software-engineer',
          roleName: 'Software Development Engineer (SDE)',
          completedNodeIds: [
            'se-found-prog',
            'se-found-vars',
            'se-found-ctrl',
            'se-found-funcs',
            'se-found-oop',
            'se-found-git', // Stage 1 complete!
            'se-cs-os-fund',
            'se-cs-dbms-sql',
            'se-cs-net-fund',
            'se-cs-arch-fund', // 10 nodes completed!
          ],
          inProgressNodeIds: ['se-dsa-arr-intro'],
          startedAt: {},
          completedAt: {},
        },
        tasks: [
          {
            id: 't-1',
            title: 'Two Sum Problem',
            category: 'DSA',
            priority: 'high',
            status: 'completed',
            estimatedMinutes: 45,
            completedAt: nowIso,
            createdAt: nowIso,
          },
          {
            id: 't-2',
            title: 'Reverse Linked List',
            category: 'DSA',
            priority: 'high',
            status: 'completed',
            estimatedMinutes: 30,
            completedAt: nowIso,
            createdAt: nowIso,
          },
          {
            id: 't-3',
            title: 'SQL Join Queries',
            category: 'Core CS',
            priority: 'medium',
            status: 'pending',
            estimatedMinutes: 40,
            createdAt: nowIso,
          },
        ],
        activityHistory: [
          {
            id: 'act-1',
            type: 'roadmap_node_completed',
            title: 'Completed Programming Fundamentals',
            timestamp: nowIso,
            createdAt: nowIso,
          },
          {
            id: 'act-2',
            type: 'task_completed',
            title: 'Completed Two Sum Problem',
            timestamp: nowIso,
            createdAt: nowIso,
          },
        ],
        progressSnapshots: [],
        achievements: [],
        preferences: {
          theme: 'light',
          emailReminders: false,
          weeklyDigest: true,
        },
        updatedAt: nowIso,
      };

      localStorage.setItem('careerpilot:v1:state', JSON.stringify(testState));
    });

    console.log('2. Navigating to /achievements on desktop (1280x900)...');
    const response = await page.goto('http://localhost:3000/achievements', {
      waitUntil: 'networkidle0',
    });
    console.log(`Achievements route response: HTTP ${response.status()}`);
    if (response.status() !== 200) throw new Error('/achievements did not return HTTP 200');

    // Step 2: Verify Header, Stats, and Grid UI
    await page.waitForSelector('[data-testid="achievement-header"]', { timeout: 5000 });
    console.log('Found AchievementHeader element.');

    const statsText = await page.evaluate(() => {
      const total = document.querySelector('[data-testid="stat-total"]')?.textContent;
      const earned = document.querySelector('[data-testid="stat-earned"]')?.textContent;
      const remaining = document.querySelector('[data-testid="stat-remaining"]')?.textContent;
      return { total, earned, remaining };
    });
    console.log(`Stats verified: Total=${statsText.total}, Earned=${statsText.earned}, Remaining=${statsText.remaining}`);
    if (statsText.total !== '23') throw new Error(`Expected 23 total achievements, got ${statsText.total}`);

    // Verify Latest Achievement card rendered
    const hasLatest = await page.evaluate(() => {
      return Boolean(document.querySelector('[data-testid="latest-achievement-card"]'));
    });
    console.log(`Latest achievement card rendered: ${hasLatest}`);
    if (!hasLatest) throw new Error('Expected LatestAchievement card to be rendered');

    // Step 3: Test Interactive Filters
    console.log('3. Testing filter interactions...');
    // Click "Earned" filter
    await page.click('[data-testid="filter-status-earned"]');
    await new Promise(r => setTimeout(r, 200));
    const earnedCardsCount = await page.evaluate(() => {
      return document.querySelectorAll('[data-testid="achievement-grid"] > div').length;
    });
    console.log(`Filtered Earned cards visible: ${earnedCardsCount}`);
    if (earnedCardsCount < 1) throw new Error('Expected earned cards to be visible');

    // Click "Locked" filter
    await page.click('[data-testid="filter-status-locked"]');
    await new Promise(r => setTimeout(r, 200));
    const lockedCardsCount = await page.evaluate(() => {
      return document.querySelectorAll('[data-testid="achievement-grid"] > div').length;
    });
    console.log(`Filtered Locked cards visible: ${lockedCardsCount}`);
    if (lockedCardsCount < 1) throw new Error('Expected locked cards to be visible');

    // Reset to "All"
    await page.click('[data-testid="filter-status-all"]');
    await new Promise(r => setTimeout(r, 200));
    const allCardsCount = await page.evaluate(() => {
      return document.querySelectorAll('[data-testid="achievement-grid"] > div').length;
    });
    console.log(`All cards visible: ${allCardsCount}`);
    if (allCardsCount !== 23) throw new Error(`Expected 23 cards visible under 'All', got ${allCardsCount}`);

    // Test Category filter dropdown
    await page.select('[data-testid="filter-category-select"]', 'roadmap');
    await new Promise(r => setTimeout(r, 200));
    const roadmapCardsCount = await page.evaluate(() => {
      return document.querySelectorAll('[data-testid="achievement-grid"] > div').length;
    });
    console.log(`Roadmap category cards visible: ${roadmapCardsCount}`);
    if (roadmapCardsCount !== 5) throw new Error(`Expected 5 roadmap cards, got ${roadmapCardsCount}`);

    // Reset Category to "all"
    await page.select('[data-testid="filter-category-select"]', 'all');
    await new Promise(r => setTimeout(r, 200));

    // Step 4: Test JSON Data Export Action & Browser Download
    console.log('4. Testing JSON export action & browser download verification...');

    // 4.1 Record state before export to verify state is not mutated by export
    const stateBeforeExport = await page.evaluate(() => {
      return localStorage.getItem('careerpilot:v1:state');
    });

    // 4.2 Locate Export JSON button and click it
    const exportBtn = await page.$('[data-testid="export-json-button"]');
    if (!exportBtn) throw new Error('Export JSON button [data-testid="export-json-button"] not found');
    console.log('Found Export JSON button. Triggering click...');
    await exportBtn.click();

    // 4.3 Wait for browser download to complete in downloadDir
    console.log('Waiting for browser file download to finish in downloadDir...');
    let downloadedFile = null;
    const maxWaitMs = 6000;
    const startWait = Date.now();

    while (Date.now() - startWait < maxWaitMs) {
      if (fs.existsSync(downloadDir)) {
        const files = fs.readdirSync(downloadDir);
        const finished = files.filter(f => !f.endsWith('.crdownload') && f.endsWith('.json'));
        if (finished.length > 0) {
          downloadedFile = finished[0];
          break;
        }
      }
      await new Promise(r => setTimeout(r, 100));
    }

    if (!downloadedFile) {
      throw new Error('Browser download did NOT occur within 6000ms timeout');
    }
    console.log(`Download captured: ${downloadedFile}`);

    // 4.4 Verify filename follows: careerpilot-data-YYYY-MM-DD.json
    const filenameRegex = /^careerpilot-data-\d{4}-\d{2}-\d{2}\.json$/;
    if (!filenameRegex.test(downloadedFile)) {
      throw new Error(`Downloaded filename '${downloadedFile}' does not match careerpilot-data-YYYY-MM-DD.json`);
    }
    console.log(`Filename pattern VERIFIED: ${downloadedFile} matches careerpilot-data-YYYY-MM-DD.json`);

    // 4.5 Parse downloaded JSON
    const downloadedFilePath = path.join(downloadDir, downloadedFile);
    const downloadedContent = fs.readFileSync(downloadedFilePath, 'utf-8');
    let parsedExport = null;
    try {
      parsedExport = JSON.parse(downloadedContent);
    } catch (parseErr) {
      throw new Error(`Failed to parse downloaded JSON: ${parseErr.message}`);
    }
    console.log('Downloaded file successfully parsed as valid JSON.');

    // 4.6 Verify required 11 fields exist:
    const requiredSchemaFields = [
      'profile',
      'careerGoal',
      'onboardingProfile',
      'roadmap',
      'tasks',
      'skills',
      'activityHistory',
      'progressSnapshots',
      'achievements',
      'preferences',
      'updatedAt'
    ];

    for (const field of requiredSchemaFields) {
      if (!(field in parsedExport)) {
        throw new Error(`Missing required field in exported JSON: '${field}'`);
      }
    }
    console.log(`All 11 required fields verified present in exported JSON: [${requiredSchemaFields.join(', ')}]`);

    // 4.7 Verify exported achievement records are valid
    if (!Array.isArray(parsedExport.achievements)) {
      throw new Error('Exported achievements property is not an Array');
    }
    for (const rec of parsedExport.achievements) {
      if (!rec || typeof rec.achievementId !== 'string' || typeof rec.earnedAt !== 'string') {
        throw new Error(`Invalid AchievementRecord in exported state: ${JSON.stringify(rec)}`);
      }
    }
    console.log(`Exported achievements verified: ${parsedExport.achievements.length} valid canonical AchievementRecord items`);

    // 4.8 Verify application state was not mutated by export
    const stateAfterExport = await page.evaluate(() => {
      return localStorage.getItem('careerpilot:v1:state');
    });

    if (stateBeforeExport !== stateAfterExport) {
      throw new Error('Application state was mutated by export action!');
    }
    console.log('Verified: Application LocalStorage state was completely unmutated by export.');

    // Capture desktop screenshot
    await page.screenshot({
      path: path.join(artifactsDir, 'phase8_achievements_desktop.png'),
      fullPage: false,
    });
    console.log('Captured phase8_achievements_desktop.png');

    // Step 5: Test Reload & Idempotence
    console.log('5. Testing refresh idempotence...');
    const stateBeforeReload = await page.evaluate(() => {
      const raw = localStorage.getItem('careerpilot:v1:state');
      const state = JSON.parse(raw);
      return {
        achievementsCount: state.achievements ? state.achievements.length : 0,
        activityCount: state.activityHistory ? state.activityHistory.length : 0,
      };
    });

    await page.reload({ waitUntil: 'networkidle0' });

    const stateAfterReload = await page.evaluate(() => {
      const raw = localStorage.getItem('careerpilot:v1:state');
      const state = JSON.parse(raw);
      return {
        achievementsCount: state.achievements ? state.achievements.length : 0,
        activityCount: state.activityHistory ? state.activityHistory.length : 0,
      };
    });

    console.log(`Achievements count: before=${stateBeforeReload.achievementsCount}, after=${stateAfterReload.achievementsCount}`);
    console.log(`Activity events count: before=${stateBeforeReload.activityCount}, after=${stateAfterReload.activityCount}`);

    if (stateBeforeReload.achievementsCount !== stateAfterReload.achievementsCount) {
      throw new Error('Duplicate achievements created on reload!');
    }
    if (stateBeforeReload.activityCount !== stateAfterReload.activityCount) {
      throw new Error('Duplicate activity events created on reload!');
    }
    console.log('Reload idempotence verified: 0 duplicates created!');

    // Step 6: Mobile Viewport QA (390x844)
    console.log('6. Testing mobile viewport (390x844)...');
    await page.setViewport({ width: 390, height: 844 });
    await new Promise(r => setTimeout(r, 400));

    // Check horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    console.log(`Horizontal overflow on mobile 390x844: ${overflow ? 'FAIL' : 'PASS (Zero overflow)'}`);
    if (overflow) throw new Error('Horizontal overflow detected on mobile!');

    await page.screenshot({
      path: path.join(artifactsDir, 'phase8_achievements_mobile.png'),
      fullPage: false,
    });
    console.log('Captured phase8_achievements_mobile.png');

    // Step 7: Route Regression Across Entire Application
    const routes = [
      '/',
      '/onboarding',
      '/profile',
      '/roadmap',
      '/tasks',
      '/skills',
      '/readiness',
      '/progress',
      '/achievements',
      '/dashboard',
    ];

    console.log('7. Running full application route regression...');
    for (const route of routes) {
      const url = `http://localhost:3000${route}`;
      const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
      const status = res ? res.status() : 0;
      console.log(`  Route ${route.padEnd(16)} -> HTTP ${status}`);
      if (status !== 200) throw new Error(`Route ${route} returned HTTP ${status}`);
    }

    if (errors.length > 0) {
      console.warn('Console warnings/errors encountered:');
      for (const err of errors) console.warn('  ' + err);
      throw new Error('Console errors were logged during browser QA');
    } else {
      console.log('Browser console completely clean (0 errors)!');
    }

    console.log('\n==================================================');
    console.log('ALL PHASE 8 BROWSER QA & REGRESSION CHECKS PASSED!');
    console.log('==================================================\n');

  } catch (err) {
    console.error('QA FAILED:', err);
    try {
      await page.screenshot({ path: path.join(artifactsDir, 'phase8_qa_failure.png') });
      console.log('Saved phase8_qa_failure.png');
    } catch (_) {}
    process.exit(1);
  } finally {
    await browser.close();
  }
}

runBrowserQA();
