import {students,teachers,classes,faculties,groups,courses,semesters,datasetPassword} from "./sustainable-data";
export function datasetGuide(){
 let text=`# Bộ dữ liệu nền 300 người dùng\n\nĐăng nhập: http://localhost:3005/login\n\n270 sinh viên, 30 giảng viên gồm 5 trưởng khoa. Mật khẩu tài khoản mẫu: ${datasetPassword}. Admin giữ nguyên thông tin và mật khẩu, không nằm trong danh sách này.\n\nCác hồ sơ là mô phỏng, riêng thông tin học tập Phạm Minh Nhật theo mẫu cung cấp. Email sinh viên dùng làm tên đăng nhập, không khẳng định hộp thư thực sự tồn tại. Email giảng viên dùng miền example.invalid, không gửi được thư. Danh sách tài khoản này không chứa thông tin định danh riêng trong hồ sơ.\n\n5 khoa, 15 lớp, 3 hệ học, 2 học kỳ, 50 môn, 120 lớp học phần. Mỗi lớp có 18 sinh viên và học 4 môn mỗi học kỳ. Có 5 mẫu và 12 đợt nháp, chưa công bố, chưa có phiếu trả lời. Mười môn dự phòng chưa mở lớp để thử tạo lớp học phần mới.\n\n`;
 for(const faculty of faculties){
  text+=`## ${faculty.name}\n\n| Mã | Họ tên | Vai trò | Email đăng nhập | Mật khẩu |\n|---|---|---|---|---|\n`;
  for(const t of teachers.filter(t=>t.facultyId===faculty.id))text+=`| ${t.code} | ${t.name} | ${t.dean?"Trưởng khoa + Giảng viên":"Giảng viên"} | ${t.email} | ${datasetPassword} |\n`;
  for(const home of classes.filter(c=>c.facultyId===faculty.id)){
   text+=`\n### ${home.code} — ${home.name}\n\n| MSSV | Họ tên | Email đăng nhập | Mật khẩu |\n|---|---|---|---|\n`;
   for(const s of students.filter(s=>s.academicClassId===home.id))text+=`| ${s.code} | ${s.name} | ${s.email} | ${datasetPassword} |\n`;
   text+="\n| Học kỳ | Môn học | Lớp học phần | Giảng viên |\n|---|---|---|---|\n";
   for(const g of groups.filter(g=>g.academicClassId===home.id))text+=`| ${semesters.find(s=>s.id===g.semesterId)!.name} | ${courses.find(c=>c.id===g.courseId)!.name} | ${g.code} | ${teachers.find(t=>t.profileId===g.lecturerId)!.name} |\n`;
  }
 }
 return text;
}

