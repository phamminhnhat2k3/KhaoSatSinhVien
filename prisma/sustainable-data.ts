import { demoFaculties } from "./demo-data";
import { completeTemplates } from "./complete-demo-data";
export const datasetPassword = "vitrung65";
export const datasetTemplates = completeTemplates;
export const faculties = demoFaculties.map(f => ({ id: `base-faculty-${f.code}`, code:f.code, name:f.name }));
export const semesters = [
 { id:"base-semester-1", name:"Học kỳ 1 · 2026–2027", startsAt:new Date("2026-08-24T00:00:00+07:00"), endsAt:new Date("2027-01-31T23:59:59+07:00") },
 { id:"base-semester-2", name:"Học kỳ 2 · 2026–2027", startsAt:new Date("2027-02-01T00:00:00+07:00"), endsAt:new Date("2027-06-30T23:59:59+07:00") }
];
const systems=["REGULAR","PART_TIME","DISTANCE"];
const systemNames=["Chính quy","Vừa học vừa làm","Đào tạo từ xa"];
export const classes=faculties.flatMap((f,fi)=>systems.map((educationSystem,index)=>({
 id:`base-class-${f.code}-${index}`, facultyId:f.id, educationSystem,
 code:fi===0&&index===1?"24LC10SP3":`24${f.code}-${["CQ","VLVH","TX"][index]}01`,
 name:`${f.name} khóa 2024 · ${systemNames[index]}`
})));
const surnames=["Nguyễn","Trần","Lê","Phạm","Hoàng","Võ","Đặng","Bùi","Đỗ","Hồ","Ngô","Dương","Lý","Phan","Vũ"];
const givenNames=["Minh Anh","Quốc Bảo","Hoàng Phúc","Thảo Linh","Thanh Tùng","Ngọc Hà","Văn Hùng","Thùy Dương","Minh Quân","Thành Đạt","Thu Hạnh","Gia Huy","Ngọc Trâm","Đức Khang","Bảo Ngọc","Quốc Việt","Khánh An","Minh Châu"];
const fullName=(index:number)=>`${surnames[Math.floor(index/givenNames.length)%surnames.length]} ${givenNames[index%givenNames.length]}`;
export const teachers=faculties.flatMap((f,fi)=>Array.from({length:6},(_,i)=>({
 id:`base-user-teacher-${f.code}-${i+1}`, profileId:`base-teacher-${f.code}-${i+1}`, code:`GV${String(fi+1).padStart(2,"0")}${String(i+1).padStart(3,"0")}`,
 name:fullName(80+fi*6+i), email:`gv.${f.code.toLowerCase()}${String(i+1).padStart(2,"0")}@example.invalid`, facultyId:f.id, dean:i===0,
 bio:`Hồ sơ giảng viên mô phỏng · Khoa ${f.name}. Phân công thực dạy được quản lý theo từng học kỳ và lớp học phần.`
})));
export const students=classes.flatMap((home,ci)=>Array.from({length:18},(_,i)=>{
 const owner=home.code==="24LC10SP3"&&i===0;
 const code=owner?"24810119":String(24900001+ci*18+i);
 return { id:`base-user-student-${code}`,profileId:`base-student-${code}`,code,name:owner?"Phạm Minh Nhật":fullName(ci*18+i),email:`${code}@student.hcmute.edu.vn`,academicClassId:home.id,
 bio:`${owner?"Thông tin học tập theo mẫu cung cấp":"Hồ sơ mô phỏng"} · Khóa 2024 · ${home.name}. ${owner?"Chương trình K24LC10(3), liên thông cao đẳng, đơn vị quản lý đào tạo VLVH. ":""}Phân công môn học theo lớp và học kỳ.` };
}));
export const courses=faculties.flatMap((f,fi)=>demoFaculties[fi].subjects.map((name,i)=>({id:`base-course-${f.code}-${i+1}`,code:`${f.code}${101+i}`,name,facultyId:f.id})));
export const groups=classes.flatMap((home,ci)=>semesters.flatMap((semester,si)=>courses.filter(c=>c.facultyId===home.facultyId).slice(si*4,si*4+4).map((course,i)=>({
 id:`base-group-${ci}-${si}-${i}`,code:`${course.code}-${home.code}-HK${si+1}`,courseId:course.id,semesterId:semester.id,educationSystem:home.educationSystem,capacity:18,academicClassId:home.id,
 lecturerId:teachers.filter(t=>t.facultyId===home.facultyId)[(ci%3+i+si*2)%6].profileId
}))));
