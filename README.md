# Hệ thống khảo sát và phản hồi sinh viên

Ứng dụng khảo sát sinh viên đang được phát triển theo [phương án kỹ thuật](docs/PHUONG_AN_KY_THUAT_MVP.md). Các luồng trình dựng, học vụ, hồ sơ và thông báo có nghiệm thu Playwright với dữ liệu MySQL riêng. Xem [kết quả rà soát và phần còn thiếu](docs/RA_SOAT_HOAN_THIEN_2026-11-09.md) để phân biệt phần đã hoàn thành và phần chưa triển khai.

## Chạy local trên Windows

Yêu cầu: Node.js 22.13 trở lên (khuyến nghị Node.js 24), pnpm và MySQL Server 8.0 trở lên cài trực tiếp trên Windows. MySQL Workbench là công cụ quản lý tùy chọn.

### 1. Tải mã nguồn và chuẩn bị pnpm

Cài Git, Node.js 24 và MySQL Server 8.0. Mở PowerShell trong thư mục muốn lưu dự án rồi chạy lần lượt.

```powershell
git clone https://github.com/phamminhnhat2k3/KhaoSatSinhVien.git
cd KhaoSatSinhVien
npm install --global pnpm@11.25.0
node --version
pnpm --version
```

### 2. Chuẩn bị MySQL và cấu hình

Kiểm tra dịch vụ MySQL đã chạy trong PowerShell:

```powershell
Get-Service MySQL80
```

Trạng thái cần là `Running`. Nếu đang dừng, mở Services của Windows và Start dịch vụ `MySQL80`.

Khởi tạo cấu hình trong thư mục dự án (chỉ sao chép khi chưa có `.env`):

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

Trong `.env`:

- Thay `YOUR_URL_ENCODED_MYSQL_PASSWORD` bằng mật khẩu `root` đã đặt khi cài MySQL. Mã hóa phần mật khẩu theo URL nếu có ký tự đặc biệt: ví dụ `@` thành `%40`, `#` thành `%23`, `%` thành `%25`.
- Thay `AUTH_SECRET` bằng chuỗi ngẫu nhiên tối thiểu 32 ký tự. Có thể tạo bằng `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` rồi chép kết quả vào `.env`.
- Không gửi mật khẩu hoặc file `.env` lên Git. Tài khoản `root` chỉ dùng cho bước phát triển local; khi triển khai cần cấp tài khoản riêng cho ứng dụng.

Tạo cơ sở dữ liệu bằng MySQL Workbench hoặc MySQL Command Line Client sau khi đăng nhập `root`:

```sql
CREATE DATABASE IF NOT EXISTS student_survey
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Cài thư viện, áp dụng migration và kiểm tra kết nối:

```powershell
pnpm install
pnpm exec prisma generate
pnpm db:migrate
pnpm db:check
```

### 3. Tạo tài khoản admin trên database mới

Mở `.env` và thêm hai dòng sau bằng email và mật khẩu bạn tự chọn. Mật khẩu cần từ 12 đến 100 ký tự.

```dotenv
ADMIN_EMAIL="YOUR_ADMIN_EMAIL"
ADMIN_PASSWORD="YOUR_ADMIN_PASSWORD"
```

Chạy lệnh tạo admin sau khi migration thành công.

```powershell
pnpm db:admin
```

Lệnh từ chối email đã tồn tại. Sau khi tạo thành công, xóa hai dòng `ADMIN_EMAIL` và `ADMIN_PASSWORD` khỏi `.env`. Đăng nhập bằng thông tin vừa nhập để tạo khoa, học kỳ, lớp hành chính, giảng viên, môn và lớp học phần. Sau đó phân công học kỳ, thêm sinh viên và tạo đợt khảo sát.

### 4. Chạy website

```powershell
pnpm dev
```

Mở `http://localhost:3005`. Nếu dùng npm, chạy `npm run dev`. Giữ terminal mở khi sử dụng website. Nhấn `Ctrl+C` để dừng.

Những lần sau, mở thư mục dự án, bật MySQL và chạy `pnpm dev`. Khi cập nhật mã nguồn, chạy lần lượt.

```powershell
git pull
pnpm install --frozen-lockfile
pnpm exec prisma generate
pnpm db:migrate
pnpm dev
```

### Lỗi thường gặp khi chạy local

- `DATABASE_URL` thiếu hoặc không kết nối được MySQL. Kiểm tra file `.env`, dịch vụ MySQL và mật khẩu trong URL.
- Cổng 3005 đang được sử dụng. Dừng phiên local hoặc container Docker đang dùng cổng này trước khi khởi động.
- Email admin đã tồn tại. Đăng nhập tài khoản đó hoặc dùng chức năng quên mật khẩu khi đã cấu hình Gmail.
- `pnpm db:seed` là bộ dữ liệu demo cũ có thao tác xóa dữ liệu. Chỉ dùng trên database thử riêng. Hướng dẫn khởi tạo phía trên dùng `pnpm db:admin`.

## Đưa ứng dụng lên server bằng Docker

Server cần Git, Docker Engine và Docker Compose plugin đã cài. Các lệnh bên dưới chạy trong terminal Linux của server. Không đưa file `.env` lên GitHub hoặc chép nó vào image Docker.

1. Tải dự án và tạo file cấu hình bí mật:

```bash
git clone https://github.com/phamminhnhat2k3/KhaoSatSinhVien.git
cd KhaoSatSinhVien
cp .env.example .env
openssl rand -hex 32
openssl rand -hex 24
openssl rand -hex 24
```

2. Mở `.env` bằng `nano .env`. Thay các giá trị `CHANGE_THIS...` và `REPLACE...` bằng các chuỗi vừa tạo, theo thứ tự: mật khẩu MySQL root, mật khẩu MySQL của ứng dụng, rồi `AUTH_SECRET`. Dùng mật khẩu ứng dụng đó thay `YOUR_URL_ENCODED_MYSQL_PASSWORD` trong `DATABASE_URL_DOCKER`. Không dùng mật khẩu MySQL root cho ứng dụng. Mật khẩu hex do `openssl rand -hex` tạo không cần mã hóa ký tự URL.

3. Sửa `APP_URL` thành địa chỉ người dùng sẽ truy cập. Dùng `http://IP-SERVER:3005` khi chạy qua IP, hoặc địa chỉ HTTPS thực tế khi dùng tên miền, ví dụ `https://khaosat.example.edu.vn`. Không để mật khẩu, `AUTH_SECRET` hoặc thông tin Gmail trong lệnh terminal hay tài liệu công khai.

4. Build và khởi chạy:

```bash
docker compose up -d --build
docker compose ps
docker compose logs --tail=100 migrate app
```

Lần đầu, Compose tạo MySQL kèm vùng lưu dữ liệu bền vững, đợi database sẵn sàng, áp dụng migration rồi mới khởi động web. Mở `http://IP-SERVER:3005`. Để dùng HTTPS với tên miền, đặt reverse proxy phía trước ứng dụng và cho proxy chuyển tiếp đến cổng `3005`.

5. Trên database Docker mới, thêm `ADMIN_EMAIL` và `ADMIN_PASSWORD` vào `.env` như hướng dẫn local rồi tạo admin bằng dịch vụ migration.

```bash
docker compose run --rm migrate node --import tsx prisma/create-admin.ts
```

Xóa hai dòng này khỏi `.env` sau khi tạo. Database và ảnh trên máy Windows cần được xuất, nhập riêng nếu muốn giữ dữ liệu hiện có. Clone Git chỉ tải mã nguồn.

### Trang tài khoản thử nghiệm

Trang `/accounts` mở từ trang đăng nhập và chỉ liệt kê tài khoản demo đang có trong database. `TAI_KHOAN_MAU.md` được đưa vào Git và Docker image để người thử nghiệm xem mật khẩu mẫu trực tiếp trên web; không cần chép file riêng. Tài khoản Admin không xuất hiện trên trang này và phải dùng mật khẩu riêng, khác mật khẩu demo. Mật khẩu mẫu đã thay đổi sẽ không còn hiển thị vì web đối chiếu với mã băm trong database. Không dùng bộ tài khoản demo cho dữ liệu thật.

6. Khi cập nhật phiên bản sau này:

```bash
git pull
docker compose up -d --build
docker compose ps
```

MySQL được lưu trong volume `mysql_data`, ảnh đại diện tải lên được lưu trong `avatars_data`; không xóa các volume này nếu cần giữ dữ liệu. MySQL Docker dùng tên bảng không phân biệt chữ hoa để tương thích bản sao lưu từ MySQL Windows. Có thể xem lỗi khởi động bằng `docker compose logs -f app migrate db`. File `.env` và dữ liệu MySQL không nằm trong Git hoặc image.


## Chức năng chính

- [Thu hồi phiên khi đổi mật khẩu và quên mật khẩu qua Gmail](docs/MAT_KHAU_VA_GMAIL.md): link 15 phút, dùng một lần, chỉ lưu băm token. Cần cấu hình Gmail và APP_URL trên máy chủ để gửi thư thật.

- Có [báo cáo PDF/XLSX chuẩn, nhập Excel trực tiếp và nhắc hạn trong web](docs/BAO_CAO_EXCEL_NHAC_HAN.md). Admin có thể nhắc sinh viên trong web. Bộ chạy nhắc hạn tự động hiện đã được tắt.

- Nhập sinh viên, giảng viên và phân công bằng CSV UTF-8 có xem trước, kiểm tra từng dòng và ghi toàn bộ trong giao dịch. Nhắc sinh viên chưa hoàn thành trong web. Đối chiếu giảng viên cùng môn, đối chiếu học kỳ có điều kiện, ghi nhận hướng cải thiện và gửi nhận xét cho Admin. Admin in/lưu PDF để gửi nhà trường. Xem [quy tắc và hướng dẫn khai thác kết quả](docs/KHAI_THAC_KET_QUA.md).

- Auth.js Credentials, mật khẩu Argon2id và phân quyền máy chủ theo `STUDENT`, `LECTURER`, `DEAN`, `ADMIN`.
- Quản trị có trang riêng cho mẫu, đợt, lớp và sinh viên. Trình dựng mẫu hỗ trợ kéo thả, nhân bản, đổi thứ tự bằng bàn phím, bắt buộc/tùy chọn, xem trước; lựa chọn tự nhập và thang số nguyên từ 0 đến 1.000 với bước nhảy tùy chỉnh. Mẫu đã dùng được bảo toàn bằng phiên bản mới khi chỉnh sửa. Mẫu chưa dùng có thể sửa hoặc xóa.
- Tạo đợt theo khoa hoặc toàn trường, gắn học kỳ và mẫu câu hỏi chung. Đợt khoa có thể kèm mẫu đánh giá môn; mỗi sinh viên chỉ nhận các môn thực học trong học kỳ thuộc phạm vi đã chọn. Người nhận và phần môn được chốt khi công bố, không phải khi tạo nháp.
- `/admin/academic`: tạo khoa, lớp hành chính và học kỳ. Lớp hành chính quản lý sinh viên theo khoa; lớp học phần là lớp đăng ký môn với giảng viên trong một học kỳ.
- `/admin/users`: danh sách người dùng có tìm tên/mã/email, lọc vai trò/khoa/lớp/trạng thái và phân trang. Có sửa nghiệp vụ, khóa, mở khóa và xóa có kiểm tra liên quan. Hồ sơ học vụ cho phép phân lớp và bổ sung ghi danh đúng khoa, hệ học và học kỳ. Mỗi môn trong học kỳ chỉ chọn một lớp học phần, trường hợp học khác dùng Điều chỉnh môn học riêng.
- Admin bấm tên khảo sát hoặc “Xem bài đánh giá” để mở danh sách phiếu đã nộp và xem từng câu trả lời ngay khi có phiếu gửi. Phiếu không gắn tên/mã sinh viên; quyền này chỉ dành cho admin, không thay đổi điều kiện mở báo cáo tổng hợp của giảng viên.
- Sinh viên chỉ thấy khảo sát được giao, có thể lưu nháp và chỉ gửi một lần.
- `/dean/people`: Trưởng khoa tra cứu giảng viên và sinh viên trong khoa qua popup Thông tin / Đánh giá, chỉ đọc. Số phiếu sinh viên chỉ tính các đợt thuộc khoa, không nối danh tính với nội dung bài nộp.
- `/admin/assignments`: phân công chung theo lớp hành chính và học kỳ, hỗ trợ danh sách riêng cho sinh viên học khác. Lớp có hệ Chính quy, Vừa học vừa làm hoặc Đào tạo từ xa.
- Transaction đồng thời tạo phản hồi và ghi nhận hoàn thành; `Submission` không chứa khóa định danh sinh viên.
- Báo cáo theo phạm vi giảng dạy, chỉ mở sau khi đóng và đủ `MIN_REPORT_RESPONSES` cho từng môn; hỗ trợ CSV với số người được giao và số phiếu thực tế của từng phần. Giảng viên không được xem phần chung của khoa/toàn trường qua báo cáo môn.
- Giao diện tiếng Việt, responsive và dữ liệu seed cho nghiệm thu.
- `/profile`: hồ sơ cá nhân cho cả bốn vai trò, thông tin nghiệp vụ chỉ đọc, chỉnh họ tên/liên hệ/đơn vị/giới thiệu/màu bìa và đổi mật khẩu có xác thực mật khẩu cũ. Có tải và căn chỉnh ảnh đại diện. Đổi hoặc đặt lại mật khẩu vô hiệu hóa các phiên đăng nhập cũ.
- Thông báo nhanh trong bảng trượt bên phải, có phân trang và đánh dấu đọc. Thông báo trong ứng dụng khi công bố/đóng đợt (sinh viên được mời, giảng viên phụ trách và admin thực hiện), hoặc khi tự đổi mật khẩu. Có bộ lọc, phân trang, đánh dấu đọc theo chủ sở hữu và số chưa đọc tự cập nhật mỗi 30 giây khi trang đang hiển thị. Chưa gửi email/push.

Sau khi cập nhật mã nguồn local, dừng dev server rồi chạy `pnpm db:migrate` và `pnpm exec prisma generate` trước khi `pnpm dev`. Các migration mới bổ sung cột/bảng và mở rộng độ dài nội dung, không cần chạy lại seed. Ngày khảo sát được hiểu theo giờ Việt Nam, bao gồm trọn ngày kết thúc.

Xem [hướng dẫn khảo sát theo khoa/toàn trường](docs/KHAO_SAT_THEO_PHAM_VI.md). Sinh viên cũ chưa có lớp hành chính cần được phân lớp trong danh sách sinh viên trước khi nhận đợt khoa; đợt khảo sát cũ và các phản hồi vẫn giữ nguyên. Trường `department` tự nhập trong hồ sơ không quyết định khoa.

## Kiểm tra chất lượng

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm test:integration
pnpm build
pnpm test:e2e
```

Nghiệm thu nghiệp vụ dùng `pnpm test:e2e:isolated`: tạo database tạm, tự tạo dữ liệu kiểm thử và dọn sau khi chạy; không cần seed hay mật khẩu demo. Ba hành trình admin/sinh viên/giảng viên đã chuyển sang dữ liệu riêng và được chạy trong bộ này. Cài Chromium bằng `pnpm exec playwright install chromium` nếu máy chưa có.

Các bài nghiệm thu mới không cần seed hoặc mật khẩu demo. Chúng tạo tài khoản, học vụ và khảo sát có mã riêng rồi dọn đúng các bản ghi đã tạo khi kết thúc. Với CMD:

```cmd
set "RUN_FEATURE_E2E=1"
pnpm test:e2e -- tests/e2e/builder.spec.ts tests/e2e/roles.spec.ts tests/e2e/academic.spec.ts
set "RUN_FEATURE_E2E="
```

Cần MySQL đã áp dụng migration và `.env` hợp lệ. Không tắt tiến trình giữa chừng để bước dọn dữ liệu được thực hiện. Ảnh nghiệm thu được lưu trong `.playwright-cli/` (không đưa vào Git).

Nghiệm thu đầy đủ mô hình khoa/toàn trường dùng database MySQL riêng, không gửi phiếu/thông báo thử cho tài khoản thật:

```cmd
pnpm build
pnpm test:e2e:isolated
```

Tài khoản MySQL trong `.env` cần quyền tạo/xóa database thử. Script chỉ tạo và dọn database ngẫu nhiên mang tiền tố `student_survey_test_`, chạy production server ở cổng 3015 với một worker. Ngưỡng báo cáo trong database thử là 2 để kiểm tra môn đủ/thiếu phản hồi; cấu hình ứng dụng thật không thay đổi. Không chạy seed. Nếu tiến trình bị đóng cưỡng bức, database thử có thể còn lại. Toàn bộ bài nghiệp vụ, kể cả ba hành trình cũ, chạy với dữ liệu riêng; không còn bỏ qua vì thiếu seed.


Xem [vòng đời và báo cáo khảo sát](docs/VONG_DOI_VA_BAO_CAO_KHAO_SAT.md) để sửa/hủy/sao chép đợt nháp, xem tiến độ và báo cáo, phân biệt thời gian tiếp nhận.

Đợt khảo sát có thể [đánh giá từng giảng viên thực dạy](docs/DANH_GIA_GIANG_VIEN_THUC_DAY.md). Phân công một/nhiều người ở lớp học phần trước khi công bố; phiếu và báo cáo chốt theo người dạy tại thời điểm công bố. Đợt cũ giữ chế độ đánh giá môn.

## Bộ dữ liệu nền 300 tài khoản

Bộ dữ liệu local gồm 270 sinh viên, 30 giảng viên (5 người có thêm quyền trưởng khoa), 5 khoa, 15 lớp hành chính, 3 hệ học, 2 học kỳ, 50 môn và 120 lớp học phần. Mỗi lớp có 18 sinh viên, học 4 môn mỗi kỳ, một giảng viên thực dạy mỗi lớp học phần. Email đăng nhập sinh viên có dạng MSSV@student.hcmute.edu.vn. Các tài khoản mô phỏng không xác nhận hộp thư thật tồn tại. Giảng viên dùng email example.invalid.

Xem kế hoạch, chưa thay dữ liệu:

```powershell
npm run db:dataset
```

Thay dữ liệu local bằng bộ mới:

```powershell
npm run db:dataset -- --apply
```

Lệnh apply thay toàn bộ dữ liệu nghiệp vụ và tài khoản ngoài Admin. Trước khi thay, lệnh xuất database vào `.data/backups/`, khôi phục thử và đối chiếu số dòng. Giao dịch tạo mới giữ nguyên thông tin và mật khẩu Admin. Chỉ cho phép kết nối MySQL local. Bộ mới có 5 mẫu và 12 đợt nháp, không công bố và không điền sẵn phản hồi. Danh sách đăng nhập và phân công được ghi vào `TAI_KHOAN_MAU.md`. Mật khẩu tài khoản mẫu là `vitrung65`, không áp dụng cho Admin.

Các hồ sơ ngoài thông tin học tập được người dùng cung cấp là mô phỏng. Danh sách tài khoản công khai không chứa thông tin định danh riêng. Hồ sơ cá nhân đầy đủ được lưu trong database, thông tin thật do người dùng cung cấp được nạp từ tệp local `.data/private-profile-overrides.json` đã loại khỏi Git.

Hồ sơ gồm thông tin cá nhân, liên lạc, khóa học của sinh viên và công tác của giảng viên. Người dùng tự sửa thông tin cá nhân tại `/profile`; học vụ và phân quyền vẫn lấy từ dữ liệu quản lý. Sau khi chạy migration, có thể khởi tạo lại hồ sơ mẫu bằng `node --env-file=.env --import tsx prisma/update-profiles.ts`. Lệnh này sao lưu trước khi cập nhật và ghi đè thông tin cá nhân của 300 tài khoản mẫu theo nguồn dữ liệu, vì vậy chỉ dùng khi cần khởi tạo hoặc nạp lại bộ mẫu. Không sử dụng để đồng bộ hồ sơ người dùng thật.

