import { test, expect } from '@playwright/test';

// Scenario 1: Login Flow (Happy Path) [cite: 46, 49]
test('User can login with valid credentials', async ({ page }) => {
  // เข้าสู่หน้า Login 
  await page.goto('https://www.saucedemo.com/'); 
  
  // ใช้ข้อมูลจาก Env variables ตามข้อกำหนด [cite: 86]
  await page.fill('input[name="email"]', process.env.USER_EMAIL || 'test@example.com');
  await page.fill('input[name="password"]', process.env.USER_PASSWORD || 'password123');
  await page.click('button[type="submit"]');

  // ตรวจสอบว่าเข้าสู่ระบบสำเร็จ (Business-critical flow )
  await expect(page).toHaveURL(/\/products/); 
});

// Scenario 2: Find item and add to cart [cite: 46, 49]
test('Scenario 2: Add to cart and verify content', async ({ page }) => {
  // 1. เข้าหน้าสินค้า (Assume หลังจาก Login สำเร็จ)
  await page.goto('https://www.saucedemo.com/inventory.html');

  // 2. เลือกสินค้า "Sauce Labs Backpack"
  const itemName = 'Sauce Labs Backpack';
  const itemPrice = '$29.99';
  
  // 3. กด Add to Cart (เน้นใช้ Robust Selector เพื่อลดความเปราะบาง [cite: 14, 75])
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  // 4. ไปที่หน้าตะกร้า [cite: 26]
  await page.click('.shopping_cart_link');
  await expect(page).toHaveURL(/cart.html/);

  // 5. Assert ข้อมูลในตะกร้า (ตาม Mandatory coverage )
  const cartItem = page.locator('.cart_item');
  await expect(cartItem.locator('.inventory_item_name')).toHaveText(itemName);
  await expect(cartItem.locator('.inventory_item_price')).toHaveText(itemPrice);
  await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
});