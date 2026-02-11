Senior QA Automation Assignment - E-commerce Web App
1. Automation Approach & Strategy
โปรเจกต์นี้เลือกใช้แนวทาง Hybrid Automation Strategy เพื่อสร้างสมดุลระหว่างความเร็วและความเชื่อมั่น:
UI Automation (Playwright): ใช้สำหรับ Critical Business Flows (Login และ Cart actions) เพื่อจำลองประสบการณ์จริงของผู้ใช้และความถูกต้องของ UI Elements.
+2
Design Pattern: ใช้ Page Object Model (POM) เพื่อให้ Code อ่านง่ายและลดภาระในการบำรุงรักษาเมื่อ UI เปลี่ยนแปลง.
Robust Selectors: เน้นการใช้ data-test attributes หรือ Role-based locators เพื่อป้องกันปัญหา Brittle Selectors และลดความเสี่ยงของ Flaky tests.
+1

2. Tools Chosen and Why

Playwright (TypeScript): เป็นเครื่องมือหลักตามที่โจทย์แนะนำ เนื่องจากมีระบบ Auto-waiting ที่ยอดเยี่ยม, รันเทสได้เร็ว (Parallelism), และรองรับการทำ Debugging ที่ดี.
+2
Docker: เพื่อให้มั่นใจว่าสภาพแวดล้อมในการรันเทสจะเหมือนกันทุกที่ (Isolation) และรองรับการทำ One-command execution.
SauceDemo (SUT): ใช้เป็นเป้าหมายในการทดสอบ (Hosted SUT) เนื่องจากมี Flow ครบถ้วนตามโจทย์กำหนด.
+2

3. Environment Variables
โปรเจกต์นี้ใช้ Environment Variables ในการตั้งค่า เพื่อความยืดหยุ่นในการรันหลาย Environment:
BASE_URL: URL ของระบบที่ต้องการทดสอบ (Default: https://www.saucedemo.com/).
+1
USER_EMAIL: อีเมลหรือ Username สำหรับ Login.
USER_PASSWORD: รหัสผ่านสำหรับ Login.

4. How to Run Locally (Docker)
คุณสามารถรันการทดสอบทั้งหมดได้ด้วยคำสั่งเดียวผ่าน Docker Compose:
+1
Clone Repository:
Bash
git clone <your-repo-url>
cd <repo-folder>
Run Tests:
Bash
docker compose up --build

หมายเหตุ: คำสั่งนี้จะทำการติดตั้ง Dependencies และรัน Playwright tests ทั้งหมดในโหมด Headless.

5. Artifacts and Reports
หากการทดสอบล้มเหลว (Failure) คุณสามารถตรวจสอบสาเหตุได้จาก:
Screenshots/Video: จะถูกบันทึกไว้ในโฟลเดอร์ playwright-report/.
Trace Viewer: สามารถรัน npx playwright show-report เพื่อดู Timeline ของการเทสอย่างละเอียด.