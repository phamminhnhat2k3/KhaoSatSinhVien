import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { LiveReportRefresh } from "@/components/LiveReportRefresh";
import { ReportViewer } from "@/components/ReportViewer";
import { requireUser } from "@/lib/access";
import { db } from "@/lib/db";
import { adminResultsOverview } from "@/modules/reporting/overview";
import { getCampaignReport } from "@/modules/reporting/service";
import { campaignPhase, campaignPhaseLabels } from "@/modules/survey-campaign/rules";

export const dynamic = "force-dynamic";

type Params = { facultyId?: string; semesterId?: string; phase?: string; q?: string; campaign?: string; page?: string };

export default async function AdminResultsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const user = await requireUser("ADMIN");
  const p = await searchParams;
  const now = new Date();
  const campaigns = await db.surveyCampaign.findMany({
    where: { status: { in: ["PUBLISHED", "CLOSED"] } },
    select: { id: true, title: true, scope: true, facultyId: true, faculty: { select: { name: true } }, semesterId: true, semester: { select: { name: true } }, status: true, startsAt: true, endsAt: true, createdAt: true, _count: { select: { participations: true, submissions: true } } },
    orderBy: { createdAt: "desc" }
  });
  const faculties = await db.faculty.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } });
  const semesters = await db.semester.findMany({ select: { id: true, name: true }, orderBy: { name: "desc" } });
  const overview = adminResultsOverview(campaigns, now);
  const phase = ["OPEN", "SCHEDULED", "EXPIRED", "CLOSED"].includes(p.phase ?? "") ? p.phase : "";
  const q = (p.q ?? "").trim().slice(0, 100).toLocaleLowerCase("vi");
  const visible = campaigns.filter(c => (!p.facultyId || (p.facultyId === "university" ? c.scope === "UNIVERSITY" : p.facultyId === "legacy" ? c.scope === "LEGACY_CLASS" : c.facultyId === p.facultyId)) && (!p.semesterId || c.semesterId === p.semesterId) && (!phase || campaignPhase(c, now) === phase) && (!q || c.title.toLocaleLowerCase("vi").includes(q)));
  const page = Math.min(Math.max(Number.parseInt(p.page ?? "1", 10) || 1, 1), Math.max(1, Math.ceil(visible.length / 20)));
  const rows = visible.slice((page - 1) * 20, page * 20);
  const selected = visible.find(c => c.id === p.campaign);
  let report: Awaited<ReturnType<typeof getCampaignReport>> | undefined, error = "";
  if (selected) try { report = await getCampaignReport(db, selected.id, undefined, undefined, true); } catch (e) { error = e instanceof Error ? e.message : "Không mở được kết quả."; }
  const query = (changes: Partial<Params>) => {
    const params = new URLSearchParams();
    for (const key of ["facultyId", "semesterId", "phase", "q", "campaign", "page"] as const) {
      const value = key in changes ? changes[key] : p[key];
      if (value) params.set(key, value);
    }
    return `/admin/results?${params}`;
  };
  return <AppShell name={user.name} role="Quản trị viên" wide compact>
    <Link className="text-button" href="/admin">← Quản lý khảo sát</Link>
    <div className="section-heading admin-results-heading"><div><p className="eyebrow">Kết quả khảo sát</p><h1>Tổng quan toàn trường</h1><p className="muted">Xem số lượt nộp ngay khi sinh viên gửi phiếu. Chọn một đợt để xem biểu đồ từng câu.</p></div><LiveReportRefresh/></div>
    <section className="admin-results-metrics" aria-label="Số liệu các đợt đã công bố">
      <article className="card"><span className="muted">Đợt đã công bố</span><strong>{overview.campaigns}</strong></article>
      <article className="card"><span className="muted">Đang tiếp nhận</span><strong>{overview.open}</strong></article>
      <article className="card"><span className="muted">Lượt được giao phiếu</span><strong>{overview.invited}</strong></article>
      <article className="card"><span className="muted">Phiếu đã nộp</span><strong>{overview.responses}</strong><small>{overview.rate}% số lượt được giao</small></article>
    </section>
    <section className="card admin-results-faculties"><h2>Theo khoa và khảo sát toàn trường</h2><p className="muted">Số liệu là lượt giao và lượt nộp qua các đợt, một sinh viên có thể tham gia nhiều đợt.</p>
      <div className="admin-results-group-list">{overview.groups.map(g => <Link key={g.id} href={query({ facultyId: g.id, campaign: undefined, page: undefined }) + "#danh-sach"} className="admin-results-group"><span><strong>{g.name}</strong><small>{g.campaigns} đợt · {g.responses}/{g.invited} phiếu</small></span><span className="admin-results-group-bar" aria-hidden="true"><span style={{ width: `${Math.min(100, g.invited ? g.responses / g.invited * 100 : 0)}%` }}/></span><strong>{g.invited ? Math.round(g.responses / g.invited * 100) : 0}%</strong></Link>)}{!overview.groups.length && <p className="muted">Chưa có đợt nào được công bố.</p>}</div>
    </section>
    <section id="danh-sach" className="admin-results-list"><h2>Chọn đợt để xem kết quả</h2><form method="get" className="card admin-results-filters" aria-label="Lọc kết quả khảo sát"><label className="field">Khoa<select className="input" name="facultyId" defaultValue={p.facultyId ?? ""}><option value="">Tất cả khoa và toàn trường</option><option value="university">Khảo sát toàn trường</option><option value="legacy">Đợt cũ</option>{faculties.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}</select></label><label className="field">Học kỳ<select className="input" name="semesterId" defaultValue={p.semesterId ?? ""}><option value="">Tất cả học kỳ</option>{semesters.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label className="field">Trạng thái<select className="input" name="phase" defaultValue={phase}><option value="">Tất cả</option><option value="OPEN">Đang tiếp nhận</option><option value="SCHEDULED">Chờ bắt đầu</option><option value="EXPIRED">Hết hạn</option><option value="CLOSED">Đã đóng</option></select></label><label className="field">Tên đợt<input className="input" name="q" type="search" maxLength={100} defaultValue={p.q ?? ""} placeholder="Tìm đợt khảo sát"/></label><button className="button secondary">Lọc</button><Link className="text-button" href="/admin/results#danh-sach">Xóa bộ lọc</Link></form>
      <p className="muted">{visible.length} đợt phù hợp · trang {page}/{Math.max(1, Math.ceil(visible.length / 20))}</p>
      <div className="admin-results-rows">{rows.map(c => { const state = campaignPhase(c, now); return <Link key={c.id} href={query({ campaign: c.id, page: String(page) }) + "#ket-qua"} className={`card admin-results-row${selected?.id === c.id ? " is-selected" : ""}`} aria-current={selected?.id === c.id ? "true" : undefined}><span><strong>{c.title}</strong><small>{c.scope === "UNIVERSITY" ? "Toàn trường" : c.faculty?.name ?? "Đợt cũ"} · {c.semester?.name ?? "Chưa có học kỳ"}</small></span><span className="pill" data-phase={state}>{campaignPhaseLabels[state]}</span><span className="admin-results-row-count"><strong>{c._count.submissions}/{c._count.participations}</strong><small>phiếu đã nộp</small></span><span aria-hidden="true">→</span></Link>; })}{!rows.length && <p className="card muted">Không có đợt phù hợp. Thử đổi bộ lọc.</p>}</div>
      {visible.length > 20 && <nav className="actions admin-results-pagination" aria-label="Trang danh sách đợt">{page > 1 && <Link className="button secondary" href={query({ page: String(page - 1), campaign: undefined }) + "#danh-sach"}>← Trước</Link>}{page * 20 < visible.length && <Link className="button secondary" href={query({ page: String(page + 1), campaign: undefined }) + "#danh-sach"}>Sau →</Link>}</nav>}
    </section>
    {selected && <section id="ket-qua" className="admin-results-detail"><div className="section-heading"><div><p className="eyebrow">Chi tiết đợt khảo sát</p><h2>{selected.title}</h2><p className="muted">{selected._count.submissions} phiếu đã nộp · cập nhật sau mỗi 15 giây</p></div><div className="actions"><Link className="button secondary" href={`/admin/campaigns/${selected.id}/report`}>Tiến độ theo lớp</Link><Link className="button secondary" href={`/admin/campaigns/${selected.id}/responses?view=individual`}>Xem từng phiếu</Link></div></div>{error ? <p className="notice" role="status">{error}</p> : report && <ReportViewer key={report.id} report={report} questionDetails/>}</section>}
  </AppShell>;
}
