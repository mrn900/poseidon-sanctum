#!/usr/bin/env python3
import sys
import os
import json
import re

try:
    import pypdf
except ImportError:
    print(json.dumps({"error": "pypdf not installed"}))
    sys.exit(1)

def clean_no_em_dash(text):
    if not text:
        return ""
    return re.sub(r'[\u2014\u2013]', ', ', text).replace(' -- ', ', ')

def extract_pdf_chapters(pdf_path):
    if not os.path.exists(pdf_path):
        return {"error": "File not found"}

    try:
        reader = pypdf.PdfReader(pdf_path)
    except Exception as e:
        return {"error": f"Failed to open PDF: {str(e)}"}

    total_pages = len(reader.pages)
    
    # 1. First scan first 35 pages for Table of Contents
    toc_text = ""
    toc_pages = []
    for i in range(min(35, total_pages)):
        try:
            txt = reader.pages[i].extract_text() or ""
            low = txt.lower()
            if "contents" in low or "table of contents" in low or "index of chapters" in low:
                toc_text += "\n" + txt
                toc_pages.append(i + 1)
        except Exception:
            continue

    # 2. Extract title / metadata
    info = reader.metadata or {}
    meta_title = info.title if info.title else ""
    meta_author = info.author if info.author else ""

    # 3. Look for chapter lines in TOC
    extracted_chapters = []
    if toc_text:
        lines = [l.strip() for l in toc_text.split("\n") if l.strip()]
        for l in lines:
            # Match patterns like:
            # 1. Master Your Emotional Self ... 18
            # Chapter 1: The Watchers
            # Part One: Early Wisdom Gospels
            # IV. The Self
            m = re.match(r'^(?:chapter|part|book|[IVXLCDM]+\.|\d+[\.\s\t]+|law\s+\d+[:\s]+)(.+?)(?:[\.\s\t_]+(\d+))?$', l, re.I)
            if m:
                ch_title = clean_no_em_dash(l)
                if len(ch_title) > 3 and not re.match(r'^(contents|table of contents|index|page)$', ch_title, re.I):
                    extracted_chapters.append(ch_title)

    # Clean up duplicate chapters from multiple TOC pages
    seen = set()
    dedup_chapters = []
    for c in extracted_chapters:
        c_clean = re.sub(r'[\.\d\s]+$', '', c).strip()
        if c_clean and c_clean.lower() not in seen:
            seen.add(c_clean.lower())
            dedup_chapters.append(c_clean)

    # 4. Extract sample text chunks throughout the book
    sample_texts = []
    step = max(1, total_pages // 15)
    for p_num in range(0, total_pages, step):
        try:
            sample = reader.pages[p_num].extract_text() or ""
            if len(sample) > 100:
                sample_texts.append(f"[Page {p_num + 1}]:\n" + sample[:1200])
        except Exception:
            continue

    return {
        "totalPages": total_pages,
        "metaTitle": clean_no_em_dash(meta_title),
        "metaAuthor": clean_no_em_dash(meta_author),
        "tocChapters": dedup_chapters[:60],
        "sampleExcerpts": sample_texts[:12]
    }

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No PDF file specified"}))
        sys.exit(1)
    res = extract_pdf_chapters(sys.argv[1])
    print(json.dumps(res))
