# Danh mục địa bàn và dân tộc trong bộ dữ liệu thử

Cập nhật ngày 01/12/2026. Hồ sơ con người vẫn là giả lập, nhưng tên địa bàn và dân tộc là giá trị có thật. Đây là tập con được chọn cho bộ kiểm thử, chưa phải danh mục đầy đủ toàn quốc.

Nguồn đối chiếu:

- Phường Bình Tiên, Thành phố Hồ Chí Minh: https://hdnd.hochiminhcity.gov.vn/tin-tuc/tin-tong-hop/doan-cong-tac-hdnd-thanh-pho-lam-viec-voi-phuong-binh-tien-ve-van-hanh-mo-hinh-chinh-quyen-dia-phuong-2-cap
- Phường Hải Châu và Hòa Cường, Thành phố Đà Nẵng: https://danang.gov.vn/vi/web/dng/w/phuong-hai-chau-1
- Phường Ninh Kiều, Thành phố Cần Thơ: https://congbao.cantho.gov.vn/tmp/docga_91998752_page28.pdf
- Phường Cầu Giấy, Thành phố Hà Nội: https://caugiay.hanoi.gov.vn/ban-do-dia-gioi-hanh-chinh-phuong
- Danh mục dân tộc, Cục Thống kê: https://www.nso.gov.vn/wp-content/uploads/2024/03/So-tay_HDNV_DT-DSGK_-PN_2024.pdf

Trong từng lớp có sinh viên cư trú trong TP.HCM, ngoài TP.HCM, dân tộc Kinh và các dân tộc khác. Các nhóm được phân bố nhằm kiểm thử, không phản ánh cơ cấu dân số thực tế. Quê quán được lưu riêng với nơi cư trú. Không suy ra dân tộc từ họ tên hoặc địa chỉ của người thật.

Hồ sơ người dùng đã cung cấp thông tin thật được giữ nguyên. Những thông tin chưa được cung cấp như quê quán không được tự suy đoán từ nơi sinh.

Chức năng giao khảo sát hiện chọn theo học kỳ, khoa, lớp và môn học. Điều kiện giao theo dân tộc hoặc địa bàn chưa được triển khai. Khi bổ sung cần lựa chọn rõ lọc theo quê quán hay nơi cư trú, xem trước danh sách nhận phiếu và lưu điều kiện tại thời điểm công bố.

## Danh mục địa chỉ trong biểu mẫu hồ sơ

Biểu mẫu dùng Province Open API v2, địa giới hai cấp sau tháng 7/2025: https://provinces.open-api.vn/ và tài liệu https://provinces.open-api.vn/api/v2/redoc . Đây là API cộng đồng, không phải cổng API chính thức của cơ quan nhà nước.

Snapshot tải ngày 01/12/2026 từ `https://provinces.open-api.vn/api/v2/?depth=2` gồm 34 tỉnh/thành và 3.321 phường/xã, lưu tại `src/data/vietnam-divisions.json`. Máy chủ lấy danh mục cập nhật, cache 24 giờ, dùng snapshot khi không kết nối được. Chỉ mã địa bàn được gửi đến API, không gửi địa chỉ cá nhân.

Quê quán và nơi cư trú dùng bộ chọn riêng. Nơi sinh, nơi đăng ký khai sinh có thể dùng địa danh lịch sử theo giấy tờ gốc. Phường/xã cư trú được kiểm tra lại với tỉnh trên máy chủ. Hệ thống lưu tên và mã địa bàn của nơi cư trú sau khi người dùng lưu hồ sơ. Số nhà, đường, tổ/thôn nằm ở trường địa chỉ chi tiết, phần hiển thị đầy đủ được ghép từ các trường riêng.
