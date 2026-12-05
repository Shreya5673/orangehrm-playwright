
import { test, expect } from '@playwright/test';
import { PIMPage } from '../pages/PIM';

test('PIM: should navigate to PIM page', async ({ page }) => {
  const pimPage = new PIMPage(page);

  await pimPage.gotoPIM();

  await expect(pimPage.employeeInformation).toBeVisible();
  await expect(pimPage.employeeTable).toBeVisible();
});

test('PIM: should search employee using employee ID', async ({ page }) => {
  const pimPage = new PIMPage(page);

  await pimPage.gotoPIM();

  await pimPage.searchByEmployeeId('999999');

  await expect(
    page.getByText('No Records Found', { exact: true }).first()
  ).toBeVisible();
});

test('PIM: should reset employee search filters', async ({ page }) => {
  const pimPage = new PIMPage(page);

  await pimPage.gotoPIM();

  await pimPage.searchByEmployeeId('999999');

  await pimPage.resetSearch();

  await expect(pimPage.employeeIdInput).toHaveValue('');
  await expect(pimPage.employeeTable).toBeVisible();
});
