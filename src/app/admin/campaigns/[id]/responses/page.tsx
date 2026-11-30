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

export default async function ResponsesPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ page?: string; view?: string }> }) {
  const user = await requireUser(Role.ADMIN);
  const { id } = await params;
  const query = await searchParams;
  const individual = query.view === "individual";
  const campaign = await db.surveyCampaign.findUnique({ where: { id }, select: { title: true, status: true, _count: { select: { submissions: true, participations: true } } } });
  if (!campaign) notFound();
  const pages = Math.max(1, Math.ceil(campaign._count.submissions / 20));
  const requestedPage = Number.parseInt(query.page ?? "1", 10) || 1;
  const page = Math.min(pages, Math.max(1, requestedPage));
  const submissions = individual ? await db.submission.findMany({ where: { campaignId: id }, select: { id: true, submittedAt: true }, orderBy: [{ submittedAt: "asc" }, { id: "asc" }], take: 20, skip: (page - 1) * 20 }) : [];
  let report: Awaited<ReturnType<typeof getCampaignReport>> | undefined, error = "";
  if (!individual) try { report = await getCampaignReport(db, id, undefined, undefined, true); } catch (e) { error = e instanceof Error ? e.message : "Không mở được kết quả."; }

  return <AppShell name={user.name} role="Quản trị viên" wide>
    <Link className="text-button" href="/admin">← Quản lý khảo sát</Link>
    <p className="eyebrow">Kết quả đợt khảo sát</p>
    <h1 className="admin-response-title">{campaign.title}</h1>
    <div className="section-heading admin-response-intro"><p className="muted">Xem số liệu tổng hợp trước, mở từng câu hoặc chuyển sang các phiếu đã gửi.</p>{campaign.status === "PUBLISHED" && <LiveReportRefresh/>}</div>
    <section className="admin-response-overview" aria-label="Tình hình đợt khảo sát"><div><span>Được giao</span><strong>{campaign._count.participations}</strong><small>lượt nhận phiếu</small></div><div><span>Đã nộp</span><strong>{campaign._count.submissions}</strong><small>phiếu ẩn danh</small></div><div><span>Tỷ lệ nộp</span><strong>{campaign._count.participations ? Math.round(campaign._count.submissions / campaign._count.participations * 100) : 0}%</strong><small>trên số lượt được giao</small></div></section>
    <nav className="actions admin-response-links" aria-label="Điều hướng kết quả"><Link className="text-button" href="/admin/results">← Tổng quan toàn trường</Link><Link className="text-button" href={`/admin/campaigns/${id}/report`}>Tiến độ theo lớp →</Link></nav>
    <nav className="admin-response-tabs" aria-label="Cách xem kết quả"><Link href={`/admin/campaigns/${id}/responses`} aria-current={!individual ? "page" : undefined}>Tổng hợp theo câu hỏi</Link><Link href={`/admin/campaigns/${id}/responses?view=individual`} aria-current={individual ? "page" : undefined}>Từng phiếu ẩn danh ({campaign._count.submissions})</Link></nav>
    {!individual && (error ? <section className="card section-title" role="status"><h2>Chưa có kết quả tổng hợp</h2><p>{error}</p></section> : report && <ReportViewer report={report} questionDetails/>)}
    {individual && <section className="card admin-raw-submissions" aria-label="Danh sách từng phiếu ẩn danh">
      <h2>Phiếu đã gửi</h2>
      <p className="muted">Phiếu được lưu tách khỏi danh tính. Hệ thống không hiển thị tên hoặc mã sinh viên của người gửi.</p>
      <div className="admin-submission-list">{submissions.map((s, i) => <Link className="admin-submission-row" key={s.id} href={`/admin/campaigns/${id}/responses/${s.id}`}><strong>Phiếu {(page - 1) * 20 + i + 1}</strong><span className="muted">{s.submittedAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</span><span aria-hidden="true">→</span></Link>)}{!submissions.length && <p className="muted">Chưa có phiếu được gửi.</p>}</div>
      {pages > 1 && <nav className="actions admin-results-pagination" aria-label="Phân trang phiếu đánh giá">{page > 1 && <Link className="button secondary" href={`?view=individual&page=${page - 1}`}>← Trước</Link>}<span className="muted">Trang {page}/{pages}</span>{page < pages && <Link className="button secondary" href={`?view=individual&page=${page + 1}`}>Sau →</Link>}</nav>}
    </section>}
  </AppShell>;
}
