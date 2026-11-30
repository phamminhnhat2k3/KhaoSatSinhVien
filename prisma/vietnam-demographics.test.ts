import {test,expect} from "vitest";
import {students,classes} from "./sustainable-data";
import {studentDetails} from "./profile-data";
import {vietnamLocations,fixtureEthnicities} from "./vietnam-demographics";
test("dữ liệu dùng địa danh có thật, đúng cặp phường và tỉnh, đủ ca lọc giao nhau ở từng lớp",()=>{
 const rows=students.map(s=>({...s,...studentDetails(s)}));
 for(const r of rows){
  expect(vietnamLocations.some(l=>l.province===r.province&&l.ward===r.ward)).toBe(true);
  expect(fixtureEthnicities).toContain(r.ethnicity);
  expect(`${r.address} ${r.hometown} ${r.ward}`).not.toMatch(/mô phỏng/i);
 }
 for(const c of classes){const members=rows.filter(r=>r.academicClassId===c.id);
  expect(members.some(r=>r.province==="Thành phố Hồ Chí Minh")).toBe(true);
  expect(members.some(r=>r.province!=="Thành phố Hồ Chí Minh")).toBe(true);
  expect(members.some(r=>r.ethnicity!=="Kinh")).toBe(true);
  expect(members.some(r=>r.ethnicity!=="Kinh"&&r.province!=="Thành phố Hồ Chí Minh")).toBe(true);
 }
});
