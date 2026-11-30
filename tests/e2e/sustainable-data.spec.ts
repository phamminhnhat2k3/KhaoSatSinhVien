import {expect,test} from "@playwright/test";
import {PrismaClient} from "@prisma/client";
import {hash} from "argon2";
import {replaceDataset} from "../../prisma/sustainable-service";
import {students,teachers,datasetPassword} from "../../prisma/sustainable-data";
import {publishToAudience} from "../../src/modules/survey-campaign/audience";
test("bộ 300 người giữ nguyên Admin, chỉ tạo nháp, giao đúng môn và đăng nhập bốn vai trò",async({page})=>{
 test.skip(!process.env.ISOLATED_FEATURE_DB,"Chỉ thay dữ liệu trên database thử riêng.");test.setTimeout(180000);
 expect(new URL(process.env.DATABASE_URL!).pathname).toBe(`/${process.env.ISOLATED_FEATURE_DB}`);
 const db=new PrismaClient();
 try{
 const adminHash=await hash("Admin-test-password-Only!");const passwordHash=await hash(datasetPassword);
 const admin=await db.user.create({data:{name:"Admin thử",email:"base-admin@example.invalid",passwordHash:adminHash,roles:{create:{role:"ADMIN"}}}});
 const old=await db.user.create({data:{name:"Dữ liệu cũ",email:"old@example.invalid",passwordHash}});
 const result=await replaceDataset(db,new Map([...students,...teachers].map(a=>[a.id,passwordHash])));
 expect(result.students).toBe(270);expect(await db.user.findUnique({where:{id:old.id}})).toBeNull();
 expect((await db.user.findUniqueOrThrow({where:{id:admin.id}})).passwordHash).toBe(adminHash);
 expect(await db.surveyCampaign.count({where:{status:"DRAFT"}})).toBe(12);expect(await db.submission.count()).toBe(0);expect(await db.surveyParticipation.count()).toBe(0);
 const campaign=await db.surveyCampaign.findFirstOrThrow({where:{facultyId:"base-faculty-CNTT",semesterId:"base-semester-1"}});
 await db.$transaction(tx=>publishToAudience(tx,campaign.id));
 const recipients=await db.surveyParticipation.findMany({where:{campaignId:campaign.id},include:{teachings:true,student:true}});
 expect(recipients).toHaveLength(54);for(const p of recipients){expect(p.teachings).toHaveLength(4);expect(new Set(p.teachings.map(t=>t.courseId)).size).toBe(4);}
 for(const [email,password,url] of [[admin.email,"Admin-test-password-Only!","admin"],[students[0].email,datasetPassword,"student"],[teachers[1].email,datasetPassword,"lecturer"],[teachers[0].email,datasetPassword,"dean"]]){
  await page.context().clearCookies();await page.goto("/login");await page.getByLabel("Email",{exact:true}).fill(email);await page.getByLabel("Mật khẩu",{exact:true}).fill(password);await page.getByRole("button",{name:"Đăng nhập",exact:true}).click();await expect(page).toHaveURL(new RegExp(`/${url}$`));
 }
 }finally{await db.$disconnect();}
});
