// Archived from tests/test.spec.ts (test case 7c42b533-1e73-46f0-85a0-b24545bf7134)
import { test, expect } from '@support/fixtures';

test('manual login test case', { tag: ["@P1","@case-7c42b533-1e73-46f0-85a0-b24545bf7134","@req-123c434c-bedd-4e33-903d-7a1186ab7591"] }, async ({ page, inventoryPage }) => {
  await test.step('Click — test', async () => {
    await inventoryPage.clickAddToCartSauceLabsBoltTShirtSauceLabsBackpack();
  });
});
