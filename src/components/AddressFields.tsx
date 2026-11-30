"use client";
import {useEffect,useState} from "react";
import {streetAddress} from "@/modules/profile/address";
type Division={code:number;name:string};
function PlacePicker({title,initialProvince,initialWard,provinceField,wardField,combinedField,original=""}:{title:string;initialProvince:string;initialWard:string;provinceField?:string;wardField?:string;combinedField?:string;original?:string}){
 const [province,setProvince]=useState(initialProvince),[ward,setWard]=useState(initialWard),[changed,setChanged]=useState(false);
 const [provinces,setProvinces]=useState<Division[]>([]),[wards,setWards]=useState<Division[]>([]),[error,setError]=useState(""),[loading,setLoading]=useState(false),[fallback,setFallback]=useState(false),[retry,setRetry]=useState(0);
 useEffect(()=>{const controller=new AbortController();fetch("/api/locations",{signal:controller.signal}).then(async r=>{if(!r.ok)throw new Error();return r.json();}).then(data=>{setProvinces(data.items);if(data.fallback)setFallback(true);}).catch(()=>{if(!controller.signal.aborted)setError("Chưa tải được danh mục. Thông tin cũ vẫn được giữ lại.");});return()=>controller.abort();},[retry]);
 const code=provinces.find(p=>p.name===province)?.code;
 useEffect(()=>{
  if(!code){setWards([]);setLoading(false);return;}
  const controller=new AbortController();setLoading(true);setError("");setWards([]);
  fetch(`/api/locations?province=${code}`,{signal:controller.signal}).then(async r=>{if(!r.ok)throw new Error();return r.json();}).then(data=>{setWards(data.items);if(data.fallback)setFallback(true);}).catch(()=>{if(!controller.signal.aborted)setError("Chưa tải được phường / xã. Vui lòng thử lại.");}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});
  return()=>controller.abort();
 },[code,retry]);
 return <fieldset className="profile-address-fields"><legend>{title}</legend>
 {provinceField&&<input type="hidden" name={provinceField} value={province}/>}{wardField&&<input type="hidden" name={wardField} value={ward}/>}{combinedField&&<input type="hidden" name={combinedField} value={changed?(ward?`${ward}, ${province}`:province):original}/>}
 <div className="form-columns profile-fields"><label className="field">{title} — Tỉnh / thành<select className="input" value={province} onChange={e=>{setProvince(e.target.value);setWard("");setChanged(true);}}><option value="">Chọn tỉnh / thành</option>{province&&!provinces.some(p=>p.name===province)&&<option value={province}>{province} (đang lưu)</option>}{provinces.map(p=><option key={p.code} value={p.name}>{p.name}</option>)}</select></label>
 <label className="field">{title} — Phường / xã<select className="input" value={ward} disabled={!code||loading||!wards.length} onChange={e=>{setWard(e.target.value);setChanged(true);}}><option value="">{loading?"Đang tải…":"Chọn phường / xã"}</option>{ward&&!wards.some(w=>w.name===ward)&&<option value={ward}>{ward} (đang lưu)</option>}{wards.map(w=><option key={w.code} value={w.name}>{w.name}</option>)}</select></label></div>
 {original&&!changed&&!initialProvince&&<p className="muted">Đang lưu: {original}. Chọn lại địa bàn khi cần cập nhật.</p>}
 {fallback&&<p className="muted">Đang dùng danh mục dự phòng.</p>}{error&&<p role="status">{error} <button className="text-button" type="button" onClick={()=>{setError("");setRetry(n=>n+1);}}>Tải lại</button></p>}
 </fieldset>;
}
export function AddressFields({details}:{details:Record<string,string>}){
 const parts=(details.hometown??"").split(", ");
 const hometownProvince=parts.length>1?parts.at(-1)!:/^(Thành phố|Tỉnh) /.test(parts[0])?parts[0]:"",hometownWard=parts.length>1?parts.slice(0,-1).join(", "):"";
 return <><PlacePicker title="Quê quán" initialProvince={hometownProvince} initialWard={hometownWard} combinedField="hometown" original={details.hometown??""}/>
 <PlacePicker title="Nơi cư trú hiện tại" initialProvince={details.province??""} initialWard={details.ward??""} provinceField="province" wardField="ward"/>
 <div className="form-columns profile-fields"><label className="field">Quốc gia<input className="input" name="country" value="Việt Nam" readOnly/></label><label className="field">Địa chỉ chi tiết<input className="input" name="address" maxLength={300} defaultValue={streetAddress(details)} placeholder="Số nhà, tên đường, tổ / thôn"/></label></div>
 <p className="muted">Chọn địa bàn theo danh mục hiện hành. Địa chỉ chi tiết không cần lặp lại phường / xã và tỉnh / thành. Nơi sinh và nơi đăng ký khai sinh giữ theo giấy tờ gốc.</p></>;
}


