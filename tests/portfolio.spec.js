// @ts-check
const { test, expect } = require("@playwright/test");
const { PortfolioPage } = require("./pages/PortfolioPage");

/** @type {PortfolioPage} */
let portfolio;

test.beforeEach(async ({ page }) => {
  portfolio = new PortfolioPage(page);
});

test.describe("Page load", () => {
  test("shows the page title and hero", async ({ page }) => {
    await portfolio.goto();
    await expect(page).toHaveTitle(/Bhavya Malik/);
    await expect(portfolio.heroHeading).toContainText("Bhavya");
    await expect(page.getByRole("heading", { level: 2, name: /QA Automation Engineer/ })).toBeVisible();
  });

  test("loads without JavaScript errors", async ({ page }) => {
    /** @type {string[]} */
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
    await portfolio.goto();
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  test("every main section is present", async () => {
    await portfolio.goto();
    for (const id of ["home", "about", "skills", "projects", "experience", "availability", "contact"]) {
      await expect(portfolio.section(id)).toBeAttached();
    }
  });
});

test.describe("Hero test runner", () => {
  test("runs all checks to a passing state", async () => {
    await portfolio.goto();
    await expect(portfolio.testRunnerStatus).toContainText("ALL CHECKS PASSED", { timeout: 10_000 });
    await expect(portfolio.testRunnerStatus).toContainText("5/5 passed");
  });

  // Regression: the floating badges once covered "ALL CHECKS PASSED" and the Re-run button.
  test("floating badges do not cover the runner's status or Re-run button", async ({ page }) => {
    await portfolio.goto();
    const box = async (/** @type {string} */ sel) => {
      const b = await page.locator(sel).boundingBox();
      if (!b) throw new Error(`${sel} is not visible`);
      return b;
    };
    const overlaps = (/** @type {any} */ a, /** @type {any} */ b) =>
      a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

    expect(overlaps(await box(".chip-quality"), await box(".runner .test-status span"))).toBe(false);
    expect(overlaps(await box(".chip-playwright"), await box(".runner-rerun"))).toBe(false);
  });
});

test.describe("Navigation", () => {
  for (const [label, id] of [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Availability", "availability"]]) {
    test(`"${label}" link scrolls to its section`, async ({ page }) => {
      await portfolio.goto();
      await portfolio.goToSection(label);
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(portfolio.section(id)).toBeInViewport();
    });
  }
});

test.describe("Projects", () => {
  test("each filter shows only its own projects and 'All' restores the list", async () => {
    await portfolio.goto();
    const total = await portfolio.projectCards.count();
    expect(total).toBeGreaterThan(1);

    for (const category of ["Automation", "Manual QA"]) {
      await portfolio.filterBy(category);
      const shown = await portfolio.projectCards.count();
      expect(shown).toBeGreaterThan(0);
      expect(shown).toBeLessThan(total);
      await expect(portfolio.projectCount).toContainText(`${shown} PROJECTS`);
      for (const label of await portfolio.projectCards.locator(".project-category").allInnerTexts()) expect(label).toBe(category);
    }

    await portfolio.filterBy("All");
    await expect(portfolio.projectCards).toHaveCount(total);
  });

  test("pop-up opens, pages with Next/Previous and closes with Escape", async ({ page }) => {
    await portfolio.goto();
    const total = await portfolio.projectCards.count();
    const firstTitle = await portfolio.projectCards.first().locator("h3").innerText();

    await portfolio.openProject(0);
    await expect(portfolio.modalTitle).toHaveText(firstTitle);
    await expect(portfolio.modalPosition).toHaveText(`1 / ${total}`);

    await portfolio.modal.getByRole("button", { name: "Next" }).click();
    await expect(portfolio.modalPosition).toHaveText(`2 / ${total}`);

    await portfolio.modal.getByRole("button", { name: "Previous" }).click();
    await portfolio.modal.getByRole("button", { name: "Previous" }).click();
    await expect(portfolio.modalPosition).toHaveText(`${total} / ${total}`);

    await page.keyboard.press("ArrowRight");
    await expect(portfolio.modalPosition).toHaveText(`1 / ${total}`);

    await page.keyboard.press("Escape");
    await expect(portfolio.modal).toBeHidden();
  });

  test("the health insurance project shows its framework structure", async () => {
    await portfolio.goto();
    await portfolio.openProjectByTitle("US Health Insurance");
    await expect(portfolio.modal.getByRole("heading", { name: "Framework structure" })).toBeVisible();
    await expect(portfolio.modal.locator(".architecture-step")).toHaveCount(5);
  });

  test("no project shows placeholder text or client names", async () => {
    await portfolio.goto();
    const text = await portfolio.page.locator("#projects").innerText();
    expect(text).not.toMatch(/TODO|YOUR_|P3Tech|Execonline|TTMS|I-Pipeline|Canopy|Delhi Government|NIC/);
  });
});

test.describe("Contact and resume", () => {
  test("email and profile links point to the right places", async () => {
    await portfolio.goto();
    await expect(portfolio.contactCard("Email").getByRole("link")).toHaveAttribute("href", /^mailto:.+@.+/);
    await expect(portfolio.contactCard("LinkedIn").getByRole("link")).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\/in\//);
    await expect(portfolio.contactCard("GitHub").getByRole("link")).toHaveAttribute("href", /^https:\/\/github\.com\//);
  });

  test("copy button puts the email on the clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await portfolio.goto();
    const card = portfolio.contactCard("Email");
    const email = await card.locator(".contact-card-value").innerText();

    await card.getByRole("button", { name: "Copy Email" }).click();
    await expect(card.getByRole("button", { name: "Copy Email" })).toContainText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email);
  });

  test("footer and portfolio project link to this site's source code", async ({ page }) => {
    const repo = /^https:\/\/github\.com\/malikbhavya17\/bhavya-qa-portfolio$/;
    await portfolio.goto();
    await expect(page.locator(".site-footer").getByRole("link", { name: /view source on github/i })).toHaveAttribute("href", repo);

    await portfolio.openProjectByTitle("This Portfolio");
    await expect(portfolio.modalTitle).toHaveText(/This Portfolio/);
    await expect(portfolio.modal.getByRole("link", { name: /view source on github/i })).toHaveAttribute("href", repo);
  });

  test("resume is served as a PDF", async ({ request }) => {
    await portfolio.goto();
    const href = await portfolio.resumeButton.getAttribute("href");
    const response = await request.get(href ?? "/resume.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });
});

test.describe("Mobile", () => {
  test("menu opens, navigates and closes @mobile", async ({ page }) => {
    await portfolio.goto();
    const aboutLink = portfolio.nav.getByRole("link", { name: "About", exact: true });
    await expect(aboutLink).toBeHidden();

    await portfolio.menuToggle.click();
    await expect(aboutLink).toBeVisible();

    await aboutLink.click();
    await expect(page).toHaveURL(/#about$/);
    await expect(aboutLink).toBeHidden();
  });

  test("hero and contact cards fit the screen @mobile", async ({ page }) => {
    await portfolio.goto();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(portfolio.heroHeading).toBeInViewport();
  });
});
