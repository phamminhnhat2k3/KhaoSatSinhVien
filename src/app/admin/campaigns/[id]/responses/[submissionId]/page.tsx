import Link from "next/link";
import { notFound } from "next/navigation";
import { Role } from "@prisma/client";
import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/access";
import { db } from "@/lib/db";
import { questionTypes } from "@/modules/templates/rules";
import { displayAnswer } from "@/modules/reporting/answers";
import { assignedQuestions } from "@/modules/response/questions";

export default async function SubmissionPage({ params }: { params: Promise<{ id: string; submissionId: string }> }) {
  const user = await requireUser(Role.ADMIN);
  const { id, submissionId } = await params;
  const submission = await db.submission.findFirst({ where: { id: submissionId, campaignId: id }, select: { submittedAt: true, answers: { select: { questionId: true, value: true, lecturerId:true,lecturer:{select:{user:{select:{name:true}}}},courseId: true, course: { select: { code: true, name: true } } } }, campaign: { select: { evaluationMode:true,title: true, template: { select: { questions: { orderBy: { position: "asc" }, include: { options: { orderBy: { position: "asc" } } } } } }, courseTemplate: { select: { questions: { orderBy: { position: "asc" }, include: { options: { orderBy: { position: "asc" } } } } } } } } } });
  if (!submission) notFound();
  const answers = new Map(submission.answers.map(a => [a.lecturerId?`${a.courseId}:${a.lecturerId}:${a.questionId}`:a.courseId ? `${a.courseId}:${a.questionId}` : a.questionId, a.value]));
  const courses = [...new Map(submission.answers.filter(a => a.courseId && a.course).map(a => [a.courseId!, { courseId: a.courseId!, course: a.course! }])).values()].sort((a, b) => a.course.code.localeCompare(b.course.code));
  const teachings=[...new Map(submission.answers.filter(a=>a.courseId&&a.course&&a.lecturerId&&a.lecturer).map(a=>[`${a.courseId}:${a.lecturerId}`,{courseId:a.courseId!,course:a.course!,lecturerId:a.lecturerId!,lecturer:a.lecturer!}])).values()];
  const questions = assignedQuestions(submission.campaign, courses,teachings);
  return <AppShell name={user.name} role="Quản trị viên" wide>
    <Link className="text-button" href={`/admin/campaigns/${id}/responses?view=individual`}>← Từng phiếu ẩn danh</Link>
    <p className="eyebrow">Chi tiết bài đánh giá</p><h1>{submission.campaign.title}</h1>
    <p className="muted">Đã gửi lúc {submission.submittedAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p>
    <p className="notice">Phiếu ẩn danh · Chỉ hiển thị nội dung đã nộp.</p>
    <div className="stack">{questions.map((q, i) => <article className="card" key={q.id}><span className="pill">{q.sectionTitle} · {questionTypes[q.type]}</span><h2>{i + 1}. {q.content}</h2><div className="submitted-answer">{displayAnswer(q, answers.get(q.id))}</div></article>)}</div>
  </AppShell>;
}
