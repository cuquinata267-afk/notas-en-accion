import { test, expect } from '@playwright/test';
test('El contador permite incrementar, disminuir y reiniciar', async ({page}) => {
  await page.goto('/');
  const count = page.getByLabel('Conteo');
  await expect(count).toHaveText('0');
  await page.getByRole('button',{name:'Incrementar'}).click();
  await expect(count).toHaveText('1');
  await page.getByRole('button',{name:'Disminuir'}).click();
  await expect(count).toHaveText('0');
  await page.getByRole('button',{name:'Incrementar'}).click();
  await page.getByRole('button',{name:'Reiniciar'}).click();
  await expect(count).toHaveText('0');
});
