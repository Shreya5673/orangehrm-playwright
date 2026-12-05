
import { Page, Locator } from '@playwright/test';

export class PIMPage {
  readonly page: Page;
  readonly pimMenu: Locator;
  readonly employeeInformation: Locator;
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly employeeTable: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pimMenu = page.getByText('PIM', { exact: true });

    this.employeeInformation = page.getByText(
      'Employee Information',
      { exact: true }
    );

    this.employeeNameInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Name' })
      .locator('input');

    this.employeeIdInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Id' })
      .locator('input');

    this.searchButton = page.getByRole('button', {
      name: 'Search',
    });

    this.resetButton = page.getByRole('button', {
      name: 'Reset',
    });

    this.employeeTable = page.locator('.oxd-table');
  }

  async gotoPIM() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await this.employeeInformation.waitFor({ state: 'visible' });
    await this.employeeTable.waitFor({ state: 'visible' });
  }

  async searchByEmployeeName(name: string) {
    await this.employeeNameInput.fill(name);
    await this.searchButton.click();
  }

  async searchByEmployeeId(id: string) {
    await this.employeeIdInput.fill(id);
    await this.searchButton.click();
  }

  async resetSearch() {
    await this.resetButton.click();
  }
}
