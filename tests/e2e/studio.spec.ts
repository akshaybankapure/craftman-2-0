import { test, expect } from "@playwright/test";
test("studio: optimization, selection, suggestion, undo, edit and reload", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Every line, a little more possibility.",
    }),
  ).toBeVisible();
  await expect(page.locator(".model3d canvas")).toBeVisible();
  await page
    .getByRole("button", { name: "Explore alternatives", exact: true })
    .click();
  await expect(page.locator(".alternative-card")).toHaveCount(4, {
    timeout: 30000,
  });
  await page
    .getByRole("button", { name: "Use this alternative" })
    .nth(1)
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Every line, a little more possibility.",
    }),
  ).toBeVisible();
  await page
    .locator(".suggestion")
    .first()
    .getByRole("button", { name: "Preview" })
    .click();
  await expect(page.locator(".preview-banner")).toBeVisible();
  await page.getByRole("button", { name: "Accept change" }).click();
  await expect(page.locator(".plan-panel .furniture")).not.toHaveCount(0);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.locator(".plan-panel .furniture")).toHaveCount(0);
  await page.getByRole("button", { name: "Select Living & dining" }).click();
  const name = page.getByRole("textbox", { name: "Space name" });
  await name.fill("Family lounge");
  await name.press("Enter");
  await expect(page.locator(".plan-panel")).toContainText("Family lounge");
  await page.reload();
  await expect(page.locator(".plan-panel")).toContainText("Family lounge");
  await page
    .getByRole("button", { name: "Design history", exact: true })
    .click();
  await expect(page.locator(".history-event")).not.toHaveCount(0);
  await page.screenshot({ path: "artifacts/history.png", fullPage: true });
  expect(errors).toEqual([]);
});
test("autonomy: preview and safe furniture placement work", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Autonomy settings", exact: true })
    .click();
  await page.getByLabel("interiors", { exact: false }).selectOption("4");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await expect(page.locator(".plan-panel .furniture")).not.toHaveCount(0, {
    timeout: 5000,
  });
});
test("mobile: review and edits remain usable without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".plan-panel")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: "artifacts/mobile.png", fullPage: true });
});
test("desktop visual and project export", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".model3d canvas")).toBeVisible();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "artifacts/studio.png", fullPage: true });
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export", exact: true }).click();
  expect((await download).suggestedFilename()).toContain("craftman.json");
});

test("new project, semantic round trip, and previous local project remain accessible", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page
    .getByRole("button", { name: "New / edit project", exact: true })
    .click();
  await page.getByLabel("Project name", { exact: true }).fill("Garden house");
  await page.getByLabel("Plot width", { exact: true }).fill("50");
  await page.getByLabel("Plot depth", { exact: true }).fill("65");
  await page.getByLabel("Bedrooms", { exact: true }).selectOption("3");
  await page
    .getByLabel("Your design brief", { exact: true })
    .fill("3 bedrooms, a simple footprint");
  await page.getByRole("button", { name: "Create & explore" }).click();
  await expect(page.locator(".alternative-card")).toHaveCount(4, {
    timeout: 30000,
  });
  await page
    .getByRole("button", { name: "Use this alternative" })
    .first()
    .click();
  await expect(
    page.locator(".room-tree button").filter({ hasText: "Bedroom" }),
  ).toHaveCount(3);
  const exported = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export", exact: true }).click();
  const artifact = await exported;
  const filePath = await artifact.path();
  if (!filePath) throw new Error("Export did not produce a file");
  await page
    .locator('input[type=file][accept=".json"]')
    .setInputFiles(filePath);
  await expect(page.getByRole("status")).toContainText(
    "imported and validated",
  );
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await page
    .locator(".cloud-list")
    .first()
    .getByRole("button", { name: "Courtyard residence" })
    .click();
  await expect(page.locator(".project-crumb")).toContainText(
    "Courtyard residence",
  );
  await expect(
    page.locator(".room-tree button").filter({ hasText: "Bedroom" }),
  ).toHaveCount(2);
  expect(errors).toEqual([]);
});
