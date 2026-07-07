import { expect, test } from '@playwright/test';

test('home page shows public information', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'K5G' })).toBeVisible();
  await expect(page.getByText('post@k5g.no')).toBeVisible();
  await expect(page.getByText(/Kirkehaugsveien 5G/)).toBeVisible();
});

test('Sofie page can be opened directly', async ({ page }) => {
  await page.goto('/sofie');

  await expect(page.getByRole('heading', { name: 'Sofie' })).toBeVisible();
  await expect(page.getByText(/Offentlig innhold/)).toBeVisible();
});
