import { test, expect } from '@playwright/test'

test('dashboard page loads and shows title', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Missions' })).toBeVisible()
  await expect(page.getByText('Plan your Claude Code sessions')).toBeVisible()
})

test('navigates to workflow lab by mission id', async ({ page }) => {
  await page.goto('/mission/mission-1')
  await expect(page.getByText('Workflow Lab')).toBeVisible()
})
