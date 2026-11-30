import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {PrismaClient} from "@prisma/client";
import {students,teachers} from "./sustainable-data";
import {studentDetails,teacherDetails} from "./profile-data";
import {backupAndVerify} from "./demo-backup";
const db=new PrismaClient();
async function main(){
 const source=new URL(process.env.DATABASE_URL!);assert(["localhost","127.0.0.1"].includes(source.hostname));
 const file=".data/private-profile-overrides.json";
 const overrides=existsSync(file)?JSON.parse(readFileSync(file,"utf8")):{};
 await backupAndVerify(db);
 let count=0;
 await db.$transaction(async tx=>{
 for(const s of students){const current=await tx.user.findUnique({where:{id:s.id}});if(!current)continue;const custom=overrides[s.code]??{};await tx.user.update({where:{id:s.id},data:{profileDetails:{...studentDetails(s),...custom.details},phone:custom.phone??`000${String(2000000+students.indexOf(s))}`}});count++;}
 for(const t of teachers){const current=await tx.user.findUnique({where:{id:t.id}});if(!current)continue;await tx.user.update({where:{id:t.id},data:{profileDetails:teacherDetails(t),phone:`000${String(1000000+teachers.indexOf(t))}`}});count++;}
 },{timeout:60000});
 console.log(`Đã bổ sung hồ sơ cho ${count} tài khoản, giữ nguyên đăng nhập và dữ liệu khảo sát.`);
}
main().catch(()=>{console.error("Cập nhật hồ sơ không thành công.");process.exitCode=1;}).finally(()=>db.$disconnect());
