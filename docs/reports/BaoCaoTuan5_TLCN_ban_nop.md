# BÁO CÁO CÔNG VIỆC TUẦN 5

**HOÀN THIỆN QUẢN TRỊ VÀ PHÂN QUYỀN KHẢO SÁT**

Đề tài: Xây dựng website quản lý khảo sát và phản hồi của sinh viên về môn học

| Sinh viên thực hiện: | Nguyễn Văn Sang<br>Phạm Minh Nhật |
| --- | --- |
| Giảng viên hướng dẫn: | Ths. Đoàn Thanh Phong |
| Thời gian báo cáo: | 04/11/2026 |

## 1. Mục tiêu tuần 5

Sau luồng khảo sát ban đầu ở tuần 4, nhóm tiếp tục rà lại phần quản trị và trách nhiệm của từng vai trò. Nội dung tuần này tập trung vào dữ liệu người dùng, phạm vi xem kết quả và cách xác định giảng viên được sinh viên đánh giá.

- Rà lại thao tác quản trị và giới hạn truy cập của bốn vai trò.

- Xác định đúng môn học và giảng viên cần đánh giá trong từng phiếu.

## 2. Công việc đã triển khai

| Nội dung | Kết quả thực hiện |
| --- | --- |
| Phần quản trị | Tách các trang nghiệp vụ, bổ sung tìm kiếm và bộ lọc người dùng, cửa sổ thông tin và thao tác cập nhật. |
| Phân quyền | Xác định trang làm việc và giới hạn truy cập cho bốn vai trò. Trưởng khoa chỉ tra cứu và xem kết quả của khoa. |
| Đánh giá giảng dạy | Tách phần chung với phần theo môn và người dạy. Danh sách đánh giá lấy từ phân công thực tế của sinh viên. |

## 3. Phân định trách nhiệm của các vai trò

| Vai trò | Trách nhiệm và giới hạn |
| --- | --- |
| Quản trị viên | Quản lý học vụ, tài khoản, phân công, mẫu và đợt khảo sát. Kiểm tra đối tượng trước khi công bố, theo dõi tiến độ và xem bài gửi ẩn danh. |
| Sinh viên | Xem phiếu được giao, trả lời các phần đúng môn và giảng viên, lưu nháp bằng nút bấm và gửi một lần trong thời gian mở. |
| Giảng viên | Xem phân công và kết quả tổng hợp thuộc phạm vi giảng dạy. Không được mở kết quả của người khác chỉ vì cùng khoa. |
| Trưởng khoa | Xem các đợt khảo sát cấp khoa, tra cứu giảng viên, sinh viên và kết quả trong khoa được phân công. Không duyệt hoặc công bố đợt. |

- Website phục vụ đơn vị phụ trách khảo sát như phòng công tác sinh viên và quản lý đào tạo. Kế hoạch được duyệt bên ngoài trước khi Admin tạo đợt, website không thay thế bước phê duyệt này.

- Giảng viên được cấp quyền Trưởng khoa sẽ vào giao diện theo dõi khoa khi đăng nhập. Quyền này vẫn gắn với khoa đã phân công, không mở quyền quản trị toàn hệ thống.

- Kiểm tra quyền được thực hiện ở máy chủ. Việc ẩn nút trên giao diện không được dùng thay cho kiểm tra tài khoản, vai trò và phạm vi dữ liệu.

- Tài khoản đã khóa không tiếp tục dùng các chức năng được bảo vệ dù trình duyệt còn phiên đăng nhập cũ.

## 4. Hoàn thiện các thao tác quản trị

- Danh sách người dùng quản lý chung sinh viên, giảng viên và Trưởng khoa. Có thể tìm theo tên, mã hoặc email, kết hợp bộ lọc vai trò, khoa, lớp và trạng thái.

- Khi bấm tên, thông tin được mở trong cửa sổ giữa màn hình. Tab thông tin trình bày hồ sơ và dữ liệu nghiệp vụ, tab đánh giá dùng để tra cứu kết quả hoặc lịch sử hoàn thành theo quyền.

- Admin được cập nhật dữ liệu nghiệp vụ, cấp quyền, khóa hoặc mở tài khoản. Họ tên, thông tin liên hệ và ảnh đại diện do người dùng tự cập nhật trong hồ sơ cá nhân.

- Thao tác thêm, sửa hoặc xóa có phản hồi ngay trên giao diện. Các trường hợp không hợp lệ phải báo rõ lý do, không chỉ đóng cửa sổ hoặc bỏ qua thao tác.

- Mẫu chưa sử dụng có thể sửa hoặc xóa. Với mẫu đã gắn đợt khảo sát, chỉnh sửa được lưu thành phiên bản mới để không làm đổi bộ câu hỏi của đợt cũ.

- Trang quản trị được chia thành các nhóm công việc thay vì đặt mọi biểu mẫu trên một màn hình. Khi cần tạo mẫu, tạo đợt hoặc quản lý người dùng, Admin mở đúng trang nghiệp vụ. Những số liệu ở đầu trang dùng để nhận biết nhanh đợt đang mở và đợt còn ở bản nháp.

- Trong danh sách người dùng, các bộ lọc được kết hợp với nhau. Chẳng hạn, chọn khoa Công nghệ thông tin và vai trò Giảng viên sẽ thu hẹp danh sách trước khi tìm theo tên. Bộ lọc lớp được dùng cho sinh viên, tránh nhầm lớp hành chính với môn giảng dạy của giảng viên.

- Cửa sổ thông tin có nút đóng và vùng cuộn riêng nên không cần rời danh sách đang xem. Với giảng viên, tab đánh giá trình bày kết quả theo dữ liệu được phép truy cập. Với sinh viên, tab này thể hiện số lượng và trạng thái các phiếu đã gửi, không mở nội dung trả lời kèm tên người gửi.

- Nhóm tách thông tin cá nhân khỏi thông tin quản lý. Người dùng tự thay ảnh đại diện và thông tin liên hệ trong hồ sơ. Admin xử lý mã nghiệp vụ, khoa, lớp, quyền và tình trạng tài khoản. Cách chia này tránh việc sửa nhầm thông tin do chính người dùng cung cấp.

- Khi xóa dữ liệu, hệ thống kiểm tra các liên kết đang sử dụng. Đối tượng đã có ràng buộc nghiệp vụ không bị xóa tùy tiện làm mất lịch sử. Trường hợp chỉ cần ngừng cho phép đăng nhập thì dùng chức năng khóa tài khoản thay vì xóa người dùng.

- Thông báo thao tác xuất hiện ở góc dưới bên phải sau khi thêm, sửa hoặc xóa. Nếu có nhiều thông báo liên tiếp, các thông báo được xếp chồng và tự đóng sau khoảng năm giây. Thông báo lỗi vẫn nêu nội dung cần sửa để người thao tác biết phải kiểm tra trường nào.

## 5. Làm rõ nội dung đánh giá môn học và giảng viên

- Phiếu gồm phần chung của đợt và các phần theo môn. Mỗi phần giảng dạy ghi rõ tên môn cùng giảng viên mà sinh viên thực sự học.

- Trong một học kỳ, mỗi môn của một lớp chỉ phân công một giảng viên thực dạy. Một giảng viên có thể dạy nhiều lớp hoặc nhiều môn, nhưng không vì vậy mà sinh viên phải đánh giá toàn bộ các lớp đó.

- Các câu hỏi tập trung vào mục tiêu môn học, cách trình bày bài, tài liệu, hoạt động thực hành, giải đáp thắc mắc và tiêu chí đánh giá. Câu tự luận dùng để góp ý cụ thể, không yêu cầu sinh viên ghi tên hoặc mã số.

- Trạng thái đã hoàn thành được theo dõi riêng. Không ghép tên sinh viên với nội dung bài gửi khi Admin hoặc Trưởng khoa tra cứu.

- Đối với câu hỏi thang điểm, Admin chọn giới hạn và bước điểm phù hợp khi tạo mẫu. Câu hỏi một lựa chọn, nhiều lựa chọn và tự luận được thiết lập riêng. Trước khi lưu, có thể xem trước phiếu để kiểm tra cách trình bày và sửa câu chữ chưa rõ.

- Nội dung đánh giá người dạy được gắn với đúng cặp môn và giảng viên của sinh viên. Ví dụ, hai lớp cùng học một môn nhưng khác người dạy thì mỗi sinh viên chỉ nhận phần của người dạy lớp mình. Không lấy danh sách toàn bộ giảng viên của môn để giao cho tất cả sinh viên.

## 6. Kiểm tra các tình huống chính

| Tình huống | Kết quả đối chiếu |
| --- | --- |
| Đăng nhập theo vai trò | Chuyển đến trang làm việc tương ứng. Giảng viên có quyền Trưởng khoa được đưa đến trang của khoa. |
| Truy cập ngoài khoa | Trưởng khoa không mở được hồ sơ hoặc báo cáo của khoa khác bằng cách thay đường dẫn. |
| Xem kết quả giảng viên | Chỉ lấy phần môn và người dạy nằm trong phạm vi được phép xem. Không mở kết quả chỉ dựa vào tên khoa. |
| Sửa mẫu đã sử dụng | Tạo phiên bản mới, giữ nguyên câu hỏi và thang điểm mà đợt cũ đã dùng. |
| Khóa tài khoản | Các yêu cầu tiếp theo phải kiểm tra trạng thái hiện tại của tài khoản, không chỉ tin thông tin phiên cũ. |
| Xem lịch sử sinh viên | Hiển thị số phiếu và trạng thái hoàn thành, không hiển thị bài trả lời gắn với danh tính. |

## 7. Kết quả và phần cần tiếp tục xử lý

- Đã rõ trách nhiệm của bốn vai trò và nơi thực hiện từng nhóm công việc. Phần tổ chức khảo sát thuộc Admin, Trưởng khoa tập trung vào theo dõi và xem kết quả.

- Phần phân công cần kiểm tra tiếp khi một lớp có nhiều môn và khi một số sinh viên học khác lớp. Đây là nội dung trọng tâm của tuần 6.

- Các màn hình và kiểm tra đã có được đối chiếu trên dữ liệu thử. Chưa dùng kết quả này để kết luận hệ thống đáp ứng quy mô vận hành toàn trường.

## 8. Kế hoạch tuần 6

- Chuẩn bị dữ liệu nhiều khoa, hai học kỳ và các lớp thuộc ba hệ học. Kiểm tra thứ tự chọn học kỳ, khoa và lớp khi giao khảo sát.

- Rà phân công chung, điều chỉnh môn riêng cho sinh viên và kiểm tra việc giữ nguyên phiếu sau khi đã công bố.

## 9. Giao diện minh họa

![Hình 1](anh_tuan5_6_7/tuan5_01_quan_tri.png)

*Hình 1. Trang quản trị với các nhóm công việc và danh sách đợt khảo sát*

![Hình 2](anh_tuan5_6_7/tuan5_02_nguoi_dung.png)

*Hình 2. Danh sách người dùng và bộ lọc vai trò khoa lớp*

## Giao diện minh họa tiếp theo

![Hình 3](anh_tuan5_6_7/tuan5_03_ho_so.png)

*Hình 3. Cửa sổ thông tin giảng viên và tab đánh giá*

![Hình 4](anh_tuan5_6_7/tuan5_04_quyen.png)

*Hình 4. Thiết lập giảng viên và quyền Trưởng khoa theo khoa*

## Giao diện minh họa tiếp theo

![Hình 5](anh_tuan5_6_7/tuan5_05_doi_tuong.png)

*Hình 5. Phiếu sinh viên với phần đánh giá môn học và giảng viên thực dạy*

![Hình 6](anh_tuan5_6_7/tuan5_06_truong_khoa.png)

*Hình 6. Trang theo dõi kết quả khảo sát của Trưởng khoa*
