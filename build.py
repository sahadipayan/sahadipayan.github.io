"""Build a portable portfolio preview using only Python's standard library."""
from pathlib import Path
import shutil
import base64
import hashlib
from image_privacy import strip_jpeg_metadata


def build():
    root = Path(__file__).resolve().parent
    html = (root / "index.html").read_text(encoding="utf-8")
    css = (root / "styles.css").read_text(encoding="utf-8")
    script = (root / "script.js").read_text(encoding="utf-8")
    content = (root / "content.js").read_text(encoding="utf-8")
    stylesheet = '<link rel="stylesheet" href="styles.css">'
    javascript = '<script src="script.js" defer></script>'
    content_script = '<script src="content.js" defer></script>'
    if any(reference not in html for reference in (stylesheet, javascript, content_script)):
        raise ValueError("The source asset references changed; update build.py before building.")
    html = html.replace(stylesheet, f"<style>\n{css}\n</style>")
    # An inline script must run after the document has been parsed.
    html = html.replace(javascript, "")
    html = html.replace(content_script, "")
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
