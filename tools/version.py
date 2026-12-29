"""After rendering, tag the stylesheet and scripts with their content hash so browsers never use an old copy."""
import hashlib, pathlib, re
site = pathlib.Path(__file__).resolve().parent.parent / "_site"
files = [site / "styles.css", *(site / "js").glob("*.js")]
tags = {f.name: hashlib.md5(f.read_bytes()).hexdigest()[:8] for f in files}
pattern = re.compile(r'((?:href|src)="[^"]*?(?<![\w-])(' + "|".join(map(re.escape, tags)) + r'))(?:\?v=\w+)?"')
for page in site.rglob("*.html"):
    old = page.read_text(encoding="utf-8")
    new = pattern.sub(lambda m: f'{m[1]}?v={tags[m[2]]}"', old)
    if new != old:
        page.write_text(new, encoding="utf-8")
