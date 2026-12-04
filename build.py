"""Build a portable portfolio preview using only Python's standard library."""
from pathlib import Path
import re
import shutil
import base64
import hashlib
from image_privacy import strip_jpeg_metadata

ASSETS = ("styles.css", "content.js", "script.js")
REFERENCE = r'((?:href|src)="{name})(?:\?v=[0-9a-f]+)?(")'


def stamp_versions(root):
    """Tag asset links in index.html with a content hash, so browsers fetch changed files at once."""
    path = root / "index.html"
    html = path.read_text(encoding="utf-8")
    stamped = html
    for name in ASSETS:
        version = hashlib.sha256((root / name).read_bytes()).hexdigest()[:10]
        stamped, count = re.subn(REFERENCE.format(name=re.escape(name)), rf"\g<1>?v={version}\g<2>", stamped)
        if count != 1:
            raise ValueError(f"Expected one reference to {name} in index.html.")
    if stamped != html:
        path.write_text(stamped, encoding="utf-8")
    return stamped


def build():
    root = Path(__file__).resolve().parent
    html = stamp_versions(root)
    css = (root / "styles.css").read_text(encoding="utf-8")
    script = (root / "script.js").read_text(encoding="utf-8")
    content = (root / "content.js").read_text(encoding="utf-8")
    stylesheet = re.search(r'<link rel="stylesheet" href="styles\.css\?v=[0-9a-f]+">', html)
    javascript = re.search(r'<script src="script\.js\?v=[0-9a-f]+" defer></script>', html)
    content_script = re.search(r'<script src="content\.js\?v=[0-9a-f]+" defer></script>', html)
    if not (stylesheet and javascript and content_script):
        raise ValueError("The source asset references changed; update build.py before building.")
    html = html.replace(stylesheet.group(0), f"<style>\n{css}\n</style>")
    # An inline script must run after the document has been parsed.
    html = html.replace(javascript.group(0), "")
    html = html.replace(content_script.group(0), "")
    html = html.replace("</body>", f"<script>\n{content}\n{script}\n</script>\n</body>")
    # Authorize this exact bundled script, without allowing arbitrary inline JS.
    inline = f"\n{content}\n{script}\n"
    digest = base64.b64encode(hashlib.sha256(inline.encode('utf-8')).digest()).decode('ascii')
    html = html.replace("script-src 'self'", f"script-src 'self' 'sha256-{digest}'", 1)
    destination = root / "dist"
    destination.mkdir(exist_ok=True)
    output = destination / "index.html"
    output.write_text(html, encoding="utf-8")
    if (root / "assets").is_dir():
        shutil.copytree(root / "assets", destination / "assets", dirs_exist_ok=True)
        # New JPEG uploads also lose location/camera metadata in the deploy output.
        for photograph in (destination / 'assets').rglob('*'):
            if photograph.suffix.lower() in ('.jpg', '.jpeg'):
                photograph.write_bytes(strip_jpeg_metadata(photograph.read_bytes()))
    print(f"Built portfolio: {output}")
    return output


if __name__ == "__main__":
    build()
