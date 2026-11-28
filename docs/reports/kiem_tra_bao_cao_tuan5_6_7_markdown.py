"""Kiểm tra bản báo cáo Markdown tuần 5–7 trước khi nộp."""

from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parent
DATES = {5: "04/11/2026", 6: "11/11/2026", 7: "18/11/2026"}
DETAILS = {
    5: ("Admin", "Trưởng khoa", "giảng viên thực dạy", "phiên bản mới"),
    6: ("5 khoa", "2 học kỳ", "15 lớp", "75 sinh viên", "danh sách riêng"),
    7: ("lưu nháp", "thang 100", "Một sinh viên chỉ gửi được một bài", "múi giờ Việt Nam"),
}


class MarkdownReportsTest(unittest.TestCase):
    def test_weekly_reports(self):
        for week in (5, 6, 7):
            with self.subTest(week=week):
                path = ROOT / f"BaoCaoTuan{week}_TLCN_ban_nop.md"
                text = path.read_text(encoding="utf-8")
                self.assertIn(f"# BÁO CÁO CÔNG VIỆC TUẦN {week}", text)
                for value in ("Nguyễn Văn Sang", "Phạm Minh Nhật", "Ths. Đoàn Thanh Phong", DATES[week], *DETAILS[week]):
                    self.assertTrue(value.casefold() in text.casefold(), value)
                self.assertGreater(len(text.split()), 1000)
                self.assertNotRegex(text, r"(?m)^(?:\| |- )")
                self.assertNotIn(";", text)
                self.assertNotIn("Giao diện minh họa tiếp theo", text)
                self.assertNotIn("Bạn chèn", text)
                images = re.findall(r"!\[[^]]*\]\(([^)]+)\)", text)
                self.assertEqual(len(images), 6)
                for image in images:
                    self.assertTrue((ROOT / image).is_file(), image)
                self.assertEqual(len(re.findall(r"^\*Hình \d+\.", text, re.MULTILINE)), 6)

    def test_future_report_guidance(self):
        guide = (ROOT / "QUY_UOC_VIET_BAO_CAO.md").read_text(encoding="utf-8")
        self.assertIn("đối chiếu nội dung với chức năng", guide)
        self.assertIn("không dùng để suy ra ngày viết code thực tế", guide)


if __name__ == "__main__":
    unittest.main()
