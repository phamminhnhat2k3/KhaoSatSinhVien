import {test,expect} from "vitest";
import {personalDetailsSchema,readProfileDetails,displayProfileValue,personalFields,studentFields,lecturerFields} from "../src/modules/profile/details";
import {studentDetails,teacherDetails} from "./profile-data";
import {students,teachers} from "./sustainable-data";
test("300 hồ sơ có đủ nhóm thông tin, dữ liệu cá nhân mô phỏng hợp lệ",()=>{
 for(const s of students){const details=studentDetails(s);expect(personalDetailsSchema.safeParse(details).success).toBe(true);for(const f of [...personalFields,...studentFields])expect(details).toHaveProperty(f.key);}
 for(const t of teachers){const details=teacherDetails(t);expect(personalDetailsSchema.safeParse(details).success).toBe(true);for(const f of [...personalFields,...lecturerFields])expect(details).toHaveProperty(f.key);}
});
test("kiểm tra ngày sinh, CCCD và email, loại các trường học vụ khỏi cập nhật cá nhân",()=>{
 const details=studentDetails(students[0]);
 expect(personalDetailsSchema.safeParse({...details,dateOfBirth:"2026-02-30"}).success).toBe(false);
 expect(personalDetailsSchema.safeParse({...details,dateOfBirth:"2999-01-01"}).success).toBe(false);
 expect(personalDetailsSchema.safeParse({...details,identityNumber:"abc"}).success).toBe(false);
 expect(personalDetailsSchema.safeParse({...details,personalEmail:"bad"}).success).toBe(false);
 expect(personalDetailsSchema.parse({...details,cohort:"Khóa khác",roles:["ADMIN"]})).not.toHaveProperty("cohort");
 expect(readProfileDetails(null)).toEqual({});expect(displayProfileValue("dateOfBirth","2003-05-30")).toBe("30/05/2003");
});
