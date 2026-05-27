# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: kanban.spec.ts >> moves a card between columns
- Location: tests\kanban.spec.ts:19:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.boundingBox: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByTestId('card-card-1')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]: Checking authentication…
  - generic [ref=e7] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e8]:
      - img [ref=e9]
    - generic [ref=e12]:
      - button "Open issues overlay" [ref=e13]:
        - generic [ref=e14]:
          - generic [ref=e15]: "0"
          - generic [ref=e16]: "1"
        - generic [ref=e17]: Issue
      - button "Collapse issues badge" [ref=e18]:
        - img [ref=e19]
  - alert [ref=e21]
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | test("loads the kanban board", async ({ page }) => {
  4  |   await page.goto("/");
  5  |   await expect(page.getByRole("heading", { name: "Kanban Studio" })).toBeVisible();
  6  |   await expect(page.locator('[data-testid^="column-"]')).toHaveCount(5);
  7  | });
  8  | 
  9  | test("adds a card to a column", async ({ page }) => {
  10 |   await page.goto("/");
  11 |   const firstColumn = page.locator('[data-testid^="column-"]').first();
  12 |   await firstColumn.getByRole("button", { name: /add a card/i }).click();
  13 |   await firstColumn.getByPlaceholder("Card title").fill("Playwright card");
  14 |   await firstColumn.getByPlaceholder("Details").fill("Added via e2e.");
  15 |   await firstColumn.getByRole("button", { name: /add card/i }).click();
  16 |   await expect(firstColumn.getByText("Playwright card")).toBeVisible();
  17 | });
  18 | 
  19 | test("moves a card between columns", async ({ page }) => {
  20 |   await page.goto("/");
  21 |   const card = page.getByTestId("card-card-1");
  22 |   const targetColumn = page.getByTestId("column-col-review");
> 23 |   const cardBox = await card.boundingBox();
     |                              ^ Error: locator.boundingBox: Test timeout of 60000ms exceeded.
  24 |   const columnBox = await targetColumn.boundingBox();
  25 |   if (!cardBox || !columnBox) {
  26 |     throw new Error("Unable to resolve drag coordinates.");
  27 |   }
  28 | 
  29 |   await page.mouse.move(
  30 |     cardBox.x + cardBox.width / 2,
  31 |     cardBox.y + cardBox.height / 2
  32 |   );
  33 |   await page.mouse.down();
  34 |   await page.mouse.move(
  35 |     columnBox.x + columnBox.width / 2,
  36 |     columnBox.y + 120,
  37 |     { steps: 12 }
  38 |   );
  39 |   await page.mouse.up();
  40 |   await expect(targetColumn.getByTestId("card-card-1")).toBeVisible();
  41 | });
  42 | 
```