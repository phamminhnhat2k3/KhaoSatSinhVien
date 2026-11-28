# BÁO CÁO CÔNG VIỆC TUẦN 5

Hoàn thiện trang quản trị và phân quyền khảo sát

Đề tài: Xây dựng website quản lý khảo sát và phản hồi của sinh viên về môn học

Sinh viên thực hiện: Nguyễn Văn Sang và Phạm Minh Nhật

Giảng viên hướng dẫn: Ths. Đoàn Thanh Phong

Thời gian báo cáo: 04/11/2026

## 1. Công việc đặt ra trong tuần

Ở tuần trước, nhóm đã có luồng khảo sát cơ bản. Khi thử bằng nhiều tài khoản, phần quản trị còn dồn nhiều việc vào cùng một màn hình. Nhóm dành tuần 5 để sắp xếp lại các thao tác quản lý và xác định mỗi vai trò được xem, sửa những gì. Một việc cần làm rõ ngay là sinh viên đánh giá giảng viên nào khi cùng một môn có nhiều lớp học phần.

## 2. Sắp xếp lại phần quản trị

Nhóm tách việc tạo mẫu, tạo đợt và quản lý người dùng thành các trang riêng. Trang đầu của Admin chỉ để xem nhanh các đợt đang mở, đợt nháp và đi tới công việc cần xử lý. Cách sắp xếp này giúp phần biểu mẫu có đủ chỗ để nhập và kiểm tra dữ liệu, đồng thời trang đầu bớt dày đặc nút.

Danh sách người dùng hiện quản lý sinh viên, giảng viên và người được giao quyền Trưởng khoa. Có thể tìm bằng tên, mã hoặc email. Các bộ lọc vai trò, khoa, lớp và trạng thái dùng chung với ô tìm kiếm. Chẳng hạn, chọn khoa Công nghệ thông tin rồi chọn Giảng viên sẽ thu hẹp danh sách trước khi tìm một người cụ thể. Bộ lọc lớp chỉ có ý nghĩa với sinh viên vì đây là lớp hành chính của họ.

Trước đây, muốn xem kỹ một người phải rời danh sách. Nhóm đổi sang cửa sổ thông tin nằm giữa màn hình. Tab đầu cho biết hồ sơ và dữ liệu nghiệp vụ. Tab còn lại hiển thị thông tin đánh giá theo quyền của người xem. Cửa sổ có vùng cuộn riêng, đóng lại vẫn ở vị trí danh sách vừa xem. Với sinh viên, Admin thấy số phiếu và tình trạng hoàn thành, còn nội dung trả lời không được ghép với tên sinh viên. Với giảng viên, tab đánh giá lấy phần kết quả thuộc phạm vi giảng dạy của người đó.

Admin quản lý mã nghiệp vụ, khoa, lớp, quyền và trạng thái tài khoản. Họ tên, số điện thoại và ảnh đại diện được sửa tại hồ sơ của chính người dùng. Khi cần ngừng quyền đăng nhập, Admin khóa tài khoản. Việc xóa một đối tượng đang liên kết với lớp, đợt hoặc bài khảo sát phải được kiểm tra để không làm hỏng dữ liệu cũ.

Nhóm cũng rà lại phản hồi sau mỗi lần thêm, sửa, xóa. Thông báo ngắn xuất hiện ở góc phải dưới, nhiều thông báo liên tiếp được xếp lên và tự tắt sau khoảng năm giây. Khi nhập sai, thông báo nêu trường hoặc điều kiện cần sửa. Ở thư viện mẫu, mẫu chưa sử dụng có thể sửa hoặc xóa. Mẫu đã dùng trong một đợt được tạo phiên bản mới khi chỉnh sửa, nhờ đó câu hỏi của đợt cũ vẫn giữ nguyên.

## 3. Quyền của từng người dùng

Admin là người chuẩn bị dữ liệu học vụ, tài khoản, mẫu và đợt khảo sát. Kế hoạch khảo sát đã được đơn vị phụ trách duyệt trước khi nhập lên web. Trong hệ thống, Admin kiểm tra người nhận, xem trước phiếu rồi công bố đợt. Sau khi có bài gửi, Admin theo dõi tiến độ và xem phản hồi ẩn danh.

Sinh viên đăng nhập để xem những phiếu được giao cho mình. Trong thời gian đợt còn mở, sinh viên có thể làm bài, lưu nháp và gửi một lần. Phần đánh giá giảng dạy trên phiếu phải khớp với môn và giảng viên sinh viên thực sự học.

Giảng viên xem phân công và kết quả tổng hợp của phần mình dạy. Việc cùng thuộc một khoa không cho phép giảng viên mở kết quả của đồng nghiệp. Người được cấp thêm quyền Trưởng khoa sẽ vào giao diện theo dõi của khoa khi đăng nhập. Ở đó họ xem đợt khảo sát, thông tin giảng viên, sinh viên và kết quả trong khoa mình. Trưởng khoa không tạo, duyệt hay công bố đợt.

Nhóm kiểm tra quyền ở máy chủ, kể cả khi người dùng tự sửa đường dẫn trên trình duyệt. Tài khoản bị khóa cũng phải mất quyền truy cập ở các yêu cầu tiếp theo dù phiên đăng nhập cũ còn trên máy.

## 4. Xác định môn và giảng viên trên phiếu

Phiếu khảo sát có phần câu hỏi chung của đợt và phần theo môn học. Mỗi phần theo môn ghi cả tên giảng viên thực dạy. Quy tắc nhóm đang dùng là một môn của một lớp trong học kỳ có một giảng viên được phân công. Một giảng viên vẫn có thể dạy nhiều lớp hoặc nhiều môn.

Ví dụ, hai lớp cùng học một môn nhưng do hai người khác nhau dạy. Sinh viên lớp thứ nhất chỉ thấy phần đánh giá của giảng viên lớp mình, sinh viên lớp thứ hai thấy người còn lại. Không lấy toàn bộ danh sách giảng viên của môn rồi đưa vào mọi phiếu. Trường hợp sinh viên học khác phân công chung của lớp sẽ được xử lý ở bước phân công học kỳ trong tuần sau.

Câu hỏi của mẫu tập trung vào nội dung và cách tổ chức môn học như mục tiêu môn, tài liệu, thực hành, giải đáp thắc mắc và cách đánh giá kết quả học tập. Admin có thể chọn giới hạn cùng bước điểm cho câu hỏi thang điểm. Mẫu còn có câu một lựa chọn, nhiều lựa chọn và tự luận. Nhóm dùng phần xem trước để kiểm tra câu chữ và thứ tự hiển thị trước khi lưu.

## 5. Các trường hợp đã thử

Nhóm đăng nhập lần lượt bằng các vai trò để kiểm tra trang được mở sau đăng nhập. Tài khoản giảng viên có quyền Trưởng khoa vào trang của khoa. Khi thay đường dẫn sang khoa khác, tài khoản này không mở được hồ sơ hay báo cáo ngoài phạm vi. Giảng viên thường cũng chỉ xem được kết quả của môn và người dạy được gán cho mình.

Ở phần quản trị, nhóm thử sửa một mẫu đã dùng trong đợt khảo sát. Hệ thống lưu phiên bản mới và giữ bộ câu hỏi cũ cho đợt trước. Nhóm thử khóa tài khoản rồi thực hiện thêm yêu cầu từ phiên đã mở, đồng thời kiểm tra trang lịch sử của sinh viên. Trang lịch sử cho biết số phiếu đã gửi nhưng không gắn nội dung câu trả lời với tên người gửi.

## 6. Kết quả và việc tuần tới

Đến cuối tuần 5, trang quản trị đã tách được các công việc chính và bốn vai trò đã có phạm vi truy cập cụ thể. Phần đánh giá môn học cũng đã có quy tắc chọn giảng viên theo lớp. Nhóm mới kiểm tra bằng dữ liệu thử nên còn phải chạy tiếp các trường hợp lớp học nhiều môn, sinh viên đổi nhóm học và phân công thay đổi giữa các học kỳ.

Tuần 6, nhóm sẽ chuẩn bị dữ liệu cho nhiều khoa và hai học kỳ. Trọng tâm là phân công chung cho lớp hành chính, danh sách học riêng của một vài sinh viên và bước xem lại người nhận trước khi công bố đợt.

## 7. Hình ảnh minh họa

![Hình 1](anh_tuan5_6_7/tuan5_01_quan_tri.png)

*Hình 1. Trang quản trị và danh sách đợt khảo sát*

![Hình 2](anh_tuan5_6_7/tuan5_02_nguoi_dung.png)

*Hình 2. Danh sách người dùng cùng bộ lọc*

![Hình 3](anh_tuan5_6_7/tuan5_03_ho_so.png)

*Hình 3. Cửa sổ thông tin giảng viên*

![Hình 4](anh_tuan5_6_7/tuan5_04_quyen.png)

*Hình 4. Thiết lập quyền Trưởng khoa cho giảng viên*

![Hình 5](anh_tuan5_6_7/tuan5_05_doi_tuong.png)

*Hình 5. Phần đánh giá môn học và giảng viên trên phiếu*

![Hình 6](anh_tuan5_6_7/tuan5_06_truong_khoa.png)

*Hình 6. Trang xem kết quả của Trưởng khoa*
