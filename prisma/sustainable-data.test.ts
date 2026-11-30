import {expect,test,vi} from "vitest";
import {faculties,classes,students,teachers,groups,courses,datasetTemplates} from "./sustainable-data";
import {replaceDataset} from "./sustainable-service";
import {templateSchema} from "../src/modules/templates/rules";
test("300 tài khoản riêng biệt, email sinh viên khớp MSSV và lớp mẫu VLVH",()=>{
 expect(students).toHaveLength(270);expect(teachers).toHaveLength(30);expect(teachers.filter(t=>t.dean)).toHaveLength(5);
 const accounts=[...students,...teachers];expect(new Set(accounts.map(a=>a.email)).size).toBe(300);expect(new Set(accounts.map(a=>a.id)).size).toBe(300);
 for(const s of students)expect(s.email).toBe(`${s.code}@student.hcmute.edu.vn`);
 const owner=students.find(s=>s.code==="24810119")!;
 expect(owner.name).toBe("Phạm Minh Nhật");expect(classes.find(c=>c.id===owner.academicClassId)).toMatchObject({code:"24LC10SP3",educationSystem:"PART_TIME",facultyId:faculties[0].id});
});
test("mỗi lớp có 18 sinh viên, 4 môn một kỳ, một giảng viên cùng khoa dạy mỗi lớp học phần",()=>{
 for(const home of classes){
  expect(students.filter(s=>s.academicClassId===home.id)).toHaveLength(18);
  for(const semesterId of ["base-semester-1","base-semester-2"]){
   const assigned=groups.filter(g=>g.academicClassId===home.id&&g.semesterId===semesterId);
   expect(assigned).toHaveLength(4);expect(new Set(assigned.map(g=>g.courseId)).size).toBe(4);
   for(const g of assigned){expect(teachers.find(t=>t.profileId===g.lecturerId)?.facultyId).toBe(home.facultyId);expect(g.educationSystem).toBe(home.educationSystem);expect(g.capacity).toBe(18);}
  }
 }
 expect(courses).toHaveLength(50);for(const t of teachers)expect(groups.some(g=>g.lecturerId===t.profileId)).toBe(true);
 for(const t of datasetTemplates)expect(()=>templateSchema.parse(t)).not.toThrow();
});
test("không có Admin thì dừng trước giao dịch xóa",async()=>{
 const db={user:{findMany:vi.fn().mockResolvedValue([])},$transaction:vi.fn()};
 await expect(replaceDataset(db as never,new Map())).rejects.toThrow("Admin đang hoạt động");expect(db.$transaction).not.toHaveBeenCalled();
});

test("trang accounts đọc đủ 300 mật khẩu mẫu, không có Admin",async()=>{
 const {datasetGuide}=await import("./sustainable-guide");
 const {accountPasswords}=await import("../src/app/accounts/passwords");
 const passwords=accountPasswords(datasetGuide());expect(passwords.size).toBe(300);
 for(const a of [...students,...teachers])expect(passwords.get(a.email)).toBe("vitrung65");
});
