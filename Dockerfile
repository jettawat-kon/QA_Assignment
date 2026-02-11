# 1. ใช้ Image พื้นฐานจาก Playwright ที่มีเบราว์เซอร์มาให้ครบ (Chromium, Firefox, Webkit)
FROM mcr.microsoft.com/playwright:v1.40.0-jammy

# 2. กำหนด Working Directory ภายใน Container
WORKDIR /app

# 3. คัดลอกไฟล์ package.json เพื่อติดตั้ง Dependencies ก่อน (ช่วยให้ Build เร็วขึ้นด้วย Layer Caching)
COPY package*.json ./
RUN npm install

# 4. คัดลอกไฟล์ทั้งหมดในโปรเจกต์เข้าไปใน Container
COPY . .

# 5. คำสั่งหลักในการรันเทส (อ้างอิงตาม Section E ที่ต้องรันได้ทันที)
CMD ["npx", "playwright", "test"]