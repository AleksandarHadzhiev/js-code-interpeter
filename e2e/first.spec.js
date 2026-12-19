// @ts-check
import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
    await page.goto("http://127.0.0.1:3000/web_ide/editor/index.html");

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Online IDE/);
});
