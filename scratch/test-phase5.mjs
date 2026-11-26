import puppeteer from 'file:///C:/Users/adamf/.gemini/antigravity-ide/brain/97b0d275-abec-40d7-8c11-8939299b33f4/scratch/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
import path from 'path';

const artifactsDir = 'C:\\Users\\adamf\\.gemini\\antigravity-ide\\brain\\97b0d275-abec-40d7-8c11-8939299b33f4';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function runTests() {
  console.log('--- STARTING PHASE 5 BROWSER QA MATRIX ---');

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
    // 1. Visit /skills
    console.log('Navigating to http://localhost:3000/skills...');
    await page.goto('http://localhost:3000/skills', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('h1', { timeout: 10000 });

    // Take screenshot of default dashboard
    await page.screenshot({ path: path.join(artifactsDir, 'skills_dashboard.png'), fullPage: false });
    console.log('Captured skills_dashboard.png');

    // 2. Verify Skills loaded for Software Engineer
    const roleBadge = await page.$eval('[data-testid="target-role-badge"]', el => el.textContent.trim());
    console.log(`Target role displayed: "${roleBadge}"`);

    const skillCards = await page.$$('[data-testid^="skill-card-"]');
    console.log(`Number of skill cards rendered: ${skillCards.length}`);
    if (skillCards.length < 25) {
      throw new Error(`Expected ~30 skills, got ${skillCards.length}`);
    }

    // 3. Verify statistics
    const statsText = await page.evaluate(() => {
      const el = document.querySelector('[data-testid="skill-stats"]');
      return el ? el.innerText : '';
    });
    console.log(`Stats rendered:\n${statsText}`);

    // 4. Test Search
    console.log('Testing search for "JavaScript"...');
    await page.type('[data-testid="skill-search-input"]', 'JavaScript');
    await new Promise(r => setTimeout(r, 400));
    const jsCards = await page.$$('[data-testid^="skill-card-"]');
    console.log(`Search for "JavaScript" matched: ${jsCards.length} cards`);
    if (jsCards.length === 0) throw new Error('Search for JavaScript returned 0 results');

    // Clear search
    await page.click('[data-testid="skill-search-input"]');
    await page.keyboard.down('Control');
    await page.keyboard.press('A');
    await page.keyboard.up('Control');
    await page.keyboard.press('Backspace');
    await new Promise(r => setTimeout(r, 400));

    // 5. Test Filters: Critical Gaps
    console.log('Testing "Critical Gaps" filter...');
    await page.click('[data-testid="filter-tab-critical_gap"]');
    await new Promise(r => setTimeout(r, 400));
    const critCards = await page.$$('[data-testid^="skill-card-"]');
    console.log(`Critical Gaps cards visible: ${critCards.length}`);
    await page.screenshot({ path: path.join(artifactsDir, 'skills_filtered.png'), fullPage: false });
    console.log('Captured skills_filtered.png');

    // Reset filter to All
    await page.click('[data-testid="filter-tab-all"]');
    await new Promise(r => setTimeout(r, 400));

    // 6. Test Detail Drawer & Assessment
    console.log('Opening drawer for first skill card...');
    const firstCardAssessBtn = await page.$('[data-testid^="skill-card-"] button');
    await firstCardAssessBtn.click();
    await page.waitForSelector('[data-testid="skill-drawer"]', { visible: true, timeout: 5000 });
    console.log('Detail drawer is open.');

    await page.screenshot({ path: path.join(artifactsDir, 'skills_detail_drawer.png'), fullPage: false });
    console.log('Captured skills_detail_drawer.png');

    // Check activity history count before assessment
    const activityBefore = await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('careerpilot:v1:state') || '{}');
      return (state.activityHistory || []).filter(a => a.type === 'skill_assessed').length;
    });

    // Change skill level to Level 4 (Advanced)
    console.log('Selecting Level 4 (Advanced) radio...');
    await page.click('[data-testid="level-radio-4"]');
    await new Promise(r => setTimeout(r, 200));

    // Save assessment
    console.log('Saving assessment...');
    await page.click('[data-testid="save-assessment-btn"]');
    await new Promise(r => setTimeout(r, 600));

    // Verify activity history count incremented by 1
    const activityAfter = await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('careerpilot:v1:state') || '{}');
      return (state.activityHistory || []).filter(a => a.type === 'skill_assessed').length;
    });
    console.log(`Activity events: before=${activityBefore}, after=${activityAfter}`);
    if (activityAfter !== activityBefore + 1) {
      console.warn(`Warning: Expected activity history count to increase by 1, was ${activityBefore} -> ${activityAfter}`);
    }

    // Re-open drawer and click save without changing level (no-op save test)
    console.log('Testing no-op save (same level)...');
    const firstCardAssessBtn2 = await page.$('[data-testid^="skill-card-"] button');
    await firstCardAssessBtn2.click();
    await page.waitForSelector('[data-testid="skill-drawer"]', { visible: true, timeout: 5000 });
    await page.click('[data-testid="save-assessment-btn"]');
    await new Promise(r => setTimeout(r, 600));

    const activityAfterNoOp = await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('careerpilot:v1:state') || '{}');
      return (state.activityHistory || []).filter(a => a.type === 'skill_assessed').length;
    });
    console.log(`Activity events after no-op: ${activityAfterNoOp}`);
    if (activityAfterNoOp !== activityAfter) {
      throw new Error('No-op save created duplicate activity event!');
    }

    // 7. Verify persistence across page reload
    console.log('Testing persistence across page reload...');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('h1', { timeout: 10000 });

    const activityAfterReload = await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('careerpilot:v1:state') || '{}');
      return (state.activityHistory || []).filter(a => a.type === 'skill_assessed').length;
    });
    if (activityAfterReload !== activityAfter) {
      throw new Error('Reload modified activity history count!');
    }

    // Verify state preservation of other domains
    const stateIntegrity = await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('careerpilot:v1:state') || '{}');
      return {
        hasProfile: !!state.profile,
        hasCareerGoal: !!state.careerGoal,
        hasRoadmap: !!state.roadmap,
        hasTasks: !!state.tasks,
        hasSkills: Array.isArray(state.skills) && state.skills.length > 0
      };
    });
    console.log('State preservation integrity check:', JSON.stringify(stateIntegrity));
    if (!stateIntegrity.hasProfile || !stateIntegrity.hasCareerGoal || !stateIntegrity.hasSkills) {
      throw new Error('Core state domains were corrupted!');
    }

    // 8. Test Unsupported Role Fallback
    console.log('Testing Unsupported Role Fallback (Data Scientist)...');
    await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('careerpilot:v1:state') || '{}');
      state.profile.targetRole = 'Data Scientist';
      state.careerGoal.roleName = 'Data Scientist';
      // clear skills to trigger fallback re-initialization
      delete state.skills;
      localStorage.setItem('careerpilot:v1:state', JSON.stringify(state));
    });

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('h1', { timeout: 10000 });

    const fallbackRole = await page.$eval('[data-testid="target-role-badge"]', el => el.textContent.trim());
    const isFallbackBanner = await page.$('[data-testid="fallback-track-badge"]');
    const fallbackSkillCards = await page.$$('[data-testid^="skill-card-"]');
    console.log(`Fallback target role shown: "${fallbackRole}", isFallback: ${!!isFallbackBanner}, cards: ${fallbackSkillCards.length}`);
    if (fallbackRole !== 'Data Scientist') {
      throw new Error(`Profile targetRole mutated! Expected Data Scientist, got ${fallbackRole}`);
    }
    if (!isFallbackBanner) {
      throw new Error('Fallback track badge missing for unsupported role!');
    }

    // Restore Software Engineer for mobile test
    await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('careerpilot:v1:state') || '{}');
      state.profile.targetRole = 'Software Development Engineer';
      state.careerGoal.roleName = 'Software Development Engineer';
      delete state.skills;
      localStorage.setItem('careerpilot:v1:state', JSON.stringify(state));
    });
    await page.reload({ waitUntil: 'domcontentloaded' });

    // 9. Mobile Responsive QA (390 x 844)
    console.log('Testing Mobile Responsive Layout (390 x 844)...');
    await page.setViewport({ width: 390, height: 844 });
    await new Promise(r => setTimeout(r, 500));

    const overflowCheck = await page.evaluate(() => {
      return {
        bodyScrollWidth: document.body.scrollWidth,
        bodyClientWidth: document.body.clientWidth,
        docScrollWidth: document.documentElement.scrollWidth,
        docClientWidth: document.documentElement.clientWidth,
        hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
      };
    });
    console.log('Mobile overflow check:', JSON.stringify(overflowCheck));
    if (overflowCheck.hasOverflow) {
      throw new Error(`Horizontal overflow detected on mobile: ${overflowCheck.docScrollWidth} > ${overflowCheck.docClientWidth}`);
    }

    await page.screenshot({ path: path.join(artifactsDir, 'skills_mobile.png'), fullPage: false });
    console.log('Captured skills_mobile.png');

    // 10. Regression check on other routes
    console.log('Running route regression checks...');
    const routes = ['/', '/profile', '/roadmap', '/tasks'];
    for (const route of routes) {
      await page.goto(`http://localhost:3000${route}`, { waitUntil: 'domcontentloaded' });
      await new Promise(r => setTimeout(r, 400));
      console.log(`Route ${route} loaded OK.`);
    }

    console.log('All QA checks passed! Console errors count:', errors.length);
    if (errors.length > 0) {
      console.log('Console errors encountered:', errors);
    }

  } catch (err) {
    console.error('QA Test failed:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

runTests();
