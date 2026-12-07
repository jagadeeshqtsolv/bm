// Archived from tests/test.spec.ts (test case ad0b2442-72b2-4ec5-b531-3b492d90e844)
import { test, expect } from '@support/fixtures';

test('testcase', { tag: ["@P1","@case-ad0b2442-72b2-4ec5-b531-3b492d90e844","@req-123c434c-bedd-4e33-903d-7a1186ab7591"] }, async ({ page }) => {
  // Preconditions
  await useNoLogin(page);
  await test.step('Navigate to URL — ess.breezingminds.com', async () => {
    await page.goto('https://ess.breezingminds.com/');
  });
  await test.step('Log in as tester', async () => {
    await useLogin(page, "tester");
  });
});
