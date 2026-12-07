// Archived from tests/test.spec.ts (test case e6b56ebc-dd5d-4faa-9028-d62d285d275a)
import { test, expect } from '@support/fixtures';

test('login with sso', { tag: ["@P1","@case-e6b56ebc-dd5d-4faa-9028-d62d285d275a","@req-123c434c-bedd-4e33-903d-7a1186ab7591"] }, async ({ page, inventoryPage }) => {
  await test.step('Click — test', async () => {
    await inventoryPage.clickHeaderContainer();
  });
});
