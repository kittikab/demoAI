import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173')
})

test('TC001 - Valid login redirects to dashboard', async ({ page }) => {
  await page.route('**/api/login', route =>
    route.fulfill({ status: 200, json: { token: 'jwt_token_string' } })
  )

  await page.getByTestId('username-field').fill('user1')
  await page.getByTestId('password-field').fill('validPassword')
  await page.getByTestId('login-button').click()

  await expect(page).toHaveURL(/dashboard/)
})

test('TC002 - Invalid credentials shows error message', async ({ page }) => {
  await page.route('**/api/login', route =>
    route.fulfill({ status: 401, json: { error: 'Invalid username or password' } })
  )

  await page.getByTestId('username-field').fill('invalidUser')
  await page.getByTestId('password-field').fill('invalidPassword')
  await page.getByTestId('login-button').click()

  await expect(page.getByTestId('api-error')).toHaveText('Invalid username or password')
})

test('TC003 - Missing username shows validation error', async ({ page }) => {
  await page.getByTestId('password-field').fill('validPassword')
  await page.getByTestId('login-button').click()

  await expect(page.getByTestId('username-error')).toHaveText('Please enter your username')
  await expect(page.getByTestId('password-error')).not.toBeVisible()
})

test('TC004 - Missing password shows validation error', async ({ page }) => {
  await page.getByTestId('username-field').fill('validUser')
  await page.getByTestId('login-button').click()

  await expect(page.getByTestId('password-error')).toHaveText('Please enter your password')
  await expect(page.getByTestId('username-error')).not.toBeVisible()
})

test('TC005 - Missing both fields shows both validation errors', async ({ page }) => {
  await page.getByTestId('login-button').click()

  await expect(page.getByTestId('username-error')).toHaveText('Please enter your username')
  await expect(page.getByTestId('password-error')).toHaveText('Please enter your password')
})
