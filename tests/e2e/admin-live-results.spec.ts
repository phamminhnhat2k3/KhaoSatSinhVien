import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { hash } from "argon2";
import { randomUUID } from "node:crypto";

test.describe("kết quả trực tiếp của admin", () => {
  test.skip(!process.env.ISOLATED_FEATURE_DB, "Chạy trên database nghiệm thu riêng.");
  const db = new PrismaClient();
  const tag = `LIVE-${randomUUID().slice(0, 6)}`;
  const password = randomUUID();
  let campaignId: string, questionId: string, secondStudentId: string;

  test.beforeAll(async () => {
    expect(new URL(process.env.DATABASE_URL!).pathname).toBe(`/${process.env.ISOLATED_FEATURE_DB}`);
    const faculty = await db.faculty.create({ data: { code: tag, name: `${tag} Cơ khí` } });
    const semester = await db.semester.create({ data: { name: tag, startsAt: new Date(Date.now() - 86400000), endsAt: new Date(Date.now() + 86400000) } });
    const template = await db.surveyTemplate.create({ data: { title: tag, questions: { create: { content: "Mức hài lòng", type: "SCALE", position: 1 } } }, include: { questions: true } });
    questionId = template.questions[0].id;
    await db.user.create({ data: { name: tag, email: `${tag}@example.invalid`, passwordHash: await hash(password), roles: { create: { role: "ADMIN" } } } });
    const first = await db.user.create({ data: { name: `${tag} SV1`, email: `${tag}-1@example.invalid`, passwordHash: await hash(password), roles: { create: { role: "STUDENT" } }, student: { create: { studentCode: `${tag}-1` } } }, include: { student: true } });
    const second = await db.user.create({ data: { name: `${tag} SV2`, email: `${tag}-2@example.invalid`, passwordHash: await hash(password), roles: { create: { role: "STUDENT" } }, student: { create: { studentCode: `${tag}-2` } } }, include: { student: true } });
    secondStudentId = second.student!.id;
    const campaign = await db.surveyCampaign.create({ data: { title: `${tag} khảo sát`, scope: "FACULTY", facultyId: faculty.id, semesterId: semester.id, templateId: template.id, status: "PUBLISHED", startsAt: new Date(Date.now() - 3600000), endsAt: new Date(Date.now() + 86400000), participations: { create: [{ studentId: first.student!.id, status: "COMPLETED" }, { studentId: secondStudentId, status: "INVITED" }] } } });
    campaignId = campaign.id;
    await db.submission.create({ data: { campaignId, answers: { create: { questionId, value: "4" } } } });
  });
  test.afterAll(async () => { await db.$disconnect(); });

  test("hiện điểm khi đợt còn mở và cập nhật sau phiếu tiếp theo", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email", { exact: true }).fill(`${tag}@example.invalid`);
    await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
    await expect(page).toHaveURL(/\/admin$/);
    await page.goto(`/admin/results?campaign=${campaignId}`);
    await expect(page.getByRole("heading", { name: "Tổng quan toàn trường" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Báo cáo tổng hợp" })).toContainText("Mức hài lòng");
    await expect(page.getByRole("region", { name: "Báo cáo tổng hợp" })).toContainText("4");
    await expect(page.getByRole("region", { name: "Điểm theo từng câu" })).toContainText("4/5");
    await db.surveyParticipation.update({ where: { campaignId_studentId: { campaignId, studentId: secondStudentId } }, data: { status: "COMPLETED" } });
    await db.submission.create({ data: { campaignId, answers: { create: { questionId, value: "5" } } } });
    await page.getByRole("button", { name: "Cập nhật ngay" }).click();
    await expect(page.getByRole("region", { name: "Báo cáo tổng hợp" })).toContainText("4.5");
    await expect(page.locator(".admin-results-detail")).toContainText("2 phiếu đã nộp");
    await page.goto(`/admin/campaigns/${campaignId}/responses`);
    await expect(page.getByRole("region", { name: "Tình hình đợt khảo sát" })).toContainText("2");
    await expect(page.getByRole("region", { name: "Điểm theo từng câu" })).toContainText("4.5/5");
    const question = page.locator(".report-question-detail").first();
    await expect(question.locator("summary")).toContainText("4.5/5 điểm");
    await question.locator("summary").click();
    await expect(question.locator(".report-score")).toBeVisible();
    await page.getByRole("link", { name: "Từng phiếu ẩn danh (2)" }).click();
    await expect(page).toHaveURL(/view=individual/);
    await expect(page.getByRole("link", { name: /Phiếu 1/ })).toBeVisible();
    await page.getByRole("link", { name: /Phiếu 1/ }).click();
    await page.getByRole("link", { name: "← Từng phiếu ẩn danh" }).click();
    await expect(page.getByRole("link", { name: /Phiếu 1/ })).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
});
