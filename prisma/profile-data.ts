import {classes,faculties,students,teachers} from "./sustainable-data";
function personal(index:number,teacher=false){
 return {dateOfBirth:`${teacher?1978+index%13:2002+index%4}-${String(index%12+1).padStart(2,"0")}-${String(index%27+1).padStart(2,"0")}`,birthplace:["TP. Hồ Chí Minh","Đồng Nai","Đà Nẵng","Cần Thơ","Bình Dương"][index%5],birthRegistrationPlace:"Địa điểm đăng ký khai sinh mô phỏng",gender:index%2?"Nữ":"Nam",identityNumber:`MP${teacher?"GV":""}${String(10000000+index)}`.replace("GV","9"),ethnicity:"Kinh",religion:"Không",country:"Việt Nam",province:"TP. Hồ Chí Minh",ward:"Phường mô phỏng",address:`Địa chỉ mô phỏng số ${index+1}, dùng kiểm thử hồ sơ`,personalEmail:`${teacher?"teacher":"student"}${index+1}@example.invalid`};
}
export function studentDetails(s:typeof students[number]){
 const index=students.findIndex(a=>a.id===s.id),home=classes.find(c=>c.id===s.academicClassId)!;
 return {...personal(index),cohort:"Khóa 2024",admissionDate:"2024-12-30",trainingType:home.educationSystem==="REGULAR"?"Chính quy":home.educationSystem==="PART_TIME"?"Vừa học vừa làm — liên thông cao đẳng":"Đào tạo từ xa",curriculum:home.code==="24LC10SP3"?"K24LC10(3)":`K24-${faculties.find(f=>f.id===home.facultyId)!.code}-${home.educationSystem}`,trainingOffice:home.educationSystem==="PART_TIME"?"Phòng Đào tạo (VLVH)":"Phòng Đào tạo",major:faculties.find(f=>f.id===home.facultyId)!.name,academicPeriod:"01/2025 – 07/2027",trainingDeadline:"2024 – 2029"};
}
export function teacherDetails(t:typeof teachers[number]){
 const index=teachers.findIndex(a=>a.id===t.id),faculty=faculties.find(f=>f.id===t.facultyId)!;
 return {...personal(index,true),staffStartDate:`${2010+index%10}-09-01`,qualification:t.dean?"Tiến sĩ":"Thạc sĩ",academicTitle:"Chưa có",specialization:faculty.name,position:t.dean?"Trưởng khoa":"Giảng viên",unit:`Bộ môn ${faculty.name} (mô phỏng)`,office:`Phòng làm việc mô phỏng ${201+index}`,officeHours:"Thứ 3, 14:00–16:00 (lịch mô phỏng)"};
}
