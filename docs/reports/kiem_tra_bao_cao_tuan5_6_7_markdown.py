"""Đối chiếu bản Markdown với ba báo cáo Word đã nộp."""
from pathlib import Path
import re
import unittest

from docx import Document


ROOT = Path(__file__).resolve().parent


class MarkdownReportsTest(unittest.TestCase):
    def test_content_and_images(self):
        for week in (5, 6, 7):
            with self.subTest(week=week):
                stem = f"BaoCaoTuan{week}_TLCN_ban_nop"
                source = Document(ROOT / f"{stem}.docx")
                markdown = (ROOT / f"{stem}.md").read_text(encoding="utf-8")
                for paragraph in source.paragraphs:
                    if paragraph.text.strip():
                        text = paragraph.text.strip().removeprefix("- ")
                        self.assertTrue(text in markdown, text[:80])
                for table_index, table in enumerate(source.tables):
                    for row in (table.rows if table_index == 0 else table.rows[1:]):
                        for cell in row.cells:
                            for line in cell.text.splitlines():
                                if line.strip():
                                    self.assertTrue(line.strip() in markdown, line[:80])
                self.assertNotRegex(markdown, r"(?m)^\| ")
                self.assertNotRegex(markdown, r"(?m)^- ")
                images = re.findall(r"!\[[^]]*\]\(([^)]+)\)", markdown)
                self.assertEqual(len(images), 6)
                for image in images:
                    self.assertTrue((ROOT / image).is_file(), image)
                self.assertEqual(len(re.findall(r"^\*Hình \d+\.", markdown, re.MULTILINE)), 6)


if __name__ == "__main__":
    unittest.main()
