import { chromium, expect } from "@playwright/test";
import { randomUUID, randomBytes } from "node:crypto";
import pg from "pg";
const email = `verify-${randomUUID()}@example.test`,
  password = randomBytes(24).toString("hex");
const browser = await chromium.launch({ args: ["--use-angle=swiftshader"] }),
  page = await browser.newPage({ viewport: { width: 1512, height: 982 } });
const errors: string[] = [];
page.on("pageerror", (e) => errors.push(e.message));
try {
  await page.goto("http://127.0.0.1:4178");
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page
    .getByRole("button", { name: "Create account", exact: true })
    .last()
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await page
    .getByRole("button", { name: "Save current project to account" })
    .click();
  await expect(page.getByRole("status")).toContainText("Saved to your account");
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page
    .getByRole("button", { name: "Sign in", exact: true })
    .last()
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await page.locator(".cloud-list").last().getByRole("button").first().click();
  await expect(page.getByRole("status")).toContainText(
    "Account project opened",
  );
  await expect(page.locator(".model3d canvas")).toBeVisible();
  await page.screenshot({ path: "artifacts/studio.png", fullPage: true });
  expect(errors).toEqual([]);
  console.log(
    "Live browser account workflow passed: registration, save, sign out, sign in, account project reload.",
  );
} finally {
  await browser.close();
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query("DELETE FROM accounts WHERE email=$1", [email]);
  await pool.end();
}
