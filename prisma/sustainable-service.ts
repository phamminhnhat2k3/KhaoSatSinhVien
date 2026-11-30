import {studentDetails,teacherDetails} from "./profile-data";
import assert from "node:assert/strict";
import type { PrismaClient } from "@prisma/client";
import { faculties,semesters,classes,teachers,students,courses,groups,datasetTemplates } from "./sustainable-data";
import { templateSchema } from "../src/modules/templates/rules";
import { saveCampaignDraft } from "../src/modules/survey-campaign/manage";

export async function replaceDataset(db:PrismaClient,hashes:Map<string,string>) {
 const admins=await db.user.findMany({where:{roles:{some:{role:"ADMIN"}}},orderBy:{id:"asc"}});
 const actor=admins.find(a=>a.active);
 assert(actor,"Phải có Admin đang hoạt động.");
 assert([...students,...teachers].every(a=>hashes.has(a.id)),"Thiếu mật khẩu tài khoản mẫu.");
 assert(admins.every(a=>![...students,...teachers].some(b=>b.email===a.email||b.id===a.id)),"Tài khoản mẫu trùng Admin.");
 for(const t of datasetTemplates) templateSchema.parse(t);
 const adminIds=admins.map(a=>a.id);
 return db.$transaction(async tx=>{
  await tx.resultNote.deleteMany();
  await tx.answer.deleteMany(); await tx.submission.deleteMany();
  await tx.participationTeaching.deleteMany(); await tx.participationCourse.deleteMany(); await tx.surveyParticipation.deleteMany();
  await tx.surveyTarget.deleteMany(); await tx.campaignCourse.deleteMany(); await tx.campaignAcademicClass.deleteMany(); await tx.surveyCampaign.deleteMany();
  await tx.questionOption.deleteMany(); await tx.question.deleteMany(); await tx.surveyTemplate.deleteMany();
  await tx.enrollment.deleteMany(); await tx.studentStudyPlan.deleteMany(); await tx.classStudyAssignment.deleteMany();
  await tx.courseTeaching.deleteMany(); await tx.courseClass.deleteMany(); await tx.course.deleteMany(); await tx.semester.deleteMany();
  await tx.studentProfile.deleteMany(); await tx.lecturerProfile.deleteMany(); await tx.academicClass.deleteMany(); await tx.faculty.deleteMany();
  await tx.notification.deleteMany(); await tx.auditLog.deleteMany();
  await tx.userRole.deleteMany({where:{OR:[{userId:{notIn:adminIds}},{role:{not:"ADMIN"}}]}});
  await tx.user.deleteMany({where:{id:{notIn:adminIds}}});
  await tx.faculty.createMany({data:faculties}); await tx.semester.createMany({data:semesters}); await tx.academicClass.createMany({data:classes});
  for(const t of teachers) await tx.user.create({data:{id:t.id,name:t.name,email:t.email,profileDetails:teacherDetails(t),phone:`000${String(1000000+teachers.indexOf(t))}`,bio:t.bio,department:faculties.find(f=>f.id===t.facultyId)!.name,passwordHash:hashes.get(t.id)!,roles:{create:t.dean?[{role:"LECTURER"},{role:"DEAN"}]:[{role:"LECTURER"}]},lecturer:{create:{id:t.profileId,lecturerCode:t.code,facultyId:t.facultyId}}}});
  for(const c of courses) await tx.course.create({data:{...c,lecturers:{connect:[...new Set(groups.filter(g=>g.courseId===c.id).map(g=>g.lecturerId))].map(id=>({id}))}}});
  for(const g of groups) {
   const {academicClassId,...data}=g;
   await tx.courseClass.create({data:{...data,teachingConfigured:true,teachings:{create:{lecturerId:g.lecturerId}}}});
   await tx.classStudyAssignment.create({data:{academicClassId,classId:g.id}});
  }
  for(const s of students) await tx.user.create({data:{id:s.id,name:s.name,email:s.email,profileDetails:studentDetails(s),phone:`000${String(2000000+students.indexOf(s))}`,bio:s.bio,department:faculties.find(f=>f.id===classes.find(c=>c.id===s.academicClassId)!.facultyId)!.name,passwordHash:hashes.get(s.id)!,roles:{create:{role:"STUDENT"}},student:{create:{id:s.profileId,studentCode:s.code,academicClassId:s.academicClassId}}}});
  for(const t of datasetTemplates) await tx.surveyTemplate.create({data:{id:t.id,title:t.title,questions:{create:t.questions.map((q,i)=>({...q,position:i+1,options:{create:q.options.map((o,j)=>({...o,position:j+1}))}}))}}});
  for(const semester of semesters) for(const f of [...faculties,null]) {
   await saveCampaignDraft(tx,actor.id,{title:`${f?.name??"Toàn trường"} · ${semester.name} · Bản nháp`,scope:f?"FACULTY":"UNIVERSITY",facultyId:f?.id??"",semesterId:semester.id,academicClassIds:f?classes.filter(c=>c.facultyId===f.id).map(c=>c.id):[],courseIds:f?[...new Set(groups.filter(g=>g.semesterId===semester.id&&courses.find(c=>c.id===g.courseId)?.facultyId===f.id).map(g=>g.courseId))]:[],templateId:f?"demo-mau-chung":"demo-mau-toan-truong",courseTemplateId:f?"demo-mau-giang-day":"",evaluationMode:f?"LECTURER":"COURSE",startsAt:semester.startsAt.toLocaleDateString("en-CA",{timeZone:"Asia/Ho_Chi_Minh"}),endsAt:semester.endsAt.toLocaleDateString("en-CA",{timeZone:"Asia/Ho_Chi_Minh"})});
  }
  assert.equal(await tx.user.count(),admins.length+300);
  assert.equal(await tx.studentProfile.count(),270); assert.equal(await tx.lecturerProfile.count(),30);
  assert.equal(await tx.surveyCampaign.count({where:{status:{not:"DRAFT"}}}),0);
  assert.equal(await tx.submission.count(),0); assert.equal(await tx.surveyParticipation.count(),0);
  assert.deepEqual(await tx.user.findMany({where:{id:{in:adminIds}},orderBy:{id:"asc"}}),admins,"Thông tin hoặc mật khẩu Admin thay đổi.");
  await tx.auditLog.create({data:{actorId:actor.id,action:"REPLACE_BASE_DATASET",entity:"System",entityId:"base-300-v1"}});
  return {admins:adminIds.length,students:270,teachers:30,faculties:5,classes:15,courses:50,groups:120,drafts:12};
 },{timeout:180000,maxWait:10000,isolationLevel:"Serializable"});
}


