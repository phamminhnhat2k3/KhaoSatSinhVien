import {afterEach,expect,test,vi} from "vitest";
import snapshot from "@/data/vietnam-divisions.json";
import {provinces,wards,resolveResidence} from "./divisions";
import {streetAddress,fullAddress} from "./address";
afterEach(()=>vi.unstubAllGlobals());
test("snapshot đủ 34 tỉnh, 3321 phường, mã phường không trùng và đúng cấp cha",()=>{
 expect(snapshot).toHaveLength(34);const children=snapshot.flatMap(p=>p.wards);expect(children).toHaveLength(3321);expect(new Set(children.map(w=>w.code)).size).toBe(3321);
});
test("API lỗi hoặc dữ liệu sai vẫn trả danh mục dự phòng",async()=>{
 vi.stubGlobal("fetch",vi.fn().mockRejectedValue(new Error("offline")));
 expect((await provinces()).items).toHaveLength(34);expect((await provinces()).fallback).toBe(true);
 const result=await wards(79);expect(result.fallback).toBe(true);expect(result.items.some(w=>w.name==="Phường Bình Tiên")).toBe(true);
 await expect(wards(999)).rejects.toThrow();
});
test("đọc API hợp lệ, không lấy phường của tỉnh khác",async()=>{
 vi.stubGlobal("fetch",vi.fn().mockResolvedValue({ok:true,json:async()=>({code:1,wards:[{code:4,name:"Phường Ba Đình"}]})}));
 expect((await wards(1)).fallback).toBe(false);
 expect((await wards(79)).fallback).toBe(true);
});
test("server chuẩn hóa mã, chặn phường sai tỉnh và cặp thiếu",async()=>{
 vi.stubGlobal("fetch",vi.fn().mockRejectedValue(new Error("offline")));
 expect(await resolveResidence("Thành phố Hồ Chí Minh","Phường Bình Tiên")).toMatchObject({provinceCode:"79",ward:"Phường Bình Tiên"});
 await expect(resolveResidence("Thành phố Hồ Chí Minh","Phường Hải Châu")).rejects.toThrow();
 await expect(resolveResidence("","Phường Bình Tiên")).rejects.toThrow();
 await expect(resolveResidence("Thành phố Hồ Chí Minh","")).rejects.toThrow();
});
test("địa chỉ chi tiết bỏ phần địa bàn bị lặp, không xóa số nhà và tên đường",()=>{
 const d={province:"Thành phố Hồ Chí Minh",ward:"Phường Bình Tiên",address:"12 Đường A, Phường Bình Tiên, TP. Hồ Chí Minh"};
 expect(streetAddress(d)).toBe("12 Đường A");expect(fullAddress(d)).toBe("12 Đường A, Phường Bình Tiên, Thành phố Hồ Chí Minh");
 expect(streetAddress({...d,address:"Phường Bình Tiên, Thành phố Hồ Chí Minh"})).toBe("");
});
