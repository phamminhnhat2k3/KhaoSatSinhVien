import { z } from "zod";

export const personalFields = [
 {key:"dateOfBirth",label:"Ngày sinh",type:"date"}, {key:"hometown",label:"Quê quán"}, {key:"birthplace",label:"Nơi sinh"}, {key:"birthRegistrationPlace",label:"Nơi đăng ký khai sinh"},
 {key:"gender",label:"Giới tính"}, {key:"identityNumber",label:"CMND / CCCD"}, {key:"ethnicity",label:"Dân tộc"}, {key:"religion",label:"Tôn giáo"},
 {key:"country",label:"Quốc gia"}, {key:"province",label:"Tỉnh / thành"}, {key:"ward",label:"Phường / xã"}, {key:"address",label:"Địa chỉ liên lạc"}, {key:"personalEmail",label:"Email cá nhân",type:"email"}
] as const;
export const studentFields = [
 {key:"cohort",label:"Khóa học"}, {key:"admissionDate",label:"Ngày nhập học",type:"date"}, {key:"trainingType",label:"Loại hình đào tạo"},
 {key:"curriculum",label:"Chương trình đào tạo"}, {key:"trainingOffice",label:"Đơn vị quản lý đào tạo"}, {key:"major",label:"Ngành"},
 {key:"academicPeriod",label:"Niên khóa"}, {key:"trainingDeadline",label:"Thời hạn đào tạo"}
] as const;
export const lecturerFields = [
 {key:"staffStartDate",label:"Ngày vào công tác",type:"date"}, {key:"qualification",label:"Học vị"}, {key:"academicTitle",label:"Học hàm"},
 {key:"specialization",label:"Chuyên ngành"}, {key:"position",label:"Chức vụ"}, {key:"unit",label:"Bộ môn / đơn vị công tác"}, {key:"office",label:"Phòng làm việc"}, {key:"officeHours",label:"Lịch tiếp sinh viên"}
] as const;
export type DetailField = {key:string;label:string;type?:string};
const short=z.string().trim().max(200,"Thông tin tối đa 200 ký tự.");
const date=z.string().refine(v=>!v||(/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v),"Ngày không hợp lệ.");
export const personalDetailsSchema=z.object({
 dateOfBirth:date.refine(v=>!v||v<=new Date().toISOString().slice(0,10),"Ngày sinh không được ở tương lai."),hometown:short,birthplace:short,birthRegistrationPlace:short,gender:z.enum(["","Nam","Nữ","Khác","Không cung cấp"]),identityNumber:z.string().trim().max(30).refine(v=>!v||/^(?:\d{9}|\d{12}|MP[0-9]+)$/.test(v),"CMND / CCCD cần 9 hoặc 12 chữ số."),ethnicity:short,religion:short,
 country:short,province:short,ward:short,address:z.string().trim().max(300),personalEmail:z.union([z.literal(""),z.email("Email cá nhân không hợp lệ.")])
});
export function readProfileDetails(value:unknown):Record<string,string>{
 if(!value||typeof value!=="object"||Array.isArray(value))return {};
 return Object.fromEntries(Object.entries(value).filter(([,v])=>typeof v==="string")) as Record<string,string>;
}
export function displayProfileValue(key:string,value:string|undefined){
 if(!value)return "Chưa cập nhật";
 return ["dateOfBirth","admissionDate","staffStartDate"].includes(key)&&/^\d{4}-\d{2}-\d{2}$/.test(value)?value.split("-").reverse().join("/"):value;
}

