"""After rendering, tag the stylesheet and scripts with their content hash so browsers never use an old copy."""
import hashlib, json, pathlib, re
site = pathlib.Path(__file__).resolve().parent.parent / "_site"
files = [site / "styles.css", *(site / "js").glob("*.js")]
tags = {f.name: hashlib.md5(f.read_bytes()).hexdigest()[:8] for f in files}
pattern = re.compile(r'((?:href|src)="[^"]*?(?<![\w-])(' + "|".join(map(re.escape, tags)) + r'))(?:\?v=\w+)?"')
for page in site.rglob("*.html"):
    old = page.read_text(encoding="utf-8")
    new = pattern.sub(lambda m: f'{m[1]}?v={tags[m[2]]}"', old)
    if new != old:
        page.write_text(new, encoding="utf-8")

# Browsers keep a saved copy of each page for about ten minutes. Each page therefore carries its own
# version and compares it with versions.json when opened; if the copy is old, it loads the new one.
CHECK = """<meta name="page-version" content="%s"><script>(function(){
var v=document.querySelector('meta[name="page-version"]').content,p=location.pathname.replace(/index\\.html$/,'');
function check(){fetch('/versions.json?'+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(a){
var n=a[p];if(!n||n===v)return;try{if(sessionStorage.getItem('v'+p)===n)return;sessionStorage.setItem('v'+p,n)}catch(e){return}
return fetch(location.pathname,{cache:'reload'}).then(function(){location.reload()})}).catch(function(){})}
check();addEventListener('pageshow',function(e){if(e.persisted)check()})})()</script>"""
versions = {}
for page in site.rglob("*.html"):
    if "lib" in page.relative_to(site).parts:
        continue
    text = re.sub(r'<meta name="page-version".*?</script>', "", page.read_text(encoding="utf-8"), flags=re.S)
    if "</head>" not in text:
        continue
    tag = hashlib.md5(text.encode()).hexdigest()[:10]
    versions["/" + re.sub(r"index\.html$", "", page.relative_to(site).as_posix())] = tag
    page.write_text(text.replace("</head>", CHECK % tag + "</head>", 1), encoding="utf-8")
(site / "versions.json").write_text(json.dumps(versions), encoding="utf-8")
