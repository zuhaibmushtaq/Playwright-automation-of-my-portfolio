import { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://www.zuhaibmushtaq.in');
  }


  async clickResumeLink() {
    await this.page.click('a[href*="Zuhaib Mushtaq.pdf"]'); // Adjust the selector as needed
  } 
}