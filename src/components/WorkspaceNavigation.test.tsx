import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { WorkspaceNavigation } from "./WorkspaceNavigation";
vi.mock("next/navigation", () => ({ usePathname: () => "/admin/assignments" }));

test("admin tìm được học vụ, kết quả và người dùng trong các nhóm riêng", () => {
  const html = renderToStaticMarkup(createElement(WorkspaceNavigation, { role: "Quản trị viên" }));
  for (const path of ["/admin", "/admin/results", "/admin/templates", "/admin/academic", "/admin/assignments", "/admin/classes/new", "/admin/users", "/admin/lecturers", "/admin/import"]) expect(html).toContain(`href="${path}"`);
  expect(html).toMatch(/<a[^>]*aria-current="page"[^>]*href="\/admin\/assignments"/);
  expect(html.match(/aria-current="page"/g)).toHaveLength(1);
});

test.each([
  ["Sinh viên", "/student"],
  ["Giảng viên", "/lecturer"],
  ["Giảng viên · Trưởng khoa", "/dean/people"]
])("menu %s có lối vào nghiệp vụ và hồ sơ", (role, href) => {
  const html = renderToStaticMarkup(createElement(WorkspaceNavigation, { role }));
  expect(html).toContain(`href="${href}"`);
  expect(html).toContain('href="/profile"');
  expect(html).not.toContain('href="/admin/users"');
});

