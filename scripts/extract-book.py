# -*- coding: utf-8 -*-
"""从 AI-Agents-in-Depth-zh-CN.pdf 提取十章正文，清洗后生成 src/data/book/chapter-NN.ts。

用 pdfplumber 的字号识别标题、首行缩进切分段落、跳过页眉页码。
用法：python scripts/extract-book.py
"""
import json
import re
import statistics
from pathlib import Path

import pdfplumber

PDF = Path(r"D:\桌面\ai-agent\AI-Agents-in-Depth-zh-CN.pdf")
OUT_DIR = Path(__file__).resolve().parent.parent / "src" / "data" / "book"

# 章节起始页（1-based，来自 PDF 书签）；结束页 = 下一章起始页 - 1
CHAPTERS = [
    ("01", 15, 35),
    ("02", 36, 79),
    ("03", 80, 110),
    ("04", 111, 138),
    ("05", 139, 169),
    ("06", 170, 197),
    ("07", 198, 238),
    ("08", 239, 253),
    ("09", 254, 279),
    ("10", 280, 313),
]

RE_H1 = re.compile(r"^第\s*\d+\s*章")
RE_H2 = re.compile(r"^\d+\.\d+(?!\.\d+)")
RE_H3 = re.compile(r"^\d+\.\d+\.\d+")
RE_H2_EXTRA = re.compile(r"^(思考题|本章小结|引言|后记|致谢|全书结构|如何阅读本书|前置知识)")
RE_H3_EXTRA = re.compile(r"^实验\s*\d+-\d+")
RE_PAGE_NUM = re.compile(r"^\d{1,4}$")


def is_cjk(ch: str) -> bool:
    return ord(ch) > 0x2E80


CN_PUNCT = "。，、；：！？》」』】…·（「『【《"
END_PUNCT = "。！？…；」』）】》"


def glue(a: str, b: str) -> str:
    """拼接碎片：纯中文之间不加空格，中西文/西文边界补空格。"""
    if not a:
        return b
    if a[-1] in "-—" or a[-1] in CN_PUNCT or b[0] in CN_PUNCT:
        return a + b
    if is_cjk(a[-1]) and is_cjk(b[0]):
        return a + b
    if is_cjk(a[-1]) != is_cjk(b[0]):
        return a + " " + b
    return a + " " + b


def heading_level(text: str) -> int:
    if RE_H1.match(text):
        return 1
    if RE_H3.match(text) or RE_H3_EXTRA.match(text):
        return 3
    if RE_H2.match(text) or RE_H2_EXTRA.match(text):
        return 2
    return 0


def page_lines(page):
    """把页面词按视觉行聚类（top 容差 4pt），返回 [{text, x0, size}]。"""
    words = sorted(
        page.extract_words(x_tolerance=2, y_tolerance=3),
        key=lambda w: (w["top"], w["x0"]),
    )
    if not words:
        return []
    clusters: list[list] = [[words[0]]]
    for w in words[1:]:
        if w["top"] - clusters[-1][0]["top"] <= 4:
            clusters[-1].append(w)
        else:
            clusters.append([w])

    lines = []
    for ws in clusters:
        ws.sort(key=lambda w: w["x0"])
        text = ""
        for w in ws:
            text = glue(text, w["text"])
        top = ws[0]["top"]
        szs = [c["size"] for c in page.chars if top - 4 <= c["top"] <= top + 6]
        lines.append(
            {
                "text": text.strip(),
                "x0": ws[0]["x0"],
                "size": statistics.median(szs) if szs else 0,
            }
        )
    return [ln for ln in lines if ln["text"]]


def extract_chapter(pdf: pdfplumber.Pdf, start: int, end: int):
    all_lines = []
    for page_no in range(start - 1, end):
        all_lines += [
            (page_no, idx, ln) for idx, ln in enumerate(page_lines(pdf.pages[page_no]))
        ]

    body_size = statistics.median(ln["size"] for _, _, ln in all_lines)
    body_x0 = statistics.median(
        ln["x0"] for _, _, ln in all_lines if abs(ln["size"] - body_size) < 1
    )

    blocks: list[str] = []
    para = ""
    current_heading = None
    emitted_headings: set[str] = set()

    def flush():
        nonlocal para
        if para.strip():
            blocks.append(para.strip())
        para = ""

    for page_no, idx, ln in all_lines:
        t = ln["text"]
        if RE_PAGE_NUM.match(t):
            continue
        # 页眉：页首重复出现的已输出标题（字号接近正文，须在标题判定前跳过）
        if idx <= 2 and t in emitted_headings:
            continue

        level = heading_level(t) if ln["size"] > body_size + 1.2 else 0
        if level == 1:
            flush()
            current_heading = None
            continue
        if level >= 2:
            # 页眉：页首重复出现的已输出标题（章下顶级节或小节），跳过
            if idx <= 2 and t in emitted_headings:
                continue
            flush()
            current_heading = t
            emitted_headings.add(t)
            blocks.append(f"{'##' if level == 2 else '###'} {t}")
            continue
        if t.startswith(("• ", "· ", "- ")):
            flush()
            blocks.append(f"- {t[2:].strip()}")
            continue
        if ln["size"] < body_size - 1.5:  # 脚注等小字，独立成段
            flush()
            blocks.append(t)
            continue
        # 新段落 = 首行缩进（2 字 ≈ 20pt 区间）且前文已句终；
        # 续行也可能因标点 Hanging 略微右移，故需句终条件兜底
        if not para:
            para = t
        elif 12 <= ln["x0"] - body_x0 <= 28 and para[-1] in END_PUNCT:
            flush()
            para = t
        else:
            para = glue(para, t)
    flush()
    return "\n\n".join(blocks)


def chapter_title(pdf: pdfplumber.Pdf, start: int, end: int) -> str:
    for page_no in range(start - 1, end):
        for ln in page_lines(pdf.pages[page_no]):
            if RE_H1.match(ln["text"]):
                return ln["text"]
    return ""


def to_ts(title: str, page: int, markdown: str) -> str:
    escaped = markdown.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
    return (
        f"export const title = {json.dumps(title, ensure_ascii=False)};\n"
        f"export const pageNum = {page};\n\n"
        f"export default `{escaped}`;\n"
    )


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with pdfplumber.open(str(PDF)) as pdf:
        for num, start, end in CHAPTERS:
            md = extract_chapter(pdf, start, end)
            title = chapter_title(pdf, start, end) or f"第 {int(num)} 章"
            (OUT_DIR / f"chapter-{num}.ts").write_text(to_ts(title, start, md), encoding="utf-8")
            print(f"chapter-{num}.ts  {title}  {len(md)} chars")


if __name__ == "__main__":
    main()
