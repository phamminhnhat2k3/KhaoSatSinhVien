"use client";
import { useState } from "react";
import { signOut } from "next-auth/react";

export const demoLoginKey = "survey-demo-login";
export function DemoLoginButton({email,password}:{email:string;password:string}) {
 const [pending,setPending]=useState(false),[error,setError]=useState("");
 async function prepare(){
  setPending(true);setError("");
  try {
   // Check storage before ending the current session.
   sessionStorage.setItem(demoLoginKey,JSON.stringify({email,password,expiresAt:Date.now()+60000}));
   await signOut({redirect:false});
   window.location.assign("/login");
  }catch{sessionStorage.removeItem(demoLoginKey);setError("Không mở được trang đăng nhập. Vui lòng thử lại.");setPending(false);}
 }
 return <><button type="button" className="button secondary" disabled={pending} onClick={()=>void prepare()}>{pending?"Đang chuyển…":"Dùng tài khoản này"}</button>{error&&<p role="alert">{error}</p>}</>;
}
