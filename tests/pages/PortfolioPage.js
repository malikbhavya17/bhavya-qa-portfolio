// @ts-check
const { expect } = require("@playwright/test");

/** Page object for the portfolio's single page. */
class PortfolioPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.heroHeading = page.getByRole("heading", { level: 1 });
    this.nav = page.getByRole("navigation");
    this.menuToggle = page.getByRole("button", { name: "Toggle navigation" });
    this.testRunnerStatus = page.locator(".runner .test-status");
    this.filters = page.locator(".filters");
    this.projectCards = page.locator(".project-card");
    this.projectCount = page.locator(".project-toolbar > p");
    this.modal = page.getByRole("dialog");
    this.modalTitle = this.modal.locator("#modal-title");
    this.modalPosition = this.modal.locator(".modal-nav small");
    this.contactCards = page.locator(".contact-card");
    this.resumeButton = page.locator(".hero-actions").getByRole("link", { name: /download resume/i });
  }

  async goto() {
    await this.page.goto("/");
    await expect(this.heroHeading).toBeVisible();
  }

  /** @param {string} name */
  section(name) {
    return this.page.locator(`section#${name}`);
  }

  /** @param {string} label */
  async goToSection(label) {
    await this.nav.getByRole("link", { name: label, exact: true }).click();
  }

  /** @param {string} name */
  async filterBy(name) {
    await this.filters.getByRole("button", { name, exact: true }).click();
  }

  /** @param {number} index */
  async openProject(index) {
    await this.projectCards.nth(index).getByRole("button", { name: /view project details/i }).click();
    await expect(this.modal).toBeVisible();
  }

  /** @param {string | RegExp} title */
  async openProjectByTitle(title) {
    await this.projectCards.filter({ has: this.page.locator("h3", { hasText: title }) })
      .getByRole("button", { name: /view project details/i }).click();
    await expect(this.modal).toBeVisible();
  }

  /** @param {string} label e.g. "Email", "LinkedIn" */
  contactCard(label) {
    return this.contactCards.filter({ has: this.page.locator(".contact-card-label", { hasText: label }) });
  }
}

module.exports = { PortfolioPage };
