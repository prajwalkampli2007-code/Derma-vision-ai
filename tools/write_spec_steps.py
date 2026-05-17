# -*- coding: utf-8 -*-
"""Write STEP 19/24/25/27 and fix dashboard from extracted spec."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTRACTED = ROOT / "extracted"
SRC = ROOT / "src"

MAPPING = {
    "src_components_HospitalMap.tsx": "components/HospitalMap.tsx",
    "src_components_ChatBot.tsx": "components/ChatBot.tsx",
    "src_app_scanner_page.tsx": "app/scanner/page.tsx",
    "src_app_login_page.tsx": "app/login/page.tsx",
}


def clean_extracted(text: str) -> str:
    text = text.rstrip()
    if text.endswith("---"):
        text = text[:-3].rstrip()
    return text + "\n"


def write_from_extracted(name: str, rel: str) -> None:
    content = clean_extracted((EXTRACTED / name).read_text(encoding="utf-8"))
    dest = SRC / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(content, encoding="utf-8")
    print("wrote", dest.relative_to(ROOT))


def fix_dashboard() -> None:
    path = SRC / "app/dashboard/page.tsx"
    text = path.read_text(encoding="utf-8")
    if 'import Navbar from "@/components/Navbar";' in text and "ScanRecord" not in text:
        text = text.replace(
            'import Navbar from "@/components/Navbar";',
            'import Navbar from "@/components/Navbar";\nimport { ScanRecord } from "@/types";',
        )
    text = text.replace("useState<any[]>([])", "useState<ScanRecord[]>([])")
    text = text.replace(
        "getUserScans(user.uid).then(data => { setScans(data); setLoading(false); });",
        "getUserScans(user.uid).then(data => { setScans(data as ScanRecord[]); setLoading(false); });",
    )
    path.write_text(text, encoding="utf-8")
    print("wrote", path.relative_to(ROOT), "(dashboard type fix)")


if __name__ == "__main__":
    for name, rel in MAPPING.items():
        write_from_extracted(name, rel)
    fix_dashboard()
