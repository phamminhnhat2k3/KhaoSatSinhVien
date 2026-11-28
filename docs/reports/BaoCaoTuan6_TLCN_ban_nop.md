# BÁO CÁO CÔNG VIỆC TUẦN 6

Dữ liệu học vụ và phân công khảo sát theo học kỳ

Đề tài: Xây dựng website quản lý khảo sát và phản hồi của sinh viên về môn học

Sinh viên thực hiện: Nguyễn Văn Sang và Phạm Minh Nhật

Giảng viên hướng dẫn: Ths. Đoàn Thanh Phong

Thời gian báo cáo: 11/11/2026

## 1. Công việc đặt ra trong tuần

Sau khi thống nhất cách chọn giảng viên cần đánh giá, nhóm chuyển sang phần dữ liệu dùng để giao phiếu. Vấn đề gặp phải là một lớp hành chính học nhiều môn trong cùng học kỳ, trong khi một số ít sinh viên có thể học ở nhóm khác. Nếu nhập lại danh sách môn cho từng sinh viên thì Admin mất nhiều thời gian và dễ gán sai người dạy. Tuần này nhóm làm phân công chung cho lớp và cách xử lý trường hợp học khác.

## 2. Bộ dữ liệu dùng để kiểm tra

Nhóm chuẩn bị dữ liệu của 5 khoa: Công nghệ thông tin, Cơ khí, Điện Điện tử, Kinh tế và Ngoại ngữ. Dữ liệu trải trên 2 học kỳ. Mỗi khoa có 3 lớp hành chính, mỗi lớp 5 sinh viên. Tổng cộng bộ dữ liệu có 15 lớp và 75 sinh viên thuộc hệ Chính quy, Vừa học vừa làm và Đào tạo từ xa.

Phần giảng dạy có 20 giảng viên, trong đó 5 người được cấp quyền Trưởng khoa. Mỗi lớp học 4 môn trong một học kỳ. Ngoài các phân công thông thường, nhóm tạo thêm trường hợp sinh viên chuyển sang một nhóm lớp học phần khác để xem phiếu có đổi đúng giảng viên hay không. Các mã tài khoản có phần nhận biết khoa và vai trò để tiện đăng nhập thử.

## 3. Lớp hành chính, môn học và lớp học phần

Lớp hành chính là nơi quản lý danh sách sinh viên của một khoa. Hệ học được lưu cùng lớp và thể hiện trong mã lớp, ví dụ ký hiệu CQ cho Chính quy. Khi xem một sinh viên, Admin biết người đó thuộc lớp nào mà không phải suy ra từ lớp học phần.

Môn học có mã, tên và khoa quản lý. Lớp học phần là nhóm học một môn trong một học kỳ, có hệ đào tạo, sĩ số và giảng viên thực dạy. Vì vậy mã môn và mã lớp học phần được tách riêng: cùng môn có thể mở nhiều nhóm, nhưng mỗi nhóm chỉ trỏ về một môn. Một lớp hành chính học nhiều môn nên trong học kỳ nó được nối với nhiều lớp học phần.

Nhóm lưu danh sách các lớp học phần này thành phân công chung của lớp hành chính. Sinh viên trong lớp dùng phân công chung khi chưa có thiết lập học riêng. Lớp học phần vẫn dùng để chứa sinh viên và ghi nhận đúng nhóm học, kể cả khi phần lớn sinh viên học theo lớp hành chính.

## 4. Phân công chung cho một lớp

Trên trang phân công, Admin chọn học kỳ rồi tới khoa và lớp hành chính. Khi đổi học kỳ hoặc khoa, lựa chọn lớp cũ được xóa để tránh lưu một lớp thuộc bộ lọc trước. Danh sách bên dưới được gom theo môn. Mỗi môn cho chọn một lớp học phần có giảng viên thực dạy, thay cho hàng dài ô đánh dấu mà trước đó có thể chọn nhiều nhóm của cùng môn.

Trước khi ghi dữ liệu, máy chủ kiểm tra học kỳ, khoa, hệ học và trạng thái của giảng viên. Nếu một lựa chọn sai, Admin được báo để sửa cả danh sách. Hệ thống không lưu nửa chừng rồi để một số môn của lớp bị thiếu. Một giảng viên có thể phụ trách nhiều lớp. Chẳng hạn, cùng môn Lập trình Web ở hai lớp dùng chung một người dạy, còn lớp thứ ba có người dạy khác.

Sinh viên mới thêm vào lớp sẽ dùng phân công chung trong học kỳ, trừ khi họ đã có danh sách riêng. Việc thêm sinh viên sau khi công bố một đợt khảo sát không tự đưa người đó vào đợt cũ. Người nhận của đợt đã được chốt ở bước công bố.

## 5. Trường hợp sinh viên học ở nhóm khác

Với sinh viên học khác lớp ở một môn, Admin mở phân công của đúng sinh viên và đúng học kỳ. Danh sách riêng thay toàn bộ danh sách chung của người đó trong học kỳ. Chỗ này từng dễ bị hiểu nhầm là chỉ cần nhập môn học khác, vì vậy giao diện và phần kiểm tra đều yêu cầu giữ cả những môn sinh viên vẫn học cùng lớp.

Ví dụ lớp học A, B, C và D. Một sinh viên chỉ đổi nhóm học của môn D thì danh sách riêng vẫn có bốn môn. Ba môn đầu giữ nguyên, môn D trỏ tới lớp học phần và giảng viên mới. Các sinh viên khác trong lớp tiếp tục dùng phân công chung. Máy chủ chặn việc chọn hai lớp học phần của cùng môn cho một sinh viên trong một học kỳ, đồng thời kiểm tra khoa và hệ đào tạo của nhóm được chọn.

## 6. Tạo đợt và chọn người nhận

Đợt khảo sát cấp khoa được tạo theo thứ tự học kỳ, khoa rồi lớp hành chính. Admin chọn mẫu câu hỏi chung, mẫu đánh giá giảng dạy nếu cần, sau đó đặt thời gian nhận phản hồi. Danh sách sinh viên lấy từ các lớp đã chọn. Phần môn của từng người lấy từ phân công chung hoặc danh sách riêng có hiệu lực trong học kỳ đó.

Biểu mẫu có đường dẫn mở nhanh trang tạo mẫu. Nếu chưa có câu hỏi phù hợp, Admin tạo mẫu rồi quay lại đợt đang chuẩn bị. Mẫu và đợt là hai dữ liệu riêng, nên một mẫu có thể được dùng lại. Đợt ở trạng thái nháp chưa hiện trên trang sinh viên. Admin xem lại lớp, số người nhận, môn và người dạy trước khi công bố. Nếu thiếu giảng viên hoặc có phân công không hợp lệ, phải sửa dữ liệu rồi mới giao phiếu.

Sau công bố, người nhận cùng môn và giảng viên trên phiếu được giữ theo dữ liệu lúc đó. Chỉnh phân công học kỳ về sau chỉ ảnh hưởng các đợt tạo sau. Với khảo sát toàn trường, phiếu chỉ có nội dung chung như phòng học, thư viện hoặc chất lượng phục vụ. Nó không thêm phần giảng viên từ phân công môn học của sinh viên.

## 7. Các trường hợp đã đối chiếu

Nhóm thử một sinh viên học hoàn toàn theo lớp. Phiếu của người này lấy bốn môn đúng học kỳ, không lẫn môn của học kỳ còn lại. Với sinh viên đổi nhóm của một môn, phiếu lấy giảng viên thay thế ở môn đó, còn ba môn kia giữ như lớp. Những người cùng lớp không bị thay đổi theo.

Nhóm cũng thử chọn trùng hai nhóm của một môn, chọn nhóm sai khoa hoặc hệ học, dùng giảng viên không còn hoạt động và sửa phân công sau công bố. Các lựa chọn sai bị từ chối. Phiếu cũ không đổi khi phân công được sửa. Trường hợp thêm sinh viên vào lớp sau khi đợt đã công bố được kiểm tra riêng: sinh viên có thể dùng phân công chung của lớp ở học kỳ, nhưng không xuất hiện trong danh sách người nhận của đợt cũ. Ở đợt toàn trường, phiếu chỉ có câu hỏi chung.

## 8. Kết quả và kế hoạch tiếp theo

Phân công chung đã giảm việc nhập lặp cho từng sinh viên. Trường hợp học riêng cũng có chỗ xử lý mà không phải sửa dữ liệu của cả lớp. Nhóm còn cần kiểm tra sâu hơn khi chuyển lớp, đổi hệ học hoặc bỏ một phân công giữa học kỳ. Với các tình huống này, phiếu đã công bố vẫn phải giữ dữ liệu cũ.

Tuần 7 tập trung vào trang sinh viên: tìm phiếu cần làm, điền câu bắt buộc, lưu nháp và gửi bài một lần. Tuần 8 dành cho kết quả tổng hợp, thông báo và hồ sơ. Các tuần tiếp theo chạy lại luồng với nhiều khoa, chuẩn bị demo, sửa lỗi và hoàn thiện tài liệu.

## 9. Hình ảnh minh họa

![Hình 1](anh_tuan5_6_7/tuan6_01_hoc_vu.png)

*Hình 1. Dữ liệu khoa, học kỳ và lớp hành chính*

![Hình 2](anh_tuan5_6_7/tuan6_02_lop_hoc_phan.png)

*Hình 2. Lớp học phần và giảng viên thực dạy*

![Hình 3](anh_tuan5_6_7/tuan6_03_phan_cong.png)

*Hình 3. Phân công môn cho lớp hành chính*

![Hình 4](anh_tuan5_6_7/tuan6_04_hoc_rieng.png)

*Hình 4. Danh sách môn riêng của một sinh viên*

![Hình 5](anh_tuan5_6_7/tuan6_05_tao_dot.png)

*Hình 5. Tạo đợt theo học kỳ, khoa và lớp*

![Hình 6](anh_tuan5_6_7/tuan6_06_xem_truoc.png)

*Hình 6. Xem lại người nhận trước khi công bố*
