import Link from "next/link";
import { notFound } from "next/navigation";
import { Role } from "@prisma/client";
import { AppShell } from "@/components/AppShell";
import { LiveReportRefresh } from "@/components/LiveReportRefresh";
import { ReportViewer } from "@/components/ReportViewer";
import { requireUser } from "@/lib/access";
import { db } from "@/lib/db";
import { getCampaignReport } from "@/modules/reporting/service";

export const dynamic = "force-dynamic";

export default async function ResponsesPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ page?: string }> }) {
  const user = await requireUser(Role.ADMIN);
  const { id } = await params;
  const campaign = await db.surveyCampaign.findUnique({ where: { id }, select: { title: true, status: true, _count: { select: { submissions: true } } } });
  if (!campaign) notFound();
  const pages = Math.max(1, Math.ceil(campaign._count.submissions / 20));
  const requestedPage = Number.parseInt((await searchParams).page ?? "1", 10) || 1;
  const page = Math.min(pages, Math.max(1, requestedPage));
  const submissions = await db.submission.findMany({ where: { campaignId: id }, select: { id: true, submittedAt: true }, orderBy: [{ submittedAt: "asc" }, { id: "asc" }], take: 20, skip: (page - 1) * 20 });
  let report: Awaited<ReturnType<typeof getCampaignReport>> | undefined, error = "";
  try { report = await getCampaignReport(db, id, undefined, undefined, true); } catch (e) { error = e instanceof Error ? e.message : "Không mở được kết quả."; }

  return <AppShell name={user.name} role="Quản trị viên" wide>
    <Link className="text-button" href="/admin">← Quản lý khảo sát</Link>
    <p className="eyebrow">Kết quả đợt khảo sát</p>
    <h1 className="admin-response-title">{campaign.title}</h1>
    <div className="section-heading admin-response-intro"><p className="muted">{campaign._count.submissions} phiếu đã nộp. Xem kết quả từng câu trước, mở từng phiếu khi cần kiểm tra.</p>{campaign.status === "PUBLISHED" && <LiveReportRefresh/>}</div>
    <nav className="actions" aria-label="Điều hướng kết quả"><Link className="button secondary" href="/admin/results">Tổng quan toàn trường</Link><Link className="button secondary" href={`/admin/campaigns/${id}/report`}>Tiến độ theo lớp</Link></nav>
    {error ? <section className="card section-title" role="status"><h2>Chưa có kết quả tổng hợp</h2><p>{error}</p></section> : report && <ReportViewer report={report} compact/>}
    <details id="danh-sach-phieu" className="card admin-raw-submissions" open={page > 1}>
      <summary><strong>Xem từng phiếu ẩn danh ({campaign._count.submissions})</strong><span className="muted">Dùng để đối chiếu nội dung khi cần</span></summary>
      <p className="muted">Phiếu được lưu tách khỏi danh tính. Hệ thống không hiển thị tên hoặc mã sinh viên của người gửi.</p>
      <div className="admin-submission-list">{submissions.map((s, i) => <Link className="admin-submission-row" key={s.id} href={`/admin/campaigns/${id}/responses/${s.id}`}><strong>Phiếu {(page - 1) * 20 + i + 1}</strong><span className="muted">{s.submittedAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</span><span aria-hidden="true">→</span></Link>)}{!submissions.length && <p className="muted">Chưa có phiếu được gửi.</p>}</div>
      {pages > 1 && <nav className="actions admin-results-pagination" aria-label="Phân trang phiếu đánh giá">{page > 1 && <Link className="button secondary" href={`?page=${page - 1}#danh-sach-phieu`}>← Trước</Link>}<span className="muted">Trang {page}/{pages}</span>{page < pages && <Link className="button secondary" href={`?page=${page + 1}#danh-sach-phieu`}>Sau →</Link>}</nav>}
    </details>
  </AppShell>;
}
