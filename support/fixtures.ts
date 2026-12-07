import { test as base, expect } from "@playwright/test";
import { InventoryPage } from "../pageobjects/InventoryPage";

type AppFixtures = {
  inventoryPage: InventoryPage;
};

export const test = base.extend<AppFixtures>({
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };
