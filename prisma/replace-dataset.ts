import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { hash,verify } from "argon2";
import { PrismaClient } from "@prisma/client";
import { backupAndVerify } from "./demo-backup";
import { replaceDataset } from "./sustainable-service";
import { students,teachers,datasetPassword } from "./sustainable-data";
import { datasetGuide } from "./sustainable-guide";
const db=new PrismaClient();
async function main(){
 const source=new URL(process.env.DATABASE_URL!);
 assert(["localhost","127.0.0.1","::1","[::1]"].includes(source.hostname),"Script chỉ thay dữ liệu trên MySQL local.");
 if(!process.argv.includes("--apply")){console.log("Kế hoạch: sao lưu và khôi phục thử, giữ nguyên Admin, thay nghiệp vụ bằng 300 tài khoản, 12 đợt nháp, không tạo phản hồi. Dùng --apply để thực hiện.");return;}
 const backup=await backupAndVerify(db);
 console.log(`Sao lưu đã khôi phục thử: ${backup.directory}`);
 const hashes=new Map<string,string>();
 for(const account of [...students,...teachers]) hashes.set(account.id,await hash(datasetPassword));
 const result=await replaceDataset(db,hashes);
 for(const account of [...students,...teachers]){
  const user=await db.user.findUniqueOrThrow({where:{id:account.id}});
  assert(await verify(user.passwordHash,datasetPassword));
 }
 const guide=datasetGuide();
 writeFileSync("TAI_KHOAN_MAU.md",guide,"utf8");
 writeFileSync(join(backup.directory,"TAI_KHOAN_MAU_MOI.md"),guide,"utf8");
 writeFileSync(join(backup.directory,"replacement-summary.json"),JSON.stringify(result,null,2),"utf8");
 console.log(JSON.stringify({...result,verifiedPasswords:300,backup:backup.directory}));
}
main().catch(e=>{console.error(e instanceof Error?e.message:"Không thay được dữ liệu.");process.exitCode=1;}).finally(()=>db.$disconnect());
