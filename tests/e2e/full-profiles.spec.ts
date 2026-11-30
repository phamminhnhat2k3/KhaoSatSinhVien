import {expect,test} from "@playwright/test";
import {PrismaClient} from "@prisma/client";
import {hash} from "argon2";
import {studentDetails,teacherDetails} from "../../prisma/profile-data";
import {students,teachers} from "../../prisma/sustainable-data";
test("hồ sơ sinh viên và giảng viên xem đủ, sửa cá nhân không đổi học vụ",async({page})=>{
 test.skip(!process.env.ISOLATED_FEATURE_DB,"Database thử riêng.");
 const db=new PrismaClient();
 try{
 expect(new URL(process.env.DATABASE_URL!).pathname).toBe(`/${process.env.ISOLATED_FEATURE_DB}`);
 const password="Profile-test-123!",passwordHash=await hash(password),details=studentDetails(students[0]);
 const user=await db.user.create({data:{email:"profile-student@example.invalid",name:"Sinh viên thử",passwordHash,profileDetails:details,roles:{create:{role:"STUDENT"}},student:{create:{studentCode:"PROFILE01"}}}});
 await db.user.create({data:{email:"profile-teacher@example.invalid",name:"Giảng viên thử",passwordHash,profileDetails:teacherDetails(teachers[0]),roles:{create:{role:"LECTURER"}},lecturer:{create:{lecturerCode:"PROFILEGV01"}}}});
 const login=async(email:string)=>{await page.context().clearCookies();await page.goto("/login");await page.getByLabel("Email",{exact:true}).fill(email);await page.getByLabel("Mật khẩu",{exact:true}).fill(password);await page.getByRole("button",{name:"Đăng nhập",exact:true}).click();await expect(page).not.toHaveURL(/\/login$/);await page.goto("/profile");}
 await page.route("**/api/locations*",route=>{const code=new URL(route.request().url()).searchParams.get("province");return route.fulfill({json:{fallback:true,items:code==="1"?[{code:4,name:"Phường Ba Đình"}]:code==="79"?[{code:100,name:"Phường Bình Tiên"}]:[{code:1,name:"Thành phố Hà Nội"},{code:79,name:"Thành phố Hồ Chí Minh"}]}});});
 await login(user.email);await expect(page.getByRole("heading",{name:"Thông tin khóa học",exact:true})).toBeVisible();await expect(page.getByText("PROFILE01",{exact:true}).first()).toBeVisible();
 await page.getByLabel("Nơi sinh",{exact:true}).fill("Nơi sinh cập nhật");await page.getByLabel("Ngày sinh",{exact:true}).fill("2003-05-30");
 await page.locator('form[data-leave-managed]').filter({has:page.locator('input[name=name]')}).evaluate(form=>{const input=document.createElement("input");input.name="cohort";input.value="Đổi khóa trái phép";form.appendChild(input);});
 await page.getByRole("button",{name:"Lưu thay đổi",exact:true}).click();await expect(page.getByRole("status").filter({hasText:"Đã cập nhật hồ sơ"}).first()).toBeVisible();
 await page.reload();await expect(page.getByLabel("Nơi sinh",{exact:true})).toHaveValue("Nơi sinh cập nhật");
 const saved=await db.user.findUniqueOrThrow({where:{id:user.id}});expect(saved.profileDetails).toMatchObject({cohort:details.cohort,dateOfBirth:"2003-05-30"});
 await page.getByRole("combobox",{name:"Nơi cư trú hiện tại — Tỉnh / thành",exact:true}).selectOption("Thành phố Hà Nội");
 await expect(page.locator("input[name=ward]")).toHaveValue("");
 await expect(page.getByRole("combobox",{name:"Nơi cư trú hiện tại — Phường / xã",exact:true})).toBeEnabled();
 await page.getByRole("combobox",{name:"Nơi cư trú hiện tại — Phường / xã",exact:true}).selectOption("Phường Ba Đình");
 await page.getByLabel("Địa chỉ chi tiết",{exact:true}).fill("25 Đường mẫu");
 await page.getByRole("button",{name:"Lưu thay đổi",exact:true}).click();
 await expect(page.getByRole("status").filter({hasText:"Đã cập nhật hồ sơ"}).first()).toBeVisible();
 await expect.poll(async()=>(await db.user.findUniqueOrThrow({where:{id:user.id}})).profileDetails).toMatchObject({province:"Thành phố Hà Nội",ward:"Phường Ba Đình",provinceCode:"1",wardCode:"4",address:"25 Đường mẫu"});
 await page.locator("input[name=ward]").evaluate(el=>(el as HTMLInputElement).value="Phường Bình Tiên");
 await page.getByRole("button",{name:"Lưu thay đổi",exact:true}).click();
 await expect(page.getByText("Vui lòng chọn tỉnh / thành và phường / xã phù hợp từ danh mục.",{exact:true}).first()).toBeVisible({timeout:15000});
 await login("profile-teacher@example.invalid");await expect(page.getByRole("heading",{name:"Thông tin công tác",exact:true})).toBeVisible();await expect(page.getByText("Tiến sĩ",{exact:true})).toBeVisible();
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }finally{await db.$disconnect();}
});






