# BÁO CÁO CÔNG VIỆC TUẦN 8

Theo dõi tiến độ và xem kết quả khảo sát

Đề tài: Xây dựng website quản lý khảo sát và phản hồi của sinh viên về môn học

Sinh viên thực hiện: Nguyễn Văn Sang và Phạm Minh Nhật

Giảng viên hướng dẫn: Ths. Đoàn Thanh Phong

Thời gian báo cáo: 25/11/2026

## 1. Công việc đặt ra trong tuần

Ở tuần 7, phần sinh viên đã có các bước nhận phiếu, lưu nháp và gửi bài. Tuần này nhóm chuyển sang phía người theo dõi khảo sát. Khi một đợt đang mở, Admin cần biết có bao nhiêu sinh viên đã gửi và lớp nào còn nhiều người chưa làm. Sau khi đợt kết thúc, giảng viên và Trưởng khoa cần xem đúng phần kết quả thuộc phạm vi của mình. Hai việc này dùng chung dữ liệu khảo sát nhưng thời điểm được xem khác nhau.

Nhóm cũng kiểm tra lại thông báo trong web và trang hồ sơ cá nhân. Đây là những phần người dùng gặp thường xuyên khi đổi vai trò hoặc nhận một đợt khảo sát mới.

## 2. Theo dõi tiến độ trong lúc đợt đang mở

Trên trang báo cáo của Admin, phần tiến độ được đặt trước phần kết quả. Số sinh viên được giao phiếu, số đã gửi, số có bản nháp và số chưa bắt đầu được trình bày riêng. Biểu đồ tròn cho biết tỷ lệ hoàn thành của cả đợt. Nhóm dùng số người được giao làm mẫu số, không dùng số câu trả lời vì một phiếu có thể gồm nhiều phần đánh giá.

Phía dưới biểu đồ là tiến độ theo lớp hành chính. Mỗi lớp có số người được giao, số đã gửi và số đang làm. Danh sách xếp lớp có tỷ lệ hoàn thành thấp lên trước. Admin có thể tìm theo mã lớp hoặc tên khoa và chỉ xem những lớp còn người chưa hoàn thành. Chẳng hạn, với một lớp có năm sinh viên mà hai người đã gửi, một người lưu nháp, trang thể hiện riêng ba trạng thái đó. Bản nháp chưa được tính vào số đã hoàn thành.

Tiến độ vẫn xem được khi khảo sát còn mở để đơn vị phụ trách biết có cần nhắc sinh viên hay không. Khi tải lại trang, số liệu được lấy lại từ dữ liệu hiện tại. Phần này chỉ dùng trạng thái tham gia, không hiển thị nội dung câu trả lời theo tên sinh viên.

## 3. Điều kiện xem kết quả

Kết quả đánh giá không mở ngay khi có bài gửi đầu tiên. Đợt phải đã đóng hoặc hết hạn, đồng thời đạt số phản hồi tối thiểu. Cấu hình hiện dùng mặc định năm phản hồi. Nếu chưa đạt điều kiện, trang báo lý do và vẫn cho Admin xem tiến độ. Điều này giúp kiểm tra số người tham gia mà không mở các nhận xét khi nhóm trả lời còn quá ít.

Ngưỡng được kiểm tra thêm ở từng phần môn học và từng câu hỏi. Một đợt có đủ bài nói chung nhưng riêng phần của một giảng viên chỉ có vài phản hồi thì điểm và góp ý của phần đó vẫn được giữ ẩn. Với câu hỏi thang điểm đã đủ dữ liệu, báo cáo hiển thị điểm trung bình kèm thang điểm của câu. Câu lựa chọn có số lượt chọn và tỷ lệ, còn câu tự luận hiển thị góp ý không kèm thông tin người gửi. Câu nhiều lựa chọn có thể có tổng tỷ lệ lớn hơn 100% vì một sinh viên được chọn nhiều phương án.

Nhóm tách kết quả theo phần chung, theo môn và theo giảng viên thực dạy. Không cộng điểm của hai câu dùng thang khác nhau thành một điểm chung. Khi chọn một phần trên màn hình, người xem thấy số người được giao, số phản hồi của phần đó và các câu đủ điều kiện hiển thị.

## 4. Phạm vi kết quả của từng vai trò

Admin mở được báo cáo của các đợt thuộc hệ thống. Ngoài số liệu tổng hợp, Admin có trang xem từng phiếu đã gửi ở dạng ẩn danh. Danh sách theo dõi sinh viên hoàn thành được để riêng, không có thao tác nối tên với nội dung phiếu.

Giảng viên đăng nhập vào trang kết quả giảng dạy. Danh sách đợt có bộ lọc học kỳ, trạng thái và từ khóa. Giảng viên chọn một đợt để xem phần môn mình thực sự dạy theo phân công đã chốt lúc công bố. Nếu học kỳ sau không còn dạy môn đó, kết quả cũ vẫn thuộc phạm vi của người đã dạy ở học kỳ trước. Việc cùng khoa hoặc cùng tên môn không làm xuất hiện kết quả của giảng viên khác.

Trưởng khoa xem các đợt cấp khoa của khoa được gắn với tài khoản. Trang có số đợt đã công bố, đợt đang nhận phản hồi và đợt đã kết thúc. Trưởng khoa lọc theo học kỳ hoặc trạng thái rồi mở kết quả khi đủ điều kiện. Vai trò này dùng kết quả để theo dõi, không có nút duyệt hoặc công bố khảo sát.

Ở trang so sánh, Admin và Trưởng khoa có thể chọn một môn để đặt kết quả của các giảng viên cùng dạy môn đó cạnh nhau. Giảng viên thường chỉ xem dữ liệu của mình. Với đợt thuộc học kỳ khác, người xem có thể đối chiếu cùng tiêu chí nếu tên câu hỏi và thang điểm khớp. Ô chưa đủ phản hồi vẫn để trống. Nhóm giữ bản nhận xét riêng với số liệu dùng làm căn cứ tại thời điểm lập báo cáo. Trưởng khoa có thể gửi nhận xét cho Admin. Admin xem các bản đã gửi và xuất báo cáo để chuyển cho nhà trường.

## 5. Xuất dữ liệu và cách đọc báo cáo

Trang kết quả có nút tải CSV, Excel và PDF. File xuất dùng cùng phạm vi quyền với màn hình đang xem. Chẳng hạn, giảng viên tải báo cáo thì chỉ nhận phần được phép xem, còn phần thiếu ngưỡng không có điểm hoặc góp ý. File PDF có tên đợt, học kỳ, thời gian khảo sát, số người được giao, số bài nộp và các câu đủ điều kiện công bố.

Việc lọc một phần trên giao diện giúp đọc nhanh, nhưng CSV lấy toàn bộ phần kết quả thuộc quyền của tài khoản trong đợt đó. Nhóm ghi rõ điều này ngay dưới báo cáo để người dùng không hiểu file tải về chỉ có phần vừa chọn. Trước khi đối chiếu giảng viên, người xem cần nhìn số phản hồi và thang điểm của từng câu, nhất là khi hai lớp có quy mô khác nhau.

## 6. Thông báo và hồ sơ cá nhân

Biểu tượng thông báo trên đầu trang hiện số tin chưa đọc. Khi bấm vào, một khung trượt mở bên phải để xem nhanh. Người dùng lọc tin chưa đọc, đánh dấu từng tin hoặc đánh dấu tất cả, rồi mở đường dẫn gắn với thông báo. Khi có tin mới trong lúc trang đang mở, một thông báo nhỏ xuất hiện. Trang không bắt người dùng rời công việc hiện tại để vào một danh sách thông báo riêng.

Thông báo được tạo khi đợt khảo sát được công bố hoặc đóng. Admin cũng có thể gửi lời nhắc tới sinh viên chưa nộp trong lúc đợt còn nhận bài. Lời nhắc dẫn về đúng phiếu của sinh viên. Phần tự động nhắc hạn chưa được đưa vào nội dung nghiệm thu tuần này vì cần kiểm tra riêng cách chạy theo lịch trên máy chủ.

Trong hồ sơ cá nhân, người dùng tự sửa tên, số điện thoại, phần giới thiệu và ảnh đại diện. Khoa, vai trò, mã sinh viên hoặc mã giảng viên là dữ liệu nghiệp vụ do Admin quản lý. Mục đổi mật khẩu yêu cầu nhập mật khẩu hiện tại, mật khẩu mới và nhập lại mật khẩu mới. Sau khi đổi thành công, phiên đăng nhập cũ bị thu hồi, kể cả phiên đang dùng.

## 7. Các trường hợp đã đối chiếu

Nhóm mở một đợt còn đang nhận bài để kiểm tra tiến độ và thử mở kết quả. Tiến độ vẫn hiện, còn điểm và góp ý chưa được mở. Với đợt đã kết thúc, nhóm thử phần đủ phản hồi và phần chưa đủ ngưỡng. Phần thiếu dữ liệu chỉ hiện số phản hồi cùng lý do chưa mở kết quả.

Nhóm chuyển giữa tài khoản Admin, giảng viên và Trưởng khoa để xem danh sách đợt và phạm vi báo cáo. Trường hợp giảng viên đổi học kỳ vẫn xem được đánh giá cũ của phần mình từng dạy. Tài khoản Trưởng khoa không mở được báo cáo của khoa khác bằng cách sửa đường dẫn. Các nút tải dữ liệu cũng dùng lại kiểm tra quyền và ngưỡng phản hồi ở máy chủ.

Ở phần thông báo, nhóm thử mở khung nhanh, đánh dấu đã đọc và theo đường dẫn về đợt khảo sát. Trang hồ sơ được kiểm tra với thao tác cập nhật thông tin cá nhân, thay ảnh và đổi mật khẩu. Những lần thử này dùng bộ dữ liệu gốc gồm 15 lớp và 75 sinh viên đã chuẩn bị ở tuần trước.

## 8. Kết quả và việc tuần sau

Đến cuối tuần 8, phần theo dõi tiến độ và phần xem kết quả đã được tách rõ theo thời điểm sử dụng. Admin theo dõi số phiếu khi đợt đang mở. Giảng viên và Trưởng khoa chỉ xem kết quả thuộc quyền của mình sau khi đợt kết thúc và đạt ngưỡng phản hồi. Báo cáo có biểu đồ, bộ lọc và các định dạng tải về để phục vụ kiểm tra số liệu.

Tuần 9, nhóm sẽ chạy lại luồng từ tạo dữ liệu học vụ đến xuất báo cáo trên nhiều tài khoản. Các tình huống cần chú ý là thay phân công sau công bố, một sinh viên học khác lớp, kết quả vừa đủ ngưỡng và kết quả thiếu ngưỡng. Phần nhắc hạn tự động, lỗi khi mất kết nối và cách trình bày trên màn hình nhỏ cũng cần được kiểm tra tiếp trước khi quay demo.

## 9. Hình ảnh minh họa

*Hình 1. Tiến độ tham gia của một đợt trên trang Admin*

*Hình 2. Tỷ lệ hoàn thành theo lớp hành chính và bộ lọc lớp chưa hoàn thành*

*Hình 3. Kết quả một phần đánh giá đã đủ ngưỡng phản hồi*

*Hình 4. Trang kết quả giảng dạy của giảng viên*

*Hình 5. Trang xem kết quả và so sánh giảng viên trong khoa*

*Hình 6. Khung thông báo nhanh và trang hồ sơ cá nhân*
