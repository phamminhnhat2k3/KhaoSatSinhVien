"""Kiểm tra nội dung và hình thức báo cáo tuần 8."""

from pathlib import Path
import re
import unittest


REPORT = Path(__file__).with_name("BaoCaoTuan8_TLCN_ban_nop.md")


class WeekEightReportTest(unittest.TestCase):
    def test_report(self):
        text = REPORT.read_text(encoding="utf-8")
        for value in (
            "BÁO CÁO CÔNG VIỆC TUẦN 8",
            "Nguyễn Văn Sang",
            "Phạm Minh Nhật",
            "Ths. Đoàn Thanh Phong",
            "25/11/2026",
            "15 lớp",
            "75 sinh viên",
            "năm phản hồi",
            "CSV, Excel và PDF",
            "Trưởng khoa",
            "tuần 9",
        ):
            self.assertTrue(value.casefold() in text.casefold(), value)
        self.assertGreater(len(text.split()), 1000)
        self.assertEqual(len(re.findall(r"(?m)^\*Hình \d+\.", text)), 6)
        self.assertNotRegex(text, r"(?m)^(?:\| |- )")
        self.assertNotIn(";", text)
        self.assertNotIn("chèn ảnh", text.casefold())
        for image in re.findall(r"!\[[^]]*\]\(([^)]+)\)", text):
            self.assertTrue((REPORT.parent / image).is_file(), image)


if __name__ == "__main__":
    unittest.main()
