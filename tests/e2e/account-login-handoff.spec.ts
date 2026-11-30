import {test,expect} from "@playwright/test";
import {PrismaClient} from "@prisma/client";
import {hash} from "argon2";
import {students,datasetPassword} from "../../prisma/sustainable-data";
test("chọn tài khoản mẫu đăng xuất admin và chỉ điền sẵn biểu mẫu một lần",async({page})=>{
 test.skip(!process.env.ISOLATED_FEATURE_DB,"Dùng database nghiệm thu riêng.");
 const db=new PrismaClient();
 try{
 expect(new URL(process.env.DATABASE_URL!).pathname).toBe(`/${process.env.ISOLATED_FEATURE_DB}`);
 const passwordHash=await hash(datasetPassword),sample=students[0];
 await db.user.create({data:{email:"handoff-admin@example.invalid",name:"Admin test",passwordHash,roles:{create:{role:"ADMIN"}}}});
 await db.user.create({data:{email:sample.email,name:sample.name,passwordHash,student:{create:{studentCode:sample.code}},roles:{create:{role:"STUDENT"}}}});
 await page.goto("/login");await page.getByLabel("Email",{exact:true}).fill("handoff-admin@example.invalid");await page.getByLabel("Mật khẩu",{exact:true}).fill(datasetPassword);await page.getByRole("button",{name:"Đăng nhập",exact:true}).click();await expect(page).toHaveURL(/\/admin$/);
 await page.goto(`/accounts?q=${sample.email}`);
 await page.getByRole("button",{name:"Dùng tài khoản này",exact:true}).click();
 await expect(page).toHaveURL(/\/login$/);
 await expect(page.getByLabel("Email",{exact:true})).toHaveValue(sample.email);
 await expect(page.getByLabel("Mật khẩu",{exact:true})).toHaveValue(datasetPassword);
 expect(await page.evaluate(()=>sessionStorage.getItem("survey-demo-login"))).toBeNull();
 await page.getByRole("button",{name:"Đăng nhập",exact:true}).click();await expect(page).toHaveURL(/\/student$/);await expect(page.locator("h1")).toBeVisible();
 await page.context().clearCookies();await page.goto("/login");await expect(page.getByLabel("Mật khẩu",{exact:true})).toHaveValue("");
 await db.user.update({where:{email:sample.email},data:{active:false}});
 await page.goto(`/accounts?q=${sample.email}`);await expect(page.getByRole("button",{name:"Dùng tài khoản này"})).toHaveCount(0);
 }finally{await db.$disconnect();}
});

