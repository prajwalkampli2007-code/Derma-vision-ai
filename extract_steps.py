import json

with open(
    r"C:\Users\mithu\.cursor\projects\c-Users-mithu-derma-vision-ai\agent-transcripts\f63474ce-62bb-4871-ba66-fd0b0602b540\f63474ce-62bb-4871-ba66-fd0b0602b540.jsonl",
    encoding="utf-8",
) as f:
    for line in f:
        o = json.loads(line)
        if o.get("role") == "user" and "STEP 15" in o["message"]["content"][0]["text"]:
            t = o["message"]["content"][0]["text"]
            break

paths = {
    15: "src/components/ErrorBoundary.tsx",
    16: "src/components/Navbar.tsx",
    17: "src/components/LandingHero.tsx",
    18: "src/app/page.tsx",
    19: "src/app/login/page.tsx",
    20: "src/app/signup/page.tsx",
    21: "src/components/ScannerCamera.tsx",
    22: "src/components/ScanResult.tsx",
    23: "src/components/ScanHistory.tsx",
    24: "src/components/HospitalMap.tsx",
    25: "src/components/ChatBot.tsx",
    26: "src/app/dashboard/page.tsx",
    27: "src/app/scanner/page.tsx",
    28: "src/app/hospitals/page.tsx",
}

for n in range(15, 29):
    start = t.index(f"STEP {n} ")
    end = t.index(f"STEP {n + 1} ") if n < 28 else t.index("FINAL INSTRUCTIONS")
    block = t[start:end]
    marker = paths[n] + ":"
    idx = block.index(marker) + len(marker)
    code = block[idx:].lstrip("\n")
    if code.endswith("---"):
        code = code[:-3].rstrip()
    out = paths[n].replace("/", "_")
    with open(fr"C:\Users\mithu\derma-vision-ai\extracted\{out}", "w", encoding="utf-8") as outf:
        outf.write(code)
    print(n, paths[n], len(code))
