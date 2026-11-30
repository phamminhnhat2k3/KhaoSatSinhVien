import {currentUser} from "@/lib/access";
import {provinces,wards} from "@/modules/profile/divisions";
export async function GET(request:Request){
 if(!await currentUser())return Response.json({message:"Vui lòng đăng nhập."},{status:401});
 const code=new URL(request.url).searchParams.get("province");
 if(code!==null&&!/^\d{1,2}$/.test(code))return Response.json({message:"Mã tỉnh không hợp lệ."},{status:400});
 try{return Response.json(code===null?await provinces():await wards(Number(code)),{headers:{"Cache-Control":"private, max-age=3600"}});}
 catch{return Response.json({message:"Không tìm thấy địa bàn."},{status:400});}
}
