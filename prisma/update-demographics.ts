import assert from "node:assert/strict";
import {PrismaClient} from "@prisma/client";
import {students,teachers} from "./sustainable-data";
import {demographicFixture} from "./vietnam-demographics";
import {readProfileDetails} from "../src/modules/profile/details";
import {backupAndVerify} from "./demo-backup";
const db=new PrismaClient();
async function main(){
 const url=new URL(process.env.DATABASE_URL!);assert(["localhost","127.0.0.1"].includes(url.hostname));
 await backupAndVerify(db);
 let updated=0;
 await db.$transaction(async tx=>{
  for(const accounts of [students,teachers])for(const [index,a] of accounts.entries()){
   const user=await tx.user.findUnique({where:{id:a.id}});if(!user)continue;
   // The owner supplied their actual details; do not infer their hometown or ethnicity.
   if(a.email==="24810119@student.hcmute.edu.vn")continue;
   await tx.user.update({where:{id:a.id},data:{profileDetails:{...readProfileDetails(user.profileDetails),...demographicFixture(index)}}});updated++;
  }
 },{timeout:60000});
 const rows=await db.user.findMany({where:{student:{isNot:null}},select:{profileDetails:true}});
 const records=rows.map(r=>readProfileDetails(r.profileDetails));
 console.log(JSON.stringify({updated,students:records.length,insideHcm:records.filter(r=>r.province==="Thành phố Hồ Chí Minh").length,outsideHcm:records.filter(r=>r.province!=="Thành phố Hồ Chí Minh").length,ethnicities:[...new Set(records.map(r=>r.ethnicity))]}));
}
main().catch(()=>{console.error("Không cập nhật được danh mục hồ sơ.");process.exitCode=1;}).finally(()=>db.$disconnect());
