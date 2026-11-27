import puppeteer from 'file:///C:/Users/adamf/.gemini/antigravity-ide/brain/97b0d275-abec-40d7-8c11-8939299b33f4/scratch/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import path from 'path';
import fs from 'fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const screenshotsDir = path.resolve('scratch');

async function runStage2BrowserQA() {
  console.log('====================================================');
  console.log('CAREERPILOT STAGE 2 CORRECTION BROWSER QA SUITE');
  console.log('====================================================');

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  const consoleWarnings = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on('console', msg => {
    const text = msg.text();
    if (msg.type() === 'error') {
      if (!text.includes('favicon.ico')) {
        consoleErrors.push(text);
      }
    } else if (msg.type() === 'warning') {
      consoleWarnings.push(text);
    }
  });

  page.on('pageerror', err => {
    pageErrors.push(err.message || String(err));
  });

  page.on('requestfailed', req => {
    const url = req.url();
    if (!url.includes('favicon.ico')) {
      failedRequests.push(`${req.method()} ${url} - ${req.failure()?.errorText || 'failed'}`);
    }
  });

  const baseUrl = 'http://localhost:3000';
  const delay = ms => new Promise(r => setTimeout(r, ms));
  let passedTests = 0;
  let totalTests = 0;

  function assert(condition, message) {
    totalTests++;
    if (condition) {
      passedTests++;
      console.log(`[PASS] ${message}`);
    } else {
      console.error(`[FAIL] ${message}`);
    }
  }

  try {
    // 1. Initial State Seeding in LocalStorage
    console.log('\n--- 1. Testing Direct Routes and LocalStorage ---');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle0' });

    // Seed test profile
    await page.evaluate(() => {
      const state = {
        version: 1,
        profile: {
          id: 'test-student-1',
          fullName: 'Alex Vance',
          email: 'alex.vance@example.edu',
          college: 'Tech University',
          degree: 'B.Tech',
          department: 'CSE',
          academicYear: 'Final Year',
          graduationYear: 2026,
          targetCareerPath: 'Software Engineering',
          targetRole: 'Software Development Engineer (SDE)',
          dailyTargetMinutes: 120,
          weeklyTargetMinutes: 600
        },
        careerGoal: {
          roleId: 'software-engineer',
          roleName: 'Software Development Engineer (SDE)',
          timelineMonths: 6,
          startDate: '2026-01-01',
          targetDate: '2026-07-01'
        },
        roadmap: {
          selectedTemplateId: 'software-engineer',
          activeStageId: 'stage-1-foundations',
          activeNodeId: 'se-found-prog',
          completedNodeIds: ['se-found-prog'],
          customNodes: []
        },
        tasks: [],
        skills: [],
        activityHistory: [],
        progressSnapshots: [],
        achievements: [],
        preferences: {
          theme: 'system',
          emailNotifications: true,
          weeklyReport: true
        },
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('careerpilot:v1:state', JSON.stringify(state));
    });

    await page.reload({ waitUntil: 'networkidle0' });

    // Verify LocalStorage survived reload
    const storedState = await page.evaluate(() => {
      const data = localStorage.getItem('careerpilot:v1:state');
      return data ? JSON.parse(data) : null;
    });
    assert(storedState && storedState.profile.fullName === 'Alex Vance', 'LocalStorage state loads and survives page reload');
    assert(storedState.version === 1, 'LocalStorage schema version remains 1');

    // 2. Direct Route Verification (all 11 user routes)
    const routes = [
      '/',
      '/onboarding',
      '/dashboard',
      '/roadmap',
      '/tasks',
      '/skills',
      '/readiness',
      '/progress',
      '/achievements',
      '/profile',
      '/report'
    ];

    for (const route of routes) {
      const res = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0' });
      assert(res.status() === 200 || res.status() === 304, `Route ${route} returned HTTP ${res.status()}`);
    }

    // 3. Desktop Navigation Inspection (1440 × 900)
    console.log('\n--- 2. Desktop Navigation Verification ---');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle0' });

    // Brand mark check
    const brandText = await page.$eval('header a[href="/dashboard"]', el => el.textContent.trim());
    assert(brandText.includes('C.') && brandText.includes('CareerPilot'), `Brand mark renders "C. CareerPilot" (${brandText})`);

    // Verify 7 primary navigation links exist
    const desktopLinks = await page.$$eval('header nav a', els => els.map(el => ({
      text: el.textContent.trim(),
      href: el.getAttribute('href')
    })));
    const primaryHrefs = ['/dashboard', '/roadmap', '/tasks', '/skills', '/readiness', '/progress', '/profile'];
    for (const href of primaryHrefs) {
      const exists = desktopLinks.some(l => l.href === href);
      assert(exists, `Desktop navbar contains link for ${href}`);
    }

    // Check active link on /dashboard
    const dashboardCurrent = await page.$eval('header nav a[href="/dashboard"]', el => el.getAttribute('aria-current'));
    assert(dashboardCurrent === 'page', 'Dashboard link has aria-current="page" when on /dashboard');

    // Verify Setup link is NOT in Desktop Navbar
    const desktopSetupLink = await page.$('header a[href="/onboarding"]');
    assert(desktopSetupLink === null, 'Desktop Navbar does NOT contain unrequested Setup link');

    // Navigate to /tasks via desktop navbar
    await page.click('header nav a[href="/tasks"]');
    await page.waitForFunction(() => window.location.pathname === '/tasks');
    await delay(200);
    const tasksCurrent = await page.$eval('header nav a[href="/tasks"]', el => el.getAttribute('aria-current'));
    assert(tasksCurrent === 'page', 'Tasks link receives aria-current="page" after navigation');

    // Progress dropdown inspection
    const progressSummary = await page.$('header nav details summary');
    assert(progressSummary !== null, 'Progress dropdown <details><summary> exists adjacent to Progress link');

    // Open progress dropdown
    await progressSummary.click();
    const dropdownAchievements = await page.$('header nav details a[href="/achievements"]');
    assert(dropdownAchievements !== null, 'Progress dropdown exposes Achievements link');

    // Navigate to /achievements
    await dropdownAchievements.click();
    await page.waitForFunction(() => window.location.pathname === '/achievements');
    await delay(200);
    assert(page.url().endsWith('/achievements'), 'Navigated to /achievements successfully');

    // In /achievements, Progress link should receive active parent styling
    const progressActiveParent = await page.$eval('header nav a[href="/progress"]', el => el.className.includes('border-ink-primary'));
    assert(progressActiveParent, 'Progress link receives active parent border on /achievements');

    // Capture screenshots
    await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(screenshotsDir, 'stage2-desktop-1440.png') });
    console.log('[CAPTURED] stage2-desktop-1440.png');

    await page.setViewport({ width: 1280, height: 900 });
    await page.screenshot({ path: path.join(screenshotsDir, 'stage2-desktop-1280.png') });
    console.log('[CAPTURED] stage2-desktop-1280.png');

    await page.setViewport({ width: 768, height: 1024 });
    const tabletNavDisplay = await page.$eval('header nav', el => window.getComputedStyle(el).display);
    assert(tabletNavDisplay !== 'none', 'Desktop navigation is visible at 768px tablet (md:flex)');
    await page.screenshot({ path: path.join(screenshotsDir, 'stage2-tablet-768.png') });
    console.log('[CAPTURED] stage2-tablet-768.png');

    // 4. Mobile Sheet Verification (390 × 844) & (360 × 800)
    console.log('\n--- 3. Mobile Navigation Sheet & Focus Containment Verification ---');
    const mobileViewports = [
      { width: 390, height: 844, name: '390x844 Mobile' },
      { width: 360, height: 800, name: '360x800 Mobile' }
    ];

    for (const mvp of mobileViewports) {
      console.log(`\nTesting Mobile Viewport: ${mvp.name}`);
      await page.setViewport({ width: mvp.width, height: mvp.height });
      await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle0' });

      // Check desktop links are hidden on mobile
      const desktopNavVisible = await page.$eval('header nav', el => window.getComputedStyle(el).display);
      assert(desktopNavVisible === 'none', `Desktop navigation is hidden at ${mvp.name}`);

      // Check mobile hamburger trigger is visible and >= 44px
      const trigger = await page.$('button[aria-label="Open navigation menu"]');
      assert(trigger !== null, `Mobile menu trigger exists at ${mvp.name}`);
      const triggerBox = await trigger.boundingBox();
      assert(triggerBox.width >= 44 && triggerBox.height >= 44, `Trigger touch target >= 44px at ${mvp.name} (${Math.round(triggerBox.width)}x${Math.round(triggerBox.height)}px)`);

      // Open Mobile Sheet
      await trigger.focus();
      await trigger.click();
      await delay(300);

      const dialogOpen = await page.$eval('dialog[aria-labelledby="mobile-nav-title"]', el => el.open);
      assert(dialogOpen === true, `Mobile Sheet native <dialog> is open with showModal() at ${mvp.name}`);

      // 1. Initial focus inside the open dialog
      const initialFocusInDialog = await page.evaluate(() => {
        const dialog = document.querySelector('dialog[aria-labelledby="mobile-nav-title"]');
        return dialog && dialog.contains(document.activeElement);
      });
      assert(initialFocusInDialog, `Initial focus is inside open dialog at ${mvp.name}`);

      const initialActiveLabel = await page.evaluate(() => {
        const el = document.activeElement;
        return el ? (el.getAttribute('aria-label') || el.textContent.trim()) : 'none';
      });
      assert(initialActiveLabel === 'Close navigation menu', `Initial focus is on Close button at ${mvp.name}`);

      // Check body scroll lock
      let bodyOverflow = await page.evaluate(() => document.body.style.overflow);
      assert(bodyOverflow === 'hidden', `Body scroll is locked (overflow: hidden) when open at ${mvp.name}`);

      // Verify NO Setup / Reconfigure Goal link in mobile sheet
      const mobileSetupLink = await page.$('dialog a[href="/onboarding"]');
      assert(mobileSetupLink === null, `Mobile Sheet does NOT contain unrequested Setup link at ${mvp.name}`);

      // Query all focusable items inside dialog
      const focusableCount = await page.evaluate(() => {
        const dialog = document.querySelector('dialog[aria-labelledby="mobile-nav-title"]');
        const selector = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const els = Array.from(dialog.querySelectorAll(selector)).filter(el => !el.hasAttribute('disabled') && el.offsetParent !== null);
        return els.length;
      });
      console.log(`Found ${focusableCount} focusable elements in dialog at ${mvp.name}`);

      // 2. Tab cycling test: Press Tab across ALL elements and ensure it NEVER leaves dialog
      let escapedDialog = false;
      for (let i = 0; i < focusableCount + 4; i++) {
        await page.keyboard.press('Tab');
        const inDialog = await page.evaluate(() => {
          const dialog = document.querySelector('dialog[aria-labelledby="mobile-nav-title"]');
          return dialog && dialog.contains(document.activeElement);
        });
        if (!inDialog) {
          escapedDialog = true;
          break;
        }
      }
      assert(!escapedDialog, `Repeated Tab presses never move focus outside the dialog at ${mvp.name}`);

      // 3. Tab from final focusable item wraps to the first
      // Focus the last element directly
      await page.evaluate(() => {
        const dialog = document.querySelector('dialog[aria-labelledby="mobile-nav-title"]');
        const selector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const els = Array.from(dialog.querySelectorAll(selector)).filter(el => !el.hasAttribute('disabled') && el.offsetParent !== null);
        els[els.length - 1].focus();
      });
      await page.keyboard.press('Tab');
      const activeAfterFinalTab = await page.evaluate(() => {
        const el = document.activeElement;
        return el ? (el.getAttribute('aria-label') || el.textContent.trim()) : 'none';
      });
      assert(activeAfterFinalTab === 'Close navigation menu', `Tab from final focusable item wraps to first item (Close button) at ${mvp.name}`);

      // 4. Shift+Tab from the first item wraps to the final
      await page.evaluate(() => {
        const dialog = document.querySelector('dialog[aria-labelledby="mobile-nav-title"]');
        const selector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const els = Array.from(dialog.querySelectorAll(selector)).filter(el => !el.hasAttribute('disabled') && el.offsetParent !== null);
        els[0].focus();
      });
      await page.keyboard.down('Shift');
      await page.keyboard.press('Tab');
      await page.keyboard.up('Shift');
      const activeAfterShiftTab = await page.evaluate(() => {
        const el = document.activeElement;
        return el ? (el.getAttribute('href') || el.textContent.trim()) : 'none';
      });
      assert(activeAfterShiftTab === '/profile', `Shift+Tab from first item wraps to final item (/profile) at ${mvp.name}`);

      // 5. Test Escape dismissal
      await page.keyboard.press('Escape');
      await delay(300);
      let dialogOpenState = await page.$eval('dialog[aria-labelledby="mobile-nav-title"]', el => el.open);
      assert(dialogOpenState === false, `Escape closes the dialog at ${mvp.name}`);

      bodyOverflow = await page.evaluate(() => document.body.style.overflow);
      assert(bodyOverflow === '', `Body scroll lock released after Escape at ${mvp.name}`);

      // 8. Focus returns to the original menu trigger
      const activeAfterEscape = await page.evaluate(() => {
        const el = document.activeElement;
        return el ? el.getAttribute('aria-label') : 'none';
      });
      assert(activeAfterEscape === 'Open navigation menu', `Focus returns to original menu trigger after Escape at ${mvp.name}`);

      // 7. Test Close button dismissal
      await trigger.click();
      await delay(300);
      const closeBtn = await page.$('button[aria-label="Close navigation menu"]');
      await closeBtn.click();
      await delay(300);
      dialogOpenState = await page.$eval('dialog[aria-labelledby="mobile-nav-title"]', el => el.open);
      assert(dialogOpenState === false, `Close button dismissal closes the dialog at ${mvp.name}`);
      bodyOverflow = await page.evaluate(() => document.body.style.overflow);
      assert(bodyOverflow === '', `Body scroll lock released after Close button dismissal at ${mvp.name}`);

      // 6. Test Backdrop dismissal
      await trigger.click();
      await delay(300);
      // Click outside dialog on the left side of screen (e.g. at x: 20, y: 100)
      await page.mouse.click(20, 100);
      await delay(300);
      dialogOpenState = await page.$eval('dialog[aria-labelledby="mobile-nav-title"]', el => el.open);
      assert(dialogOpenState === false, `Backdrop dismissal closes the dialog at ${mvp.name}`);
      bodyOverflow = await page.evaluate(() => document.body.style.overflow);
      assert(bodyOverflow === '', `Body scroll lock released after Backdrop dismissal at ${mvp.name}`);
    }

    // Capture screenshots for mobile
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(screenshotsDir, 'stage2-mobile-390-closed.png') });
    console.log('[CAPTURED] stage2-mobile-390-closed.png');

    const trigger390 = await page.$('button[aria-label="Open navigation menu"]');
    await trigger390.click();
    await delay(300);
    await page.screenshot({ path: path.join(screenshotsDir, 'stage2-mobile-390-open.png') });
    console.log('[CAPTURED] stage2-mobile-390-open.png');

    // 5. Responsive Overflow Checks across all 6 viewports
    console.log('\n--- 4. Horizontal Overflow Checks across Viewports ---');
    const viewports = [
      { width: 1440, height: 900, name: '1440 Desktop' },
      { width: 1280, height: 900, name: '1280 Desktop' },
      { width: 1024, height: 768, name: '1024 Desktop' },
      { width: 768, height: 1024, name: '768 Tablet' },
      { width: 390, height: 844, name: '390 Mobile' },
      { width: 360, height: 800, name: '360 Compact Mobile' }
    ];

    for (const vp of viewports) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle0' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      assert(!overflow, `No horizontal overflow at ${vp.name} (${vp.width}x${vp.height})`);
    }

    // 6. Navigation Font Size Check
    console.log('\n--- 5. Navigation Typography Check ---');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle0' });
    const navFontSize = await page.$eval('header nav a', el => window.getComputedStyle(el).fontSize);
    console.log(`Navigation link font size computed: ${navFontSize}`);
    assert(navFontSize === '14px', `Navigation links render at exactly 14px (actual: ${navFontSize})`);

    // 7. Error and Network Listeners Audit
    console.log('\n--- 6. Browser Error & Warning Audit ---');
    assert(consoleErrors.length === 0, `Zero browser console errors detected (count: ${consoleErrors.length})`);
    if (consoleErrors.length > 0) {
      console.error('Console errors:', consoleErrors);
    }
    console.log(`Console warnings detected: ${consoleWarnings.length}`);
    if (consoleWarnings.length > 0) {
      console.log('Console warnings list:', consoleWarnings);
    }
    assert(pageErrors.length === 0, `Zero unhandled page errors detected (count: ${pageErrors.length})`);
    if (pageErrors.length > 0) {
      console.error('Page errors:', pageErrors);
    }
    assert(failedRequests.length === 0, `Zero failed network requests detected (count: ${failedRequests.length})`);
    if (failedRequests.length > 0) {
      console.error('Failed network requests:', failedRequests);
    }

  } catch (err) {
    console.error('Test execution error:', err);
  } finally {
    await browser.close();
  }

  console.log('\n====================================================');
  console.log(`BROWSER QA COMPLETE: ${passedTests} / ${totalTests} PASSED`);
  console.log('====================================================');

  if (passedTests === totalTests && passedTests > 0) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

runStage2BrowserQA();
