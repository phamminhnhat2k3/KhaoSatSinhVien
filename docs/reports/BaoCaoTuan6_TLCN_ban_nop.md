# BÁO CÁO CÔNG VIỆC TUẦN 6

**HOÀN THIỆN DỮ LIỆU HỌC VỤ VÀ PHÂN CÔNG KHẢO SÁT**

Đề tài: Xây dựng website quản lý khảo sát và phản hồi của sinh viên về môn học

| Sinh viên thực hiện: | Nguyễn Văn Sang<br>Phạm Minh Nhật |
| --- | --- |
| Giảng viên hướng dẫn: | Ths. Đoàn Thanh Phong |
| Thời gian báo cáo: | 11/11/2026 |

## 1. Mục tiêu tuần 6

Từ quy tắc phân quyền và đánh giá người dạy ở tuần 5, nhóm chuyển sang kiểm tra dữ liệu học vụ và cách giao phiếu. Mục tiêu là mỗi sinh viên nhận đúng môn, đúng giảng viên trong học kỳ, đồng thời giảm thao tác nhập lại cho các sinh viên học cùng lớp.

- Kiểm tra phân công chung theo lớp và danh sách môn riêng của sinh viên.

- Giao đúng người, môn và giảng viên. Giữ nguyên phiếu đã công bố khi đổi phân công.

## 2. Dữ liệu thử nghiệm phục vụ kiểm tra

| Nhóm dữ liệu | Nội dung chuẩn bị |
| --- | --- |
| Khoa và học kỳ | 5 khoa, gồm Công nghệ thông tin, Cơ khí, Điện Điện tử, Kinh tế và Ngoại ngữ. Dữ liệu được bố trí cho 2 học kỳ. |
| Lớp và sinh viên | Mỗi khoa có 3 lớp hành chính, mỗi lớp 5 sinh viên. Tổng cộng 15 lớp và 75 sinh viên thuộc ba hệ học. |
| Giảng viên và môn học | 20 giảng viên, trong đó 5 người có quyền Trưởng khoa. Mỗi lớp học 4 môn trong từng học kỳ. |
| Trường hợp riêng | Có sinh viên học một nhóm lớp học phần khác phân công chung để kiểm tra đúng môn và đúng người dạy. |

## 3. Phân biệt dữ liệu lớp và phân công học kỳ

- Lớp hành chính quản lý sinh viên theo khoa. Hệ học của lớp được ghi rõ là Chính quy, Vừa học vừa làm hoặc Đào tạo từ xa, đồng thời có ký hiệu nhận biết trong mã hoặc tên lớp.

- Môn học có mã, tên và khoa quản lý. Lớp học phần là nhóm học một môn trong một học kỳ, có hệ đào tạo, sĩ số và giảng viên thực dạy.

- Lớp hành chính không thay cho lớp học phần. Một lớp hành chính có nhiều môn trong học kỳ, còn mỗi lớp học phần chỉ tương ứng một môn.

- Phân công chung nối lớp hành chính với các lớp học phần của học kỳ. Sinh viên trong lớp sử dụng danh sách này nếu chưa có thiết lập học riêng.

## 4. Thao tác phân công chung cho lớp

- Admin chọn học kỳ trước, sau đó chọn khoa và lớp hành chính. Danh sách môn và giảng viên được giới hạn theo dữ liệu phù hợp với lựa chọn hiện tại.

- Với mỗi môn, Admin chọn một lớp học phần và một giảng viên thực dạy đã được phân công cho lớp học phần đó. Không chọn đồng thời nhiều nhóm của cùng môn cho một lớp trong học kỳ.

- Trước khi lưu, hệ thống kiểm tra học kỳ, khoa, hệ học và tình trạng giảng viên. Phân công không hợp lệ được báo lỗi thay vì ghi nhận một phần.

- Một giảng viên có thể dạy nhiều lớp hành chính. Ví dụ, cùng môn Lập trình Web ở hai lớp có thể do cùng một giảng viên phụ trách, còn lớp thứ ba do giảng viên khác dạy.

- Sinh viên mới được thêm vào lớp sử dụng phân công chung, trừ trường hợp đã thiết lập danh sách riêng. Việc này không tự bổ sung phiếu vào đợt khảo sát đã công bố.

- Giao diện phân công gom các lựa chọn theo từng môn. Admin nhìn thấy tên môn trước, sau đó chọn nhóm học và giảng viên trong cùng dòng. Những nhóm cùng một môn không còn được trình bày như các ô có thể chọn đồng thời, vì dễ gây hiểu nhầm một lớp học nhiều giảng viên cho cùng môn.

- Khi đổi học kỳ hoặc khoa, lựa chọn lớp trước đó được đặt lại. Người thao tác phải chọn lớp phù hợp với dữ liệu mới. Quy tắc này tránh việc giao nhầm môn do giao diện giữ lại một mã lớp từ lần chọn trước.

- Việc lưu phân công được kiểm tra cho toàn bộ danh sách đã chọn. Nếu có một môn không phù hợp với học kỳ hoặc hệ học, hệ thống báo lỗi để sửa lại danh sách. Không coi phần lưu được là đã hoàn thành trong khi những môn còn lại bị bỏ sót.

## 5. Xử lý sinh viên học khác phân công chung

- Trường hợp học khác được xử lý theo từng sinh viên và từng học kỳ. Admin chọn danh sách môn riêng cho học kỳ đó, không sửa phân công của cả lớp chỉ để xử lý một người.

- Danh sách riêng thay cho phân công chung của sinh viên trong học kỳ đã chọn. Cần giữ đủ những môn vẫn học cùng lớp, không hiểu danh sách riêng chỉ là phần môn bổ sung.

- Ví dụ, lớp học các môn A, B, C, D. Một sinh viên vẫn học A, B, C nhưng học môn D ở nhóm có giảng viên khác thì danh sách riêng phải có đủ bốn môn, trong đó thay nhóm của môn D.

- Không cho một sinh viên đăng ký hai lớp học phần của cùng môn trong một học kỳ. Các lựa chọn sai khoa hoặc sai hệ học cũng bị chặn tại máy chủ.

## 6. Giao khảo sát theo học kỳ và lớp

- Đợt cấp khoa được thiết lập tuần tự theo học kỳ, khoa rồi lớp hành chính. Sau đó chọn mẫu chung, mẫu đánh giá giảng dạy nếu có, cùng thời gian nhận phản hồi.

- Người nhận được lấy từ các lớp hành chính đã chọn. Phần môn của mỗi sinh viên dựa trên phân công chung hoặc danh sách riêng có hiệu lực trong học kỳ.

- Trước khi công bố, Admin xem lại số lượng sinh viên và dữ liệu liên quan. Khi thiếu người dạy hoặc phân công chưa hợp lệ, hệ thống yêu cầu kiểm tra lại trước khi giao phiếu.

- Khảo sát toàn trường dùng nội dung chung về trải nghiệm học tập, điều kiện học tập hoặc chất lượng phục vụ. Phạm vi này không kèm phần đánh giá riêng từng môn và giảng viên.

- Khi công bố thành công, danh sách người nhận, môn và giảng viên được chốt cho đợt. Việc đổi người dạy sau đó không làm thay đổi đối tượng trong phiếu cũ.

- Biểu mẫu tạo đợt có lối mở nhanh trang tạo mẫu khảo sát. Khi chưa có bộ câu hỏi phù hợp, Admin có thể chuẩn bị mẫu trước rồi quay lại việc tạo đợt. Mẫu câu hỏi và đợt khảo sát vẫn là hai dữ liệu riêng, cùng một mẫu có thể được sử dụng cho các đợt khác nhau.

- Ngày bắt đầu và ngày kết thúc được nhập theo đợt. Trạng thái bản nháp chưa làm phát sinh phiếu ở trang sinh viên. Chỉ sau bước xem lại và công bố, hệ thống mới chốt người nhận và đưa phiếu vào danh sách tương ứng với thời gian mở.

- Phần xem lại giúp kiểm tra các lớp đã chọn, số sinh viên và thông tin phân công. Đây là bước cần thiết vì tên đợt đúng chưa có nghĩa danh sách được giao đã đúng. Nếu phát hiện thiếu môn hoặc sai người dạy, Admin quay lại sửa dữ liệu trước khi công bố.

- Bộ dữ liệu mẫu được bố trí để kiểm tra cùng môn ở nhiều lớp và cùng giảng viên dạy nhiều lớp. Các tài khoản mẫu dùng mã dễ phân biệt theo khoa và vai trò. Số liệu 75 sinh viên là số lượng của bộ dữ liệu ban đầu, không dùng để thay thế số đếm thực tế khi bổ sung tài khoản thử mới.

- Với sinh viên học khác lớp, nhóm kiểm tra cả người có điều chỉnh riêng và người vẫn học theo lớp. Mục tiêu là thay đổi của một sinh viên không kéo theo thay đổi danh sách của cả lớp, đồng thời những môn không thay đổi vẫn được giữ đủ trong phiếu.

## 7. Kiểm tra tính đúng đắn của danh sách được giao

| Trường hợp kiểm tra | Kết quả đối chiếu |
| --- | --- |
| Học theo lớp | Sinh viên nhận các môn trong phân công chung của đúng học kỳ, không lấy môn ở học kỳ khác. |
| Học khác một môn | Sinh viên có danh sách riêng nhận đúng nhóm và giảng viên thay thế, những người còn lại giữ phân công chung. |
| Chọn trùng môn | Máy chủ chặn hai lớp học phần của cùng môn cho một sinh viên hoặc một phân công chung trong học kỳ. |
| Sai khoa hoặc hệ học | Không lưu lựa chọn không phù hợp. Giảng viên được phân công phải hoạt động và thuộc khoa tương ứng. |
| Đổi phân công sau công bố | Phiếu đã giao giữ môn và giảng viên cũ. Thay đổi chỉ được sử dụng khi xác định đối tượng cho đợt tạo sau. |
| Thêm sinh viên sau công bố | Sinh viên dùng phân công chung của lớp nhưng không được tự thêm vào danh sách người nhận đã chốt của đợt cũ. |
| Khảo sát toàn trường | Chỉ xuất hiện các câu hỏi chung, không đưa phần môn hoặc giảng viên vào phiếu. |

## 8. Kết quả đạt được và phần còn cần kiểm tra

- Luồng phân công đã tách được trường hợp học chung và học riêng. Admin không cần nhập cùng một danh sách môn cho từng sinh viên trong lớp.

- Cần tiếp tục kiểm tra khi chuyển lớp, đổi hệ học, bỏ phân công hoặc cập nhật dữ liệu trong học kỳ đang diễn ra. Không tự chuyển phiếu đã công bố sang phân công mới.

## 9. Kế hoạch tuần 7 và các tuần tiếp theo

- Tuần 7 rà trải nghiệm sinh viên, lưu nháp, câu bắt buộc, gửi một lần và xử lý các trạng thái chờ mở, đang mở, hết hạn.

- Tuần 8 kiểm tra sâu báo cáo tổng hợp, ngưỡng ẩn danh, CSV, hồ sơ và thông báo. Tuần 9 chạy lại luồng tích hợp với nhiều khoa, lớp và trường hợp học riêng.

- Tuần 10 chuẩn bị bản demo và tài liệu. Tuần 11, 12 dành cho sửa lỗi, nghiệm thu lại và hoàn thiện phần trình bày.

## 10. Giao diện minh họa

![Hình 1](anh_tuan5_6_7/tuan6_01_hoc_vu.png)

*Hình 1. Danh mục học kỳ khoa và lớp hành chính theo hệ học*

![Hình 2](anh_tuan5_6_7/tuan6_02_lop_hoc_phan.png)

*Hình 2. Lớp học phần và giảng viên được phân công thực dạy*

## Giao diện minh họa tiếp theo

![Hình 3](anh_tuan5_6_7/tuan6_03_phan_cong.png)

*Hình 3. Phân công bốn môn học cho một lớp hành chính trong học kỳ*

![Hình 4](anh_tuan5_6_7/tuan6_04_hoc_rieng.png)

*Hình 4. Thiết lập danh sách môn riêng cho sinh viên học khác phân công chung*

## Giao diện minh họa tiếp theo

![Hình 5](anh_tuan5_6_7/tuan6_05_tao_dot.png)

*Hình 5. Tạo đợt khảo sát theo thứ tự học kỳ khoa và lớp hành chính*

![Hình 6](anh_tuan5_6_7/tuan6_06_xem_truoc.png)

*Hình 6. Kiểm tra đối tượng nhận phiếu trước khi công bố khảo sát*
