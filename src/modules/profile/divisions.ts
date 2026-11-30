import { z } from "zod";
import snapshot from "@/data/vietnam-divisions.json";
const item=z.object({code:z.number().int().positive(),name:z.string().min(1).max(150)});
export type Division=z.infer<typeof item>;
async function request(path:string){
 const response=await fetch(`https://provinces.open-api.vn/api/v2/${path}`,{next:{revalidate:86400},signal:AbortSignal.timeout(4000)});
 if(!response.ok)throw new Error("Directory unavailable");return response.json();
}
export async function provinces(){
 try{return {items:z.array(item).min(1).parse(await request("p/")),fallback:false};}
 catch{return {items:snapshot.map(p=>({code:p.code,name:p.name})),fallback:true};}
}
export async function wards(code:number){
 const fallback=snapshot.find(p=>p.code===code);
 if(!fallback)throw new Error("Tỉnh / thành không hợp lệ.");
 try{const result=z.object({code:z.literal(code),wards:z.array(item).min(1)}).parse(await request(`p/${code}?depth=2`));return {items:result.wards,fallback:false};}
 catch{return {items:fallback.wards.map(w=>({code:w.code,name:w.name})),fallback:true};}
}
export async function resolveResidence(province:string,ward:string){
 if(!province&&!ward)return {province:"",ward:"",provinceCode:"",wardCode:""};
 const saved=snapshot.find(p=>p.name===province);
 const known=saved?.wards.find(w=>w.name===ward);
 if(saved&&known)return {province:saved.name,ward:known.name,provinceCode:String(saved.code),wardCode:String(known.code)};
 const p=(await provinces()).items.find(p=>p.name===province);
 if(!p)throw new Error("Vui lòng chọn tỉnh / thành từ danh mục.");
 const w=(await wards(p.code)).items.find(w=>w.name===ward);
 if(!w)throw new Error("Vui lòng chọn phường / xã thuộc tỉnh đã chọn.");
 return {province:p.name,ward:w.name,provinceCode:String(p.code),wardCode:String(w.code)};
}

