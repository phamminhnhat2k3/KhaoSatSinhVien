"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function WorkspaceNavigation({ role }: { role: string }) {
  const pathname = usePathname();
  const admin = role.includes("Quản trị viên");
  const dean = role.includes("Trưởng khoa");
  const groups = admin ? [
    { title: "Khảo sát", links: [["/admin", "Các đợt khảo sát"], ["/admin/templates", "Mẫu khảo sát"], ["/admin/results", "Kết quả trực tiếp"], ["/results", "So sánh và nhận xét"]] },
    { title: "Học vụ", links: [["/admin/academic", "Khoa, lớp và học kỳ"], ["/admin/classes/new", "Môn và lớp học phần"], ["/admin/assignments", "Phân công học kỳ"]] },
    { title: "Người dùng", links: [["/admin/users", "Tất cả người dùng"], ["/admin/lecturers", "Giảng viên và trưởng khoa"], ["/admin/students/new", "Thêm sinh viên"], ["/admin/import", "Nhập Excel / CSV"]] }
  ] : dean ? [
    { title: "Trong khoa", links: [["/dean", "Kết quả khảo sát của khoa"], ["/dean/people", "Tra cứu trong khoa"], ["/results", "So sánh và nhận xét"]] }
  ] : role === "Sinh viên" ? [
    { title: "Học tập", links: [["/student", "Khảo sát của tôi"]] }
  ] : [
    { title: "Giảng dạy", links: [["/lecturer", "Kết quả giảng dạy"], ["/results", "Kết quả và hướng cải thiện"]] }
  ];
  const allGroups = [...groups, { title: "Cá nhân", links: [["/profile", "Hồ sơ cá nhân"], ["/help", "Hướng dẫn sử dụng"]] }];
  return <div className="workspace-navigation">{allGroups.map(group => <section className="navigation-group" key={group.title}><h3>{group.title}</h3>{group.links.map(([href, label]) => {
    const active = href === "/admin" ? pathname === href || pathname.startsWith("/admin/campaigns/") : pathname === href || pathname.startsWith(`${href}/`);
    return <Link className="workspace-nav-link" key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
  })}</section>)}</div>;
}
